import { PORTFOLIO_DATA } from '../data/portfolio';
import { useInViewEnter } from '../hooks/useInViewEnter';
import { ChapterRoad } from './JourneyRoad';

export function AboutSection() {
  const { profile } = PORTFOLIO_DATA;
  const { ref, enterState } = useInViewEnter<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="chapter"
      data-side="right"
      aria-labelledby="about-heading"
    >
      <ChapterRoad side="right" />

      <div className="container chapter-content">
        <p className="chapter-badge" data-enter={enterState}>
          <span>01</span>
          <span>·</span>
          <span>TENTANG SAYA</span>
        </p>

        <h2 id="about-heading" className="slab-title chapter-title" data-enter={enterState}>
          <span className="slab-line">KENALAN DENGAN</span>
          <span className="slab-line slab">RAFAL RIALDI</span>
        </h2>

        <div className="about-grid">
          <div>
            <p className="about-bio">{profile.aboutBio}</p>

            <div className="vision-block">
              <p className="vision-eyebrow">{profile.visionEyebrow}</p>
              <p className="vision-text">{profile.visionText}</p>
            </div>
          </div>

          <div className="about-visual-col">
            <p className="dino-speech">{profile.dinoSpeech}</p>
            <div className="retro-frame">
              <div className="retro-frame-body">
                <img
                  src={profile.aboutPhoto}
                  alt="Serah terima sistem E-Librarya di MTs Al-Falah Klender"
                  className="retro-frame-img"
                />
                <p className="retro-frame-caption">{profile.aboutCaption}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
