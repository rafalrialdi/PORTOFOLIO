import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  motionOn: boolean;
  onToggleMotion: () => void;
  onNavigate: (id: string) => void;
}

export function Navbar({
  activeSection,
  motionOn,
  onToggleMotion,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a
            href="#top"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: motionOn ? 'smooth' : 'auto' });
            }}
          >
            <span className="brand-mark" aria-hidden="true">
              <i style={{ background: '#2464e8' }} />
              <i style={{ background: '#fbbc05' }} />
              <i style={{ background: '#ea4335' }} />
              <i style={{ background: '#34a853' }} />
            </span>
            <span className="brand-text">
              <span className="brand-name">{PORTFOLIO_DATA.profile.name}</span>
              <span className="brand-role">{PORTFOLIO_DATA.profile.role}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  style={{ ['--nav-accent' as string]: item.accent }}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="motion-switch"
              onClick={onToggleMotion}
              aria-pressed={motionOn}
              title="Nyalakan atau matikan animasi"
            >
              <span>ANIMASI</span>
              <span className={`motion-pill ${motionOn ? '' : 'is-off'}`}>
                {motionOn ? 'NYALA' : 'MATI'}
              </span>
            </button>

            <a
              href="#contact"
              className="nav-cta"
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              <span>Hubungi Saya</span>
              <ArrowRight size={15} />
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Navigasi mobile">
          {PORTFOLIO_DATA.navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'is-active' : ''}
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
