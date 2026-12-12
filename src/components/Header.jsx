import { PROFILE } from '../data/vansh';

export default function Header({ theme, toggleTheme, menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="wrap header-inner">
        <a href="#home" className="brand">
          {PROFILE.name}
        </a>

        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main">
          <a href="#skills" className="nav-link" onClick={closeMenu}>
            Skills
          </a>
          <a href="#projects" className="nav-link" onClick={closeMenu}>
            Projects
          </a>
          <a href="#education" className="nav-link" onClick={closeMenu}>
            Education
          </a>
          <a href="#certificates" className="nav-link" onClick={closeMenu}>
            Certificates
          </a>
          <a href="#contact" className="nav-link" onClick={closeMenu}>
            Contact
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle theme"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <a download className="btn btn-small">
            Resume
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
