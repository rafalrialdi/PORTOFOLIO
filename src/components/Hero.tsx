import { ArrowDown, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface HeroProps {
  revealed: boolean;
  onNavigate: (id: string) => void;
}

export function Hero({ revealed, onNavigate }: HeroProps) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="hero"
      data-revealed={revealed ? 'true' : 'false'}
      aria-labelledby="hero-heading"
    >
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-heading" className="slab-title hero-heading">
              <span className="slab-line slab hero-slab-1 hero-anim">
                {profile.name}
              </span>
              <span
                className="slab-line slab hero-slab-2 hero-anim"
                data-color="red"
              >
                {profile.role}
              </span>
            </h1>

            <p className="hero-tagline hero-lead-anim hero-anim">
              {profile.tagline}
            </p>

            <p className="hero-description hero-lead-anim hero-anim">
              {profile.heroBio}
            </p>

            <div className="hero-actions hero-actions-anim hero-anim">
              <a
                href="#projects"
                className="btn btn-blue"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
              >
                <span>Lihat Project</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="#contact"
                className="btn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                <span>Hubungi Saya</span>
              </a>
            </div>
          </div>

          <div className="hero-visual hero-visual-anim hero-anim">
            <div className="retro-frame">
              <div className="retro-frame-topbar">
                <span>▶ PLAY · PEMATERI &amp; FULL STACK DEV</span>
              </div>
              <div className="retro-frame-body">
                <img
                  src={profile.heroPhoto}
                  alt="Rafal Rialdi saat menjadi pemateri implementasi sistem web di MTs Al-Falah Klender"
                  className="retro-frame-img"
                />
                <p className="retro-frame-caption">{profile.heroCaption}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero-scroll hero-anim"
        aria-label="Gulir ke bagian Tentang"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('about');
        }}
      >
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
