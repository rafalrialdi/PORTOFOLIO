import { useState } from 'react';
import { PORTFOLIO_DATA, type CertificateItem } from '../data/portfolio';
import { useInViewEnter } from '../hooks/useInViewEnter';
import { ChapterRoad } from './JourneyRoad';

export function TimelineSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const { ref, enterState } = useInViewEnter<HTMLElement>(0.1);

  return (
    <section
      id="timeline"
      ref={ref}
      className="chapter"
      data-side="left"
      aria-labelledby="timeline-heading"
    >
      <ChapterRoad side="left" />

      <div className="container chapter-content">
        <p className="chapter-badge" data-enter={enterState}>
          <span>04</span>
          <span>·</span>
          <span>PERJALANAN &amp; SERTIFIKAT</span>
        </p>

        <h2 id="timeline-heading" className="slab-title chapter-title" data-enter={enterState}>
          <span className="slab-line">PENGALAMAN</span>
          <span className="slab-line slab" data-color="green">
            &amp; SERTIFIKAT
          </span>
        </h2>

        {/* Retro Gantt Chart */}
        <div className="gantt-box">
          <div className="gantt-inner">
            <div className="gantt-years">
              <span>2019 — 2023</span>
              <span>2023 — 2024</span>
              <span>2024 — 2026 (SEKARANG)</span>
            </div>
            <div className="gantt-bars">
              <div className="gantt-bar" style={{ background: '#fbbc05', color: '#172d43' }}>
                2019–2023 · BISNIS FASHION OHIO
              </div>
              <div className="gantt-bar" style={{ background: '#2464e8', color: '#ffffff' }}>
                2023–2024 · SALES PT INFONET
              </div>
              <div className="gantt-bar" style={{ background: '#34a853', color: '#ffffff' }}>
                2024–2026 · UNPAM SEMESTER 5 &amp; FULL STACK DEV
              </div>
            </div>
          </div>
        </div>

        {/* Experience Cards */}
        <div className="exp-grid">
          {PORTFOLIO_DATA.experiences.map((exp) => (
            <article key={exp.company} className="exp-card">
              <p className="exp-period" style={{ color: exp.color }}>
                {exp.period}
              </p>
              <h3 className="exp-title">
                {exp.role} | {exp.company}
              </h3>
              <p className="level-desc">{exp.summary}</p>
              <ul className="exp-bullets">
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Certificates Anchor */}
        <div id="certificates" style={{ scrollMarginTop: 'var(--navbar-height)' }}>
          <h3 className="cert-heading">
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 12,
                background: '#34a853',
                border: '1px solid var(--ink)',
              }}
              aria-hidden="true"
            />
            <span>SERTIFIKAT TERVERIFIKASI (RAFAL RIALDI)</span>
          </h3>

          <div className="cert-list">
            {PORTFOLIO_DATA.certificates.map((cert) => (
              <button
                key={cert.num}
                type="button"
                className="cert-row"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Lihat sertifikat ${cert.title} dari ${cert.issuer}`}
              >
                <span className="cert-left">
                  <span
                    className="cert-num"
                    style={{
                      background: cert.color,
                      color: cert.textColor ?? '#ffffff',
                    }}
                  >
                    {cert.num}
                  </span>
                  <span className="cert-name">
                    {cert.title} — {cert.issuer}
                  </span>
                </span>

                <span
                  className={`cert-badge-btn ${cert.highlight ? 'is-highlight' : ''}`}
                >
                  {cert.badgeText}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail sertifikat ${selectedCert.title}`}
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--blue)',
                  }}
                >
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
                <h3 className="level-title" style={{ marginTop: 4 }}>
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedCert(null)}
              >
                TUTUP ✕
              </button>
            </div>

            {selectedCert.image ? (
              <img
                src={selectedCert.image}
                alt={`Sertifikat ${selectedCert.title}`}
                style={{ width: '100%', border: '1px solid var(--ink)' }}
              />
            ) : (
              <div
                style={{
                  padding: '1.25rem',
                  border: '1px solid var(--ink)',
                  background: 'var(--surface)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                }}
              >
                <p style={{ margin: '0 0 0.5rem' }}>
                  <strong>Penerima:</strong> Rafal Rialdi
                </p>
                <p style={{ margin: '0 0 0.5rem' }}>
                  <strong>Penyelenggara:</strong> {selectedCert.issuer}
                </p>
                <p style={{ margin: '0 0 0.5rem' }}>
                  <strong>Tanggal Terbit:</strong> {selectedCert.date}
                </p>
                {selectedCert.credentialId && (
                  <p style={{ margin: 0 }}>
                    <strong>ID Sertifikat:</strong> {selectedCert.credentialId}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
