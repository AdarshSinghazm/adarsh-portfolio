import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './Blog.css';
import posts from '../data/blogPosts';

// Simple markdown-lite renderer for the blog content
function renderContent(raw) {
  const lines = raw.trim().split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('## ')) {
      elements.push(<h2 key={i} className="post-h2">{line.slice(3)}</h2>);
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(<p key={i} className="post-bold">{line.slice(2, -2)}</p>);
    } else if (line === '---') {
      elements.push(<hr key={i} className="post-divider" />);
    } else if (line.startsWith('- ')) {
      // Collect consecutive list items
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(<li key={i}>{lines[i].slice(2)}</li>);
        i++;
      }
      elements.push(<ul key={`ul-${i}`} className="post-list">{items}</ul>);
      continue;
    } else if (line.trim() !== '') {
      // Split by bold (**text**), inline code (`text`), and markdown links ([text](url))
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return <code key={idx} className="post-inline-code">{part.slice(1, -1)}</code>;
        }
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          return (
            <a
              key={idx}
              href={linkMatch[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="post-link"
            >
              {linkMatch[1]}
            </a>
          );
        }
        return part;
      });
      elements.push(<p key={i} className="post-p">{parts}</p>);
    } else {
      elements.push(<br key={i} />);
    }
    i++;
  }
  return elements;
}

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="blog-page">
        <div className="blog-page-inner">
          <p className="post-p">Post not found.</p>
          <Link to="/blog" className="blog-back-link">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  const currentIndex = posts.findIndex((p) => p.id === id);
  const prev = posts[currentIndex - 1];
  const next = posts[currentIndex + 1];

  return (
    <div className="blog-page">
      <div className="blog-page-inner blog-post-inner">

        {/* Back */}
        <Link to="/blog" className="blog-back-link">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="19 12 5 12" />
            <polyline points="12 5 5 12 12 19" />
          </svg>
          All Posts
        </Link>

        {/* Post header */}
        <div className="post-header">
          <div className="blog-card-meta">
            <span className="blog-tag">{post.tag}</span>
            <span className="blog-card-date">{post.date} · {post.readTime}</span>
          </div>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-excerpt">{post.excerpt}</p>
          <div className="post-header-divider" />
        </div>

        {/* Post body */}
        <article className="post-body">
          {renderContent(post.content)}
        </article>

        {/* Prev / Next navigation */}
        <div className="post-nav">
          {prev ? (
            <Link to={`/blog/${prev.id}`} className="post-nav-link post-nav-prev">
              <span className="post-nav-label">← Previous</span>
              <span className="post-nav-title">{prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={`/blog/${next.id}`} className="post-nav-link post-nav-next">
              <span className="post-nav-label">Next →</span>
              <span className="post-nav-title">{next.title}</span>
            </Link>
          ) : <div />}
        </div>

      </div>
    </div>
  );
}
