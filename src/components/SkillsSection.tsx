import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { useInViewEnter } from '../hooks/useInViewEnter';
import { ChapterRoad } from './JourneyRoad';

export function SkillsSection() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [ditherKey, setDitherKey] = useState(0);
  const { ref, enterState } = useInViewEnter<HTMLElement>();

  const activePillar = PORTFOLIO_DATA.pillars[activePillarIdx];

  const handleSelectPillar = (idx: number) => {
    setActivePillarIdx(idx);
    setDitherKey((prev) => prev + 1);
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="chapter"
      data-side="left"
      aria-labelledby="skills-heading"
    >
      <ChapterRoad side="left" />

      <div className="container chapter-content">
        <p className="chapter-badge" data-enter={enterState}>
          <span>02</span>
          <span>·</span>
          <span>PERAN &amp; TOOLS</span>
        </p>

        <h2 id="skills-heading" className="slab-title chapter-title" data-enter={enterState}>
          <span className="slab-line">PERAN &amp; STACK</span>
          <span
            className="slab-line slab"
            data-color="red"
            style={{ ['--tilt' as string]: '1.5deg' }}
          >
            TEKNOLOGI
          </span>
        </h2>

        <div className="skills-grid">
          <div className="pillar-list" role="tablist" aria-label="Peran utama">
            {PORTFOLIO_DATA.pillars.map((pillar, idx) => {
              const isActive = idx === activePillarIdx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pillar-btn ${isActive ? 'is-active' : ''}`}
                  style={{ ['--pillar-accent' as string]: pillar.accent }}
                  onClick={() => handleSelectPillar(idx)}
                >
                  <span className="pillar-icon" aria-hidden="true">
                    {pillar.icon}
                  </span>
                  <span>
                    <span className="pillar-eyebrow">{pillar.code}</span>
                    <span className="pillar-title" style={{ display: 'block' }}>
                      {pillar.title}
                    </span>
                    <span className="pillar-desc" style={{ display: 'block' }}>
                      {pillar.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="story-frame"
            style={{ ['--frame-accent' as string]: activePillar.accent }}
          >
            <div className="story-frame-header">
              <span className="story-frame-badge">{activePillar.icon}</span>
              <span key={ditherKey} className="story-frame-title story-tag-anim">
                STACK &amp; TOOLS · {activePillar.title.toUpperCase()}
              </span>
            </div>

            <div key={`grid-${ditherKey}`} className="tools-grid story-dither-active">
              {PORTFOLIO_DATA.tools.map((tool) => {
                const isHighlighted = activePillar.highlightCategories.includes(tool.category);
                return (
                  <div
                    key={tool.category}
                    className="tool-card"
                    style={
                      isHighlighted
                        ? {
                            borderColor: activePillar.accent,
                            boxShadow: `3px 3px 0 ${activePillar.accent}`,
                          }
                        : undefined
                    }
                  >
                    <p className="tool-card-cat" style={{ color: tool.color }}>
                      {tool.category}
                    </p>
                    <p className="tool-card-items">{tool.items}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
