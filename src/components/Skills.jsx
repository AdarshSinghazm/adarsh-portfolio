import React from 'react';
import './Skills.css';

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Java", iconKey: "java" },
      { name: "C", iconKey: "c" },
      { name: "Python", iconKey: "python" },
      { name: "JavaScript", iconKey: "javascript" }
    ]
  },
  {
    category: "Web & Libraries",
    skills: [
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "React", iconKey: "react" }
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "SQL", iconKey: "sql" },
      { name: "MongoDB", iconKey: "mongodb" }
    ]
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Vercel", iconKey: "vercel" }
    ]
  }
];

const renderSkillIcon = (key) => {
  const props = {
    className: "skill-pill-icon",
    viewBox: "0 0 24 24",
    width: "16",
    height: "16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  switch (key) {
    case "java":
      return (
        <svg {...props}>
          <path d="M6 8h10M17 12a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8h14Z" />
          <path d="M9 1v3M13 1v3M6 23h12" />
          <path d="M17 8h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1" />
        </svg>
      );
    case "c":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="M15 9a3 3 0 0 0-3-3 6 6 0 0 0 0 12 3 3 0 0 0 3-3" />
        </svg>
      );
    case "python":
      return (
        <svg {...props}>
          <path d="M12 2v8a2 2 0 0 0 2 2h8" />
          <path d="M12 22v-8a2 2 0 0 0-2-2H2" />
          <circle cx="17" cy="7" r="1" fill="currentColor" />
          <circle cx="7" cy="17" r="1" fill="currentColor" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...props}>
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M10 15v-2a1 1 0 0 0-1-1H7a1 1 0 0 1-1-1V8M14 8h2a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h2" />
        </svg>
      );
    case "html":
      return (
        <svg {...props}>
          <path d="m8 19-7-7 7-7M16 19l7-7-7-7M14 4.5l-4 15" />
        </svg>
      );
    case "css":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M8 8h8l-1 5H9l.5 2.5" />
        </svg>
      );
    case "react":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case "sql":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
        </svg>
      );
    case "mongodb":
      return (
        <svg {...props}>
          <path d="M12 2c0 0-6 4-6 10s4 10 6 10 6-4 6-10-6-10-6-10z" />
          <path d="M12 2v20" />
        </svg>
      );
    case "git":
      return (
        <svg {...props}>
          <line x1="6" y1="3" x2="6" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M6 15a9 9 0 0 0 9-9" />
        </svg>
      );
    case "github":
      return (
        <svg {...props}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "vscode":
      return (
        <svg {...props}>
          <path d="M22 6 6 18l-4-4 16-12Z" />
          <path d="M22 18 6 6l-4 4 16 12Z" />
        </svg>
      );
    case "vercel":
      return (
        <svg {...props} fill="currentColor">
          <path d="m12 3 10 18H2L12 3z" />
        </svg>
      );
    default:
      return null;
  }
};

export default function Skills() {
  return (
    <section id="skills" className="section fade-in-section">
      <div className="skills-columns">
        
        {/* Left Column: Descriptive Headers & Subtitles */}
        <div className="skills-left">
          <span className="skills-eyebrow">MY TOOLKIT</span>
          <h3 className="skills-card-title-practical">skills.</h3>
          <h4 className="skills-subtitle-practical">Technologies and tools.</h4>
          <p className="skills-description-practical">
            A structured collection of languages, libraries, and workflows that I utilize to solve core computational logic and construct responsive web applications.
          </p>
        </div>

        {/* Right Column: Skills Grouped Pills Grid */}
        <div className="skills-right">
          {skillCategories.map((group, index) => (
            <div key={index} className="skills-category-group">
              <h5 className="skills-category-title">{group.category}</h5>
              <div className="skills-pills-list">
                {group.skills.map((skill, sIndex) => (
                  <span key={sIndex} className="skills-pill-item">
                    {renderSkillIcon(skill.iconKey)}
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
