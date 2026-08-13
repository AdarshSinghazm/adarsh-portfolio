import React, { useState } from 'react';
import './Hero.css';
import hero1      from '../assets/hero1.png';
import hero2      from '../assets/hero2.png';
import hero1Dark  from '../assets/hero1_dark.png';
import hero2Dark  from '../assets/hero2_dark.png';
import resumePdf  from '../assets/adarsh_singh_cv.pdf';

export default function Hero({ isDark }) {
  const [hoverSide, setHoverSide] = useState(null);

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
          onMouseEnter={() => setHoverSide('left')}
          onMouseLeave={() => setHoverSide(null)}
        >
          <div className="pane-content">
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

            {/* Designer Side — hero2 (left half) */}
            <div className="split-image-wrapper designer-side-img">
              {/* Light image */}
              <img
                src={hero2}
                alt="Adarsh Singh - Developer Side"
                className={`hero-img hero-img-light ${isDark ? 'img-hidden' : 'img-visible'}`}
              />
              {/* Dark image — crossfades on top */}
              <img
                src={hero2Dark}
                alt="Adarsh Singh - Developer Side Dark"
                className={`hero-img hero-img-dark ${isDark ? 'img-visible' : 'img-hidden'}`}
              />
            </div>

            {/* Coder Side — hero1 (right half) */}
            <div className="split-image-wrapper coder-side-img">
              {/* Light image */}
              <img
                src={hero1}
                alt="Adarsh Singh - Coder Side"
                className={`hero-img hero-img-light ${isDark ? 'img-hidden' : 'img-visible'}`}
              />
              {/* Dark image — crossfades on top */}
              <img
                src={hero1Dark}
                alt="Adarsh Singh - Coder Side Dark"
                className={`hero-img hero-img-dark ${isDark ? 'img-visible' : 'img-hidden'}`}
              />
            </div>

          </div>
        </div>

        {/* Right Side: Coder */}
        <div
          className="hero-pane right-pane"
          onMouseEnter={() => setHoverSide('right')}
          onMouseLeave={() => setHoverSide(null)}
        >
          <div className="pane-content">
            <h1 className="pane-title">&lt;coder&gt;</h1>
            <p className="pane-desc">
              Practicing Data Structures &amp; Algorithms in Java, and building side projects to grow as a full-stack developer.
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
