// src/components/Footer/Footer.jsx
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-container">
      <p>© {new Date().getFullYear()} Võ Công Trí. Built with React & Vite.</p>
      <div className="social-links">
        <a href="https://github.com/Hell-Haven" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}