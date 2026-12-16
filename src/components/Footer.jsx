import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© Artlog. {new Date().getFullYear()}</p>
      <nav aria-label="Artlog elsewhere">
        <a href="https://x.com" target="_blank" rel="noreferrer">
          <span className="sr-only">X (opens in a new tab)</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4l7.2 8.4L4.4 20H6.6l5.4-6.2L16.8 20H20l-7.4-8.8L19.4 4H17.2l-4.9 5.6L7.2 4H4z" />
          </svg>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <span className="sr-only">Instagram (opens in a new tab)</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <circle cx="12" cy="12" r="3.5" />
            <circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a href="https://www.tiktok.com" target="_blank" rel="noreferrer">
          <span className="sr-only">TikTok (opens in a new tab)</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 4c.6 2.6 2.2 4.2 4.8 4.6v2.4c-1.6 0-3.1-.5-4.4-1.4v6.6a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.6a3 3 0 1 0 2.1 2.9V4H14z" />
          </svg>
        </a>
      </nav>
      <p>
        Policies: <Link to="/privacy">Privacy</Link>, <Link to="/terms">Terms</Link> and <Link to="/shipping">Shipping</Link>
      </p>
    </footer>
  );
}
