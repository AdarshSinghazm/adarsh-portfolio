import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section fade-in-section">
      {/* Section Header (Practical UI style) */}
      <div className="about-section-header">
        <span className="about-eyebrow">BACKGROUND</span>
        <h2 className="about-title-practical">about.</h2>
        <p className="about-subtitle-practical">A brief introduction of my journey.</p>
      </div>
      
      <div className="about-columns">
        {/* Left Column: Narrative Bio */}
        <div className="about-left">
          <p className="about-text">
            I'm Adarsh, a 3rd-year B.Tech Computer Science student who started coding not too long ago and has been hooked ever since. I began with the basics — HTML, CSS, and JavaScript — and gradually levelled up to building full projects with React.
          </p>
          <p className="about-text">
            I'm currently learning Data Structures &amp; Algorithms in Java while simultaneously building web projects to apply what I learn. I believe the best way to grow as a developer is to keep building, breaking things, and figuring out why. I'm actively looking for internship opportunities where I can contribute, learn from experienced developers, and grow in a real engineering environment.
          </p>
        </div>

        {/* Right Column: Highlight Cards */}
        <div className="about-right">
          
          {/* Card 1: Java DSA */}
          <div className="about-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 18v-3.8c0-1-.8-1.8-1.8-1.8H9.8c-1 0-1.8-.8-1.8-1.8V4" />
                <rect width="6" height="4" x="5" y="18" rx="1" />
                <rect width="6" height="4" x="13" y="18" rx="1" />
                <circle cx="16" cy="4" r="2" fill="currentColor" />
              </svg>
            </div>
            <div className="about-card-info">
              <h3 className="about-card-title">Algorithms & DSA</h3>
              <p className="about-card-desc">Learning DSA step by step in Java — arrays, linked lists, trees, and beyond.</p>
            </div>
          </div>

          {/* Card 2: Frontend */}
          <div className="about-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
            </div>
            <div className="about-card-info">
              <h3 className="about-card-title">Modern Frontend</h3>
              <p className="about-card-desc">Building real web projects with React and CSS to sharpen my frontend skills.</p>
            </div>
          </div>

          {/* Card 3: AI & Fullstack */}
          <div className="about-card">
            <div className="about-card-icon">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="16" height="16" x="4" y="4" rx="2" />
                <rect width="6" height="6" x="9" y="9" rx="1" />
                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
              </svg>
            </div>
            <div className="about-card-info">
              <h3 className="about-card-title">Fullstack & AI</h3>
              <p className="about-card-desc">Experimenting with APIs and backend basics to become a well-rounded developer.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
