import React, { useState } from 'react';
import './Hero.css';
import hero1     from '../assets/hero1.png';
import hero2     from '../assets/hero2.png';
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

        {/* Center Split Image */}
        <div className="hero-center-split" onMouseEnter={() => setHoverSide(null)}>
          <div className="split-image-container">
            <div className="split-image-wrapper designer-side-img">
              <img src={hero2} alt="Adarsh Singh - Developer Side" />
            </div>
            <div className="split-image-wrapper coder-side-img">
              <img src={hero1} alt="Adarsh Singh - Coder Side" />
            </div>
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
