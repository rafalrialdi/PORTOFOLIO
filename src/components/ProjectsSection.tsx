import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { useInViewEnter } from '../hooks/useInViewEnter';
import { ChapterRoad } from './JourneyRoad';

export function ProjectsSection() {
  const { ref, enterState } = useInViewEnter<HTMLElement>(0.08);
  const featured = PORTFOLIO_DATA.projects.filter((p) => p.featured);
  const more = PORTFOLIO_DATA.projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      ref={ref}
      className="chapter"
      data-side="right"
      aria-labelledby="projects-heading"
    >
      <ChapterRoad side="right" />

      <div className="container chapter-content">
        <p className="chapter-badge" data-enter={enterState}>
          <span>03</span>
          <span>·</span>
          <span>PROJECT PILIHAN</span>
        </p>

        <div className="projects-header">
          <h2 id="projects-heading" className="slab-title chapter-title" data-enter={enterState}>
            <span className="slab-line">KARYA NYATA</span>
            <span className="slab-line slab" data-color="yellow">
              FULL STACK &amp; WEB
            </span>
          </h2>

          <p className="projects-sub">
            7 aplikasi nyata dengan REST API, autentikasi JWT, realtime Socket.IO,
            Sveltia CMS, hingga Docker deployment.
          </p>
        </div>

        <div className="levels featured-levels" data-enter={enterState}>
          {featured.map((project, idx) => (
            <a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`level-card ${idx === 0 ? 'is-featured-first' : ''}`}
              aria-label={`Buka repository GitHub ${project.title}`}
              style={{
                ['--card-accent' as string]: project.accent,
                ['--k' as string]: idx,
              }}
            >
              {idx === 0 && <span className="level-cursor-badge">↓ PILIH</span>}

              <div className="level-topbar">
                <span className="level-code">{project.level}</span>
                <span className="level-badge-box">{project.badge}</span>
              </div>

              {project.image ? (
                <img
                  src={project.image}
                  alt={`Preview ${project.title}`}
                  className="level-photo"
                />
              ) : (
                <div className="level-banner">
                  <span className="level-banner-role">{project.role}</span>
                  <span className="level-banner-headline">{project.bannerText}</span>
                </div>
              )}

              <div className="level-body">
                <h3 className="level-title">{project.title}</h3>
                <p className="level-desc">{project.description}</p>
                <p className="level-stack">{project.stack}</p>
                <span className="level-link">
                  <span>{project.github.replace('https://', '')}</span>
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="more-levels">
          {more.map((project) => (
            <a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="compact-level-card"
              aria-label={`Buka repository GitHub ${project.title}`}
              style={{ ['--card-accent' as string]: project.accent }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: project.accent,
                }}
              >
                {project.level} · {project.role}
              </span>
              <h3 className="level-title">{project.title}</h3>
              <p className="level-desc">{project.description}</p>
              <p className="level-stack" style={{ color: 'var(--ink)' }}>
                {project.stack}
              </p>
              <span className="level-link">
                <span>{project.github.replace('https://', '')}</span>
                <ArrowUpRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
