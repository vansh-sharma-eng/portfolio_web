import { useRef } from 'react';
import { CERTIFICATES } from '../data/vansh';

export default function Certificates() {
  const gridRef = useRef(null);

  const scrollBy = (dir) => {
    if (gridRef.current) {
      gridRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
    }
  };

  return (
    <section id="certificates" className="section reveal">
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2>Certificates</h2>
            <span className="section-kicker">Verified coursework</span>
          </div>
          <div className="cert-arrows">
            <button
              type="button"
              className="icon-btn"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll certificates left"
            >
              ←
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => scrollBy(1)}
              aria-label="Scroll certificates right"
            >
              →
            </button>
          </div>
        </div>

        <div className="cert-grid" ref={gridRef}>
          {CERTIFICATES.map((cert) => (
            <article className="cert-card" key={cert.title}>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-preview"
                aria-label={`Preview ${cert.title}`}
              >
                <iframe
                  src={`${cert.url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title={cert.title}
                  loading="lazy"
                  tabIndex={-1}
                />
              </a>
              <div className="cert-content">
                <div>
                  <p className="cert-issuer">
                    {cert.issuer} · {cert.date}
                  </p>
                  <h3>{cert.title}</h3>
                </div>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-small btn-ghost"
                >
                  View Certificate ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
