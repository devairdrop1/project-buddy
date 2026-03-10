'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Avatar from './Avatar';
import Badge from './Badge';

export default function PostCard({ post, index = 0 }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [connected, setConnected] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <motion.div
      className="post-card card-static"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      {/* Author header */}
      <div className="post-header">
        <Link href={`/profile/${post.author.slug}`} style={{ textDecoration: 'none' }}>
          <Avatar emoji={post.author.avatar} color={post.author.avatarColor} size={40} />
        </Link>
        <div className="post-author-info">
          <Link href={`/profile/${post.author.slug}`} className="post-author-name">
            {post.author.name}
          </Link>
          <span className="post-meta">
            {post.author.college} · {post.author.year} · {post.timestamp}
          </span>
        </div>
        <button
          className={`connect-btn ${connected ? 'connected' : ''}`}
          onClick={() => setConnected(!connected)}
        >
          {connected ? '✓ Connected' : 'Connect'}
        </button>
      </div>

      {/* Post content */}
      <p className="post-content">{post.content}</p>

      {/* Open to collaborate banner */}
      {post.isOpenToCollab && (
        <div className="collab-banner">
          <span>🤝</span> Open to Collaborate
        </div>
      )}

      {/* Attached project */}
      {post.attachedProject && (
        <Link href={`/project/${post.attachedProject.slug}`} className="attached-project">
          <div className="project-preview-header">
            <Avatar emoji={post.attachedProject.avatar} color={post.attachedProject.avatarColor} size={36} />
            <div className="project-preview-info">
              <span className="project-preview-title">{post.attachedProject.title}</span>
              <Badge text={post.attachedProject.status} />
            </div>
          </div>
          <p className="project-preview-desc">{post.attachedProject.description}</p>
          <div className="project-preview-tags">
            {post.attachedProject.skills.slice(0, 4).map((skill) => (
              <span key={skill} className="mini-tag">{skill}</span>
            ))}
          </div>
          <div className="project-preview-footer">
            <span className="member-count">
              👥 {post.attachedProject.members}/{post.attachedProject.maxMembers} members
            </span>
            <span className="view-project-link">View Project →</span>
          </div>
        </Link>
      )}

      {/* Tags */}
      <div className="post-tags">
        {post.tags.map((tag) => (
          <span key={tag} className="tag-pill">{tag}</span>
        ))}
      </div>

      {/* Actions */}
      <div className="post-actions">
        <button className={`action-btn ${liked ? 'liked' : ''}`} onClick={handleLike}>
          <span>{liked ? '❤️' : '🤍'}</span>
          <span>{likeCount}</span>
        </button>
        <button className="action-btn">
          <span>💬</span>
          <span>{post.comments}</span>
        </button>
        <button className="action-btn">
          <span>🔄</span>
          <span>{post.reposts}</span>
        </button>
      </div>

      <style jsx>{`
        .post-card {
          padding: 20px;
          margin-bottom: 12px;
          transition: border-color 0.2s ease;
        }
        .post-card:hover {
          border-color: rgba(94, 106, 210, 0.12);
        }
        .post-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }
        .post-author-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .post-author-name {
          font-weight: 600;
          font-size: 14px;
          color: var(--text-primary);
          text-decoration: none;
          transition: color 0.2s;
        }
        .post-author-name:hover {
          color: var(--accent);
        }
        .post-meta {
          font-size: 12px;
          color: var(--text-tertiary);
          margin-top: 2px;
        }
        .connect-btn {
          padding: 6px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid var(--border-subtle);
          background: rgba(94, 106, 210, 0.08);
          color: var(--accent);
          font-family: var(--font-body);
        }
        .connect-btn:hover {
          background: rgba(94, 106, 210, 0.15);
          border-color: var(--accent);
        }
        .connect-btn.connected {
          background: rgba(0, 201, 167, 0.1);
          color: var(--teal);
          border-color: rgba(0, 201, 167, 0.2);
        }
        .post-content {
          font-size: 14px;
          line-height: 1.65;
          color: var(--text-primary);
          margin-bottom: 12px;
          white-space: pre-line;
        }
        .collab-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: rgba(249, 115, 22, 0.08);
          border: 1px solid rgba(249, 115, 22, 0.15);
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--orange);
          margin-bottom: 12px;
        }
        .attached-project {
          display: block;
          padding: 14px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          margin-bottom: 12px;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .attached-project:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(94, 106, 210, 0.15);
        }
        .project-preview-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }
        .project-preview-info {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
        }
        .project-preview-title {
          font-weight: 700;
          font-size: 14px;
          color: var(--text-primary);
          font-family: var(--font-heading);
          letter-spacing: -0.02em;
        }
        .project-preview-desc {
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 10px;
          line-height: 1.5;
        }
        .project-preview-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 10px;
        }
        .mini-tag {
          padding: 2px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 500;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
        }
        .project-preview-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .member-count {
          font-size: 12px;
          color: var(--text-tertiary);
        }
        .view-project-link {
          font-size: 12px;
          color: var(--accent);
          font-weight: 600;
        }
        .post-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 14px;
        }
        .post-actions {
          display: flex;
          gap: 4px;
          border-top: 1px solid var(--border-subtle);
          padding-top: 12px;
        }
        .action-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: var(--font-body);
        }
        .action-btn:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .action-btn.liked {
          color: #EF4444;
        }
      `}</style>
    </motion.div>
  );
}
