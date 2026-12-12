import { PROFILE } from '../data/vansh';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="status-note">
            <span className="status-dot" />
            {PROFILE.status}
          </p>
          <h1>{PROFILE.name}</h1>
          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-desc">{PROFILE.intro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn">
              View projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>

          <div className="hero-links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </div>
        </div>

        <aside className="portrait-card">
          <img src={PROFILE.avatarUrl} alt={PROFILE.name} />
          <div className="portrait-caption">
            <span>{PROFILE.location}</span>
            <span>B.Tech &apos;27</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
