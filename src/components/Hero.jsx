import React, { useState } from 'react';
import './Hero.css';
import hero1     from '../assets/hero1.png';
import hero2     from '../assets/hero2.png';
import hero1Dark from '../assets/hero1_dark.png';
import hero2Dark from '../assets/hero2_dark.png';
import resumePdf from '../assets/adarsh_singh_cv.pdf';

export default function Hero() {
  const [hoverSide, setHoverSide] = useState(null);

  const handleMouseEnter = (side) => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (min-width: 769px)').matches) {
      setHoverSide(side);
    }
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-container">
      <div className={`hero-split-layout ${hoverSide ? `hover-${hoverSide}` : ''}`}>

        {/* Left Side: Developer */}
        <div
          className="hero-pane left-pane"
          onMouseEnter={() => handleMouseEnter('left')}
          onMouseLeave={() => setHoverSide(null)}
        >
          <div className="pane-content">
            {/* Status Pill */}
            <div className="hero-status-pill">
              <span className="status-pulse-dot" />
              <span className="status-pill-text">Available for opportunities</span>
            </div>

            <h1 className="pane-title">developer</h1>
            <p className="pane-desc">
              A beginner developer building modern web apps with React, HTML, and CSS — learning every day by shipping real projects.
            </p>
            <div className="pane-actions">
              <a href="#projects" className="hero-btn btn-filled" onClick={scrollToProjects}>
                View Projects
              </a>
            </div>
          </div>
        </div>

        {/* Center Split Image Container */}
        <div className="hero-center-split" onMouseEnter={() => setHoverSide(null)}>
          <div className="split-image-container">
            <div className="split-image-wrapper designer-side-img">
              <img className="hero-img-light" src={hero2} alt="Adarsh Singh - Developer Side" />
              <img className="hero-img-dark" src={hero2Dark} alt="" aria-hidden="true" />
            </div>
            <div className="split-image-wrapper coder-side-img">
              <img className="hero-img-light" src={hero1} alt="Adarsh Singh - Coder Side" />
              <img className="hero-img-dark" src={hero1Dark} alt="" aria-hidden="true" />
            </div>
          </div>

          {/* Floating Cylinder Social Links Capsule — Perfectly centered right below image */}
          <div className="hero-social-capsule">
            <a
              href="mailto:adarshsinghazm@gmail.com"
              className="hero-social-link"
              title="Email (adarshsinghazm@gmail.com)"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <span className="hero-social-divider" />
            <a
              href="https://github.com/AdarshSinghazm"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              title="GitHub Profile"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <span className="hero-social-divider" />
            <a
              href="https://linkedin.com/in/adarshsinghazm"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              title="LinkedIn Profile"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <span className="hero-social-divider" />
            <a
              href="https://www.instagram.com/trycatchadarsh/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              title="Instagram Profile"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Side: Coder */}
        <div
          className="hero-pane right-pane"
          onMouseEnter={() => handleMouseEnter('right')}
          onMouseLeave={() => setHoverSide(null)}
        >
          <div className="pane-content">
            <h1 className="pane-title">&lt;coder&gt;</h1>
            <p className="pane-desc">
              Practicing Data Structures &amp; Algorithms in Java, solving daily challenges on LeetCode and competing in Codeforces rounds to build problem solving skills.
            </p>
            <div className="pane-actions">
              <a href={resumePdf} className="hero-btn btn-outlined" target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
