import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="footer-built">Built with Vite & React</span>
        <a href="#top" className="link">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
