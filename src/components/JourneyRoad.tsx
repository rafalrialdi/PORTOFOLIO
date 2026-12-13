import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  len: number;
  angle: number;
}

interface ScrollKnot {
  y: number;
  dist: number;
}

interface CarPose {
  id: string;
  color: string;
  textColor: string;
  x: number;
  y: number;
  angle: number;
}

const CONVOY_CARS = [
  { id: '01', color: '#34a853', textColor: '#ffffff' },
  { id: '02', color: '#ea4335', textColor: '#ffffff' },
  { id: '03', color: '#fbbc05', textColor: '#172d43' },
  { id: '04', color: '#2464e8', textColor: '#ffffff' },
];

const CAR_SPACING = 54;
const HORIZ_SCROLL_BAND = 95;

function samplePolyline(segments: Segment[], totalLen: number, dist: number) {
  if (segments.length === 0) return { x: 0, y: 0, angle: 0 };
  const clamped = Math.max(0, Math.min(totalLen, dist));
  let acc = 0;
  for (const seg of segments) {
    if (clamped <= acc + seg.len || seg === segments[segments.length - 1]) {
      const local = seg.len > 0 ? (clamped - acc) / seg.len : 0;
      return {
        x: seg.x1 + (seg.x2 - seg.x1) * local,
        y: seg.y1 + (seg.y2 - seg.y1) * local,
        angle: seg.angle,
      };
    }
    acc += seg.len;
  }
  const last = segments[segments.length - 1];
  return { x: last.x2, y: last.y2, angle: last.angle };
}

function mapScrollYToDist(knots: ScrollKnot[], targetY: number): number {
  if (knots.length === 0) return 0;
  if (targetY <= knots[0].y) return knots[0].dist;
  const last = knots[knots.length - 1];
  if (targetY >= last.y) return last.dist;

  for (let i = 0; i < knots.length - 1; i++) {
    const a = knots[i];
    const b = knots[i + 1];
    if (targetY >= a.y && targetY <= b.y) {
      const span = b.y - a.y;
      const t = span > 0 ? (targetY - a.y) / span : 0;
      return a.dist + (b.dist - a.dist) * t;
    }
  }
  return last.dist;
}

export function ChapterRoad({ side }: { side: 'left' | 'right' }) {
  return (
    <div className="road" data-side={side} aria-hidden="true">
      <span className="road-turn road-turn-in" />
      <span className="road-top" />
      <span className="road-turn road-turn-out" />
      <span className="road-side" />
    </div>
  );
}

export function JourneyRoad({ children }: { children: ReactNode }) {
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const segmentsRef = useRef<Segment[]>([]);
  const knotsRef = useRef<ScrollKnot[]>([]);
  const totalLenRef = useRef(0);
  const [cars, setCars] = useState<CarPose[]>([]);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;

    const buildPath = () => {
      if (window.innerWidth < 1024) {
        segmentsRef.current = [];
        knotsRef.current = [];
        totalLenRef.current = 0;
        setCars([]);
        return;
      }

      const chapters = Array.from(journey.querySelectorAll<HTMLElement>('.chapter'));
      if (chapters.length === 0) return;

      const roadEl = journey.querySelector<HTMLElement>('.road-side');
      const roadW = roadEl ? roadEl.getBoundingClientRect().width : 48;
      const half = roadW / 2;
      const width = journey.clientWidth;

      const segs: Segment[] = [];
      const knots: ScrollKnot[] = [];
      let total = 0;

      const pushSeg = (x1: number, y1: number, x2: number, y2: number) => {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        if (len < 1) return;
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        segs.push({ x1, y1, x2, y2, len, angle });
        total += len;
      };

      const convoyLength = (CONVOY_CARS.length - 1) * CAR_SPACING;

      chapters.forEach((ch, idx) => {
        const side = ch.dataset.side === 'left' ? 'left' : 'right';
        const top = ch.offsetTop;
        const bottom = top + ch.offsetHeight;
        const yTop = top + half;
        const yNext = idx < chapters.length - 1 ? bottom + half : bottom - half;
        const xIn = side === 'right' ? half : width - half;
        const xOut = side === 'right' ? width - half : half;

        const dHorizStart = total;
        pushSeg(xIn, yTop, xOut, yTop);
        const dHorizEnd = total;
        pushSeg(xOut, yTop, xOut, yNext);
        const dVertEnd = total;

        const band = Math.min(HORIZ_SCROLL_BAND, Math.max(40, (yNext - yTop) * 0.2));

        // Zip smoothly across the horizontal road while yTop is inside the viewport
        knots.push({
          y: yTop - band,
          dist: idx === 0 ? Math.min(dHorizEnd, convoyLength) : dHorizStart,
        });
        knots.push({
          y: yTop + band,
          dist: dHorizEnd,
        });

        // On the last chapter, finish cleanly at bottom of vertical road
        if (idx === chapters.length - 1) {
          knots.push({
            y: yNext,
            dist: dVertEnd,
          });
        }
      });

      // Ensure knots have strictly non-decreasing y
      for (let i = 1; i < knots.length; i++) {
        if (knots[i].y <= knots[i - 1].y) {
          knots[i].y = knots[i - 1].y + 1;
        }
      }

      segmentsRef.current = segs;
      knotsRef.current = knots;
      totalLenRef.current = total;
      updateCars();
    };

    const updateCars = () => {
      const segs = segmentsRef.current;
      const knots = knotsRef.current;
      const total = totalLenRef.current;
      if (segs.length === 0 || knots.length === 0 || total <= 0) return;

      const rect = journey.getBoundingClientRect();
      // Track the vertical center of the user's viewport inside .journey
      const targetY = window.innerHeight * 0.48 - rect.top;
      const leadDist = mapScrollYToDist(knots, targetY);

      const poses: CarPose[] = CONVOY_CARS.map((car, index) => {
        const d = Math.max(0, leadDist - index * CAR_SPACING);
        const pt = samplePolyline(segs, total, d);
        return {
          ...car,
          x: pt.x,
          y: pt.y,
          angle: pt.angle,
        };
      });

      setCars(poses);
    };

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCars);
    };

    buildPath();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', buildPath);

    const ro = new ResizeObserver(buildPath);
    ro.observe(journey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', buildPath);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="journey" ref={journeyRef}>
      {children}

      {cars.length > 0 && (
        <div className="convoy-layer" aria-hidden="true">
          {cars.map((car) => (
            <div
              key={car.id}
              className="convoy-car"
              style={{
                transform: `translate(${car.x}px, ${car.y}px) translate(-50%, -50%) rotate(${car.angle}deg)`,
              }}
            >
              <div
                className="convoy-car-body"
                style={{ background: car.color, color: car.textColor }}
              >
                <span className="car-windshield" />
                <span
                  className="car-num"
                  style={{ transform: `rotate(${-car.angle}deg)` }}
                >
                  {car.id}
                </span>
                <span className="car-headlights" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
