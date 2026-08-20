import React from 'react';
import { Link } from 'react-router-dom';
import './Blog.css';
import posts from '../data/blogPosts';

export default function BlogList() {
  return (
    <div className="blog-page">
      <div className="blog-page-inner">

        {/* Header */}
        <div className="blog-header">
          <Link to="/" className="blog-back-link">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="19 12 5 12" />
              <polyline points="12 5 5 12 12 19" />
            </svg>
            Back to Portfolio
          </Link>
          <span className="blog-eyebrow">WRITING</span>
          <h1 className="blog-title">blog.</h1>
          <p className="blog-subtitle">Thoughts from a CS student figuring things out.</p>
        </div>

        {/* Posts list */}
        <div className="blog-list">
          {posts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="blog-card">
              <div className="blog-card-meta">
                <span className="blog-tag">{post.tag}</span>
                <span className="blog-card-date">{post.date} · {post.readTime}</span>
              </div>
              <h2 className="blog-card-title">{post.title}</h2>
              <p className="blog-card-excerpt">{post.excerpt}</p>
              <span className="blog-read-more">
                Read more
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="5 12 19 12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
