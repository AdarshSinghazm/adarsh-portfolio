import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#hero" className="footer-logo" onClick={scrollToTop}>
          Adarsh Singh
        </a>
        <p className="footer-copy">
          © {year} Adarsh Singh. Built with React &amp; Vite.
        </p>
        <div className="footer-links">
          <a href="https://github.com/trycatchadarsh" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          <span className="footer-dot">·</span>
          <a href="https://linkedin.com/in/adarsh-singh" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
          <span className="footer-dot">·</span>
          <a href="https://www.instagram.com/trycatchadarsh/" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
