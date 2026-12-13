import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { useInViewEnter } from '../hooks/useInViewEnter';
import { PixelDino } from './PixelDino';

export function ContactFooter() {
  const { ref, enterState } = useInViewEnter<HTMLElement>(0.12);
  const primaryLinks = PORTFOLIO_DATA.contactLinks.filter((c) => c.variant !== 'social');
  const socialLinks = PORTFOLIO_DATA.contactLinks.filter((c) => c.variant === 'social');

  return (
    <footer id="contact" ref={ref} className="contact-footer" aria-labelledby="contact-heading">
      <div className="checkered-strip" aria-hidden="true" />

      <div className="container contact-inner">
        <div>
          <p className="chapter-badge" data-enter={enterState}>
            <span>05</span>
            <span>·</span>
            <span>KONTAK &amp; KOLABORASI</span>
          </p>

          <h2 id="contact-heading" className="finale-heading">
            PUNYA IDE PROJECT? YUK NGOBROL.
          </h2>

          <div className="finale-tiles" data-enter={enterState} aria-label="RAFAL">
            {PORTFOLIO_DATA.finaleTiles.map((tile, idx) => (
              <span
                key={`${tile.letter}-${idx}`}
                className="finale-tile"
                data-color={tile.color}
                style={{
                  background: tile.bg,
                  ['--r' as string]: tile.rotate,
                  ['--k' as string]: idx,
                }}
              >
                {tile.letter}
              </span>
            ))}
          </div>

          <p className="contact-sub">
            Saya terbuka untuk kolaborasi, magang, project freelance, maupun mengisi sesi sharing.
          </p>

          <div className="contact-primary-row">
            {primaryLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`btn ${link.variant === 'green' ? 'btn-green' : 'btn-blue'}`}
              >
                {link.id === 'email' && <Mail size={16} />}
                <span>{link.label}</span>
                {link.id === 'whatsapp' && <ArrowRight size={16} />}
              </a>
            ))}
          </div>

          <div className="contact-social-row">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <span>{link.label}</span>
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        </div>

        {/* Right Side: Pixel Dino + Portrait Photo (matching updated FigCraft!) */}
        <div className="contact-visual-wrap">
          <div className="contact-dino-aside">
            <PixelDino width={54} className="preloader-dino-hop" />
          </div>
          <div className="contact-portrait-frame">
            <img
              src={PORTFOLIO_DATA.profile.contactPhoto}
              alt="Foto profil Rafal Rialdi"
              className="contact-portrait-img"
            />
          </div>
        </div>
      </div>

      {/* Minimal Bottom Footer Strip (matching updated FigCraft!) */}
      <div className="footer-osd-strip">
        <div className="container footer-osd-inner">
          <div className="footer-osd-left">
            <span className="end-chip">END</span>
            <span>© 2026 RAFAL RIALDI</span>
          </div>
          <div className="footer-squares" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </footer>
  );
}
