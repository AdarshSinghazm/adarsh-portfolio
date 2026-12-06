import React from 'react';
import './Projects.css';
import quickToolsMockup from '../assets/quicktools_mockup.jpg';
import quickToolsMockup2 from '../assets/quicktools_mockup_2.jpg';
import bloodLink1 from '../assets/bloodlink1.png';
import bloodLink2 from '../assets/bloodlink2.png';

const projectsData = [
  {
    category: "WEB APPLICATION",
    title: "QuickToolsFree",
    subtitle: "A lightweight suite of browser-based developer utilities.",
    description: "A collection of free, browser-based utilities built to optimize your daily workflow. Features a fully custom Pomodoro timer, dynamic task checklist, and interactive typing trainer built client-side. Zero external dependencies and runs entirely client-side for maximum speed and offline capability.",
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/AdarshSinghazm/learn-JavaScript.git",
    liveUrl: "https://quicktoolsfree.vercel.app/",
    image: quickToolsMockup,
    image2: quickToolsMockup2
  },
  {
    category: "FULL-STACK WEB APPLICATION",
    title: "BloodLink",
    subtitle: "Emergency blood-donor matching connecting hospitals and donors.",
    description: "An emergency blood-donor matching platform on the MERN stack. A hospital raises an urgent request and BloodLink finds donors who can actually donate (compatible blood group, available, outside the 90-day cooldown), contacting them in widening waves, closest first, until the need is covered. Phone numbers stay private until the other side commits.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/AdarshSinghazm/bloodlink.git",
    liveUrl: "https://bloodlink-eta-blue.vercel.app/hospital",
    image: bloodLink1,
    image2: bloodLink2,
    wideBg: true
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section fade-in-section">
      
      <div className="projects-section-header">
        <span className="projects-eyebrow">SELECTED WORK</span>
        <h2 className="projects-title-practical">projects.</h2>
        <p className="projects-subtitle-practical">A collection of web applications.</p>
      </div>

      <div className="projects-list">
        {projectsData.map((project, index) => (
          <article key={index} className={`project-item${index % 2 === 1 ? ' reverse' : ''}`}>
            
            {/* Left Column: Tilted Overlapping Screenshot Stack (Clickable to Live Link) */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-layers-container${project.wideBg ? ' wide-bg' : ''}`}
              title={`Visit ${project.title} live demo`}
            >
              {/* Background Screenshot */}
              <div className="project-layer-bg">
                <img 
                  src={project.image2} 
                  alt={`${project.title} Secondary View`} 
                  className="project-layer-img" 
                />
              </div>
              
              {/* Foreground Screenshot */}
              <div className="project-layer-fg">
                <img 
                  src={project.image} 
                  alt={`${project.title} Desktop View`} 
                  className="project-layer-img" 
                />
              </div>
            </a>

            {/* Middle: Minimalist Gold Divider Line */}
            <div className="project-divider" aria-hidden="true"></div>

            {/* Right Column: Details & Actions */}
            <div className="project-details">
              <h3 className="project-card-title">0{index + 1}. {project.title}</h3>
              <p className="project-description-practical">{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-action-btn btn-sec"
                  title="View GitHub Repository"
                >
                  GitHub
                </a>
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-action-btn btn-prim"
                  title="Visit Live Site"
                >
                  Live Demo &rarr;
                </a>
              </div>
            </div>

          </article>
        ))}
      </div>
    </section>
  );
}
