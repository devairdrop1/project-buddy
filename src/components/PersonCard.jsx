'use client';

import { useState } from 'react';
import Link from 'next/link';
import Avatar from './Avatar';

export default function PersonCard({ user, compact = false }) {
  const [connected, setConnected] = useState(false);

  return (
    <div className={`person-card card ${compact ? 'compact' : ''}`}>
      <div className="person-card-top">
        <Link href={`/profile/${user.slug}`} style={{ textDecoration: 'none' }}>
          <Avatar emoji={user.avatar} color={user.avatarColor} size={compact ? 36 : 48} />
        </Link>
        <div className="person-card-info">
          <Link href={`/profile/${user.slug}`} className="person-card-name">
            {user.name}
          </Link>
          <span className="person-card-meta">{user.college} · {user.year}</span>
        </div>
        {user.matchScore && !compact && (
          <div className="match-badge">{user.matchScore}%</div>
        )}
      </div>

      {!compact && user.bio && (
        <p className="person-card-bio">{user.bio}</p>
      )}

      <div className="person-card-skills">
        {user.skills.slice(0, compact ? 2 : 3).map((skill) => (
          <span key={skill} className="mini-tag">{skill}</span>
        ))}
        {user.skills.length > (compact ? 2 : 3) && (
          <span className="mini-tag more">+{user.skills.length - (compact ? 2 : 3)}</span>
        )}
      </div>

      <div className="person-card-actions">
        <button
          className={`connect-btn ${connected ? 'connected' : ''}`}
          onClick={() => setConnected(!connected)}
        >
          {connected ? '✓ Connected' : 'Connect'}
        </button>
        {!compact && (
          <Link href={`/profile/${user.slug}`} className="view-profile-btn">
            View Profile
          </Link>
        )}
      </div>

      <style jsx>{`
        .person-card {
          padding: ${compact ? '12px' : '18px'};
          display: flex;
          flex-direction: column;
          gap: ${compact ? '8px' : '12px'};
        }
        .person-card-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .person-card-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .person-card-name {
          font-weight: 600;
          font-size: ${compact ? '13px' : '14px'};
          color: var(--text-primary);
          text-decoration: none;
          transition: color 0.2s;
        }
        .person-card-name:hover {
          color: var(--accent);
        }
        .person-card-meta {
          font-size: ${compact ? '11px' : '12px'};
          color: var(--text-tertiary);
          margin-top: 1px;
        }
        .match-badge {
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          background: rgba(0, 201, 167, 0.1);
          color: var(--teal);
          border: 1px solid rgba(0, 201, 167, 0.2);
        }
        .person-card-bio {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .person-card-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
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
        .mini-tag.more {
          color: var(--text-tertiary);
        }
        .person-card-actions {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .connect-btn {
          padding: 6px 14px;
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
        .view-profile-btn {
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .view-profile-btn:hover {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}
