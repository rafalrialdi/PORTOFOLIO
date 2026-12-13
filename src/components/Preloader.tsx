import { useEffect, useState } from 'react';
import { PixelDino } from './PixelDino';

interface PreloaderProps {
  motionOn: boolean;
  onComplete: () => void;
}

const TARGET_TEXT = 'MENYIAPKAN PORTOFOLIO';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function Preloader({ motionOn, onComplete }: PreloaderProps) {
  const [filledBlocks, setFilledBlocks] = useState(1);
  const [statusText, setStatusText] = useState('MENYIAPKAN KFRZ');
  const [revealing, setRevealing] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!motionOn || prefersReduced) {
      setUnmounted(true);
      onComplete();
      return;
    }

    let step = 0;
    const scrambleTimer = window.setInterval(() => {
      step += 1;
      const revealCount = Math.min(TARGET_TEXT.length, Math.floor((step / 14) * TARGET_TEXT.length));
      const next = TARGET_TEXT.split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < revealCount) return ch;
          return SCRAMBLE_CHARS[(idx * 7 + step * 3) % SCRAMBLE_CHARS.length];
        })
        .join('');
      setStatusText(next);
      setFilledBlocks(Math.min(4, 1 + Math.floor(step / 4)));
    }, 85);

    const revealTimeout = window.setTimeout(() => {
      window.clearInterval(scrambleTimer);
      setStatusText(TARGET_TEXT);
      setFilledBlocks(4);
      setRevealing(true);
      onComplete();
    }, 1450);

    const unmountTimeout = window.setTimeout(() => {
      setUnmounted(true);
    }, 1880);

    return () => {
      window.clearInterval(scrambleTimer);
      window.clearTimeout(revealTimeout);
      window.clearTimeout(unmountTimeout);
    };
  }, [motionOn, onComplete]);

  if (unmounted) return null;

  return (
    <div
      className={`scene-preloader ${revealing ? 'is-revealing' : ''}`}
      role="status"
      aria-label="Memuat portofolio Rafal Rialdi"
    >
      {/* 4 Corner Pixel Clusters */}
      <div className="preloader-clusters" aria-hidden="true">
        <svg className="preloader-cluster" data-corner="tl" style={{ top: 0, left: 0 }} width="220" height="170" viewBox="0 0 220 170">
          <rect x="0" y="0" width="140" height="32" fill="#2464E8" />
          <rect x="0" y="32" width="88" height="44" fill="#2464E8" />
          <rect x="88" y="32" width="52" height="28" fill="#2464E8" />
          <rect x="164" y="16" width="24" height="24" fill="#2464E8" />
          <rect x="128" y="76" width="24" height="24" fill="#2464E8" />
          <rect x="0" y="88" width="24" height="24" fill="#FBBC05" />
          <rect x="0" y="112" width="24" height="24" fill="#EA4335" />
          <rect x="24" y="112" width="24" height="24" fill="#34A853" />
        </svg>

        <svg className="preloader-cluster" data-corner="tr" style={{ top: 0, right: 0 }} width="220" height="160" viewBox="0 0 220 160">
          <rect x="80" y="0" width="140" height="32" fill="#34A853" />
          <rect x="124" y="32" width="96" height="52" fill="#34A853" />
          <rect x="52" y="56" width="52" height="24" fill="#FBBC05" />
          <rect x="84" y="80" width="40" height="24" fill="#EA4335" />
          <rect x="20" y="116" width="24" height="24" fill="#34A853" />
        </svg>

        <svg className="preloader-cluster" data-corner="bl" style={{ bottom: 0, left: 0 }} width="220" height="160" viewBox="0 0 220 160">
          <rect x="0" y="76" width="112" height="84" fill="#FBBC05" />
          <rect x="112" y="104" width="52" height="56" fill="#FBBC05" />
          <rect x="56" y="52" width="24" height="24" fill="#34A853" />
          <rect x="148" y="136" width="24" height="24" fill="#2464E8" />
          <rect x="176" y="44" width="24" height="24" fill="#FBBC05" />
        </svg>

        <svg className="preloader-cluster" data-corner="br" style={{ bottom: 0, right: 0 }} width="220" height="160" viewBox="0 0 220 160">
          <rect x="92" y="64" width="128" height="96" fill="#EA4335" />
          <rect x="32" y="104" width="60" height="56" fill="#EA4335" />
          <rect x="92" y="24" width="24" height="24" fill="#FBBC05" />
          <rect x="44" y="88" width="24" height="24" fill="#2464E8" />
        </svg>
      </div>

      {/* Hopping Pixel Dino */}
      <div className="preloader-dino-wrap">
        <PixelDino width={68} withGrass className="preloader-dino-hop" />
      </div>

      {/* Center Stage */}
      <div className="preloader-stage">
        <p className="preloader-eyebrow">PORTFOLIO · FULL STACK DEVELOPER</p>
        <div className="slab preloader-slab">RAFAL RIALDI</div>

        <div className="preloader-blocks" aria-hidden="true">
          {[1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className={`preloader-block ${idx <= filledBlocks ? 'is-filled' : ''}`}
            />
          ))}
        </div>

        <p className="preloader-status">
          {statusText} <span className="blink-cursor">_</span>
        </p>

        <p className="preloader-caption">WEB YANG CEPAT, RAPI, DAN BENAR-BENAR DIPAKAI</p>
      </div>
    </div>
  );
}
