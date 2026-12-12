import { PROFILE } from '../data/vansh';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>&copy; 2026 {PROFILE.name} · v2.0</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
