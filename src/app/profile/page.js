'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Avatar from '@/components/Avatar';
import PostCard from '@/components/PostCard';
import ProjectCard from '@/components/ProjectCard';
import { demoUser, posts, projects } from '@/lib/data';

export default function ProfilePage() {
  const [tab, setTab] = useState('posts');
  const user = demoUser;
  const userPosts = posts.filter((p) => p.author.slug === user.slug).slice(0, 3);
  const userProjects = projects.filter((p) => p.owner.slug === user.slug).slice(0, 2);

  return (
    <div className="profile-page">
      {/* Banner */}
      <div className="profile-banner" style={{ background: `linear-gradient(135deg, ${user.avatarColor}33, ${user.avatarColor}11)` }}>
        <div className="profile-avatar-wrap">
          <Avatar emoji={user.avatar} color={user.avatarColor} size={80} />
        </div>
      </div>

      {/* Info */}
      <div className="profile-info">
        <div className="profile-info-top">
          <div>
            <h1 className="profile-name">{user.name}</h1>
            <p className="profile-meta">{user.college} · {user.year} · {user.degree}</p>
            <p className="profile-bio">{user.bio}</p>
          </div>
          <button className="btn-primary">Edit Profile</button>
        </div>

        <div className="profile-skills">
          {user.skills.map((s) => <span key={s} className="tag-pill">{s}</span>)}
        </div>

        <div className="profile-stats">
          <div className="stat"><span className="stat-num">{user.followers}</span><span className="stat-label">Followers</span></div>
          <div className="stat"><span className="stat-num">{user.following}</span><span className="stat-label">Following</span></div>
          <div className="stat"><span className="stat-num">{user.projectsCount}</span><span className="stat-label">Projects</span></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        {['posts', 'projects', 'about'].map((t) => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="profile-content">
        {tab === 'posts' && (
          <div className="profile-posts">
            {userPosts.length > 0 ? (
              userPosts.map((post, i) => <PostCard key={post.id} post={post} index={i} />)
            ) : (
              <p className="empty-state">No posts yet.</p>
            )}
          </div>
        )}

        {tab === 'projects' && (
          <div className="profile-projects">
            {userProjects.length > 0 ? (
              userProjects.map((project) => <ProjectCard key={project.id} project={project} />)
            ) : (
              <p className="empty-state">No projects yet.</p>
            )}
          </div>
        )}

        {tab === 'about' && (
          <div className="profile-about card-static">
            <div className="about-section">
              <h4>Interests</h4>
              <div className="about-tags">
                {user.interests.map((i) => <span key={i} className="tag-pill">{i}</span>)}
              </div>
            </div>
            <div className="about-section">
              <h4>Open to</h4>
              <p className="about-text">EdTech, AI/ML, Sustainability projects</p>
            </div>
            <div className="about-section">
              <h4>Links</h4>
              <div className="about-links">
                <a href={user.github} target="_blank" rel="noopener noreferrer" className="about-link">🔗 GitHub</a>
                <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="about-link">🔗 LinkedIn</a>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .profile-page {
          max-width: 800px;
          margin: 0 auto;
          padding-bottom: 48px;
        }
        .profile-banner {
          height: 160px;
          border-radius: 0 0 20px 20px;
          display: flex;
          align-items: flex-end;
          justify-content: flex-start;
          padding: 0 32px;
          position: relative;
        }
        .profile-avatar-wrap {
          position: absolute;
          bottom: -40px;
          left: 32px;
          border: 4px solid var(--bg-primary);
          border-radius: 24px;
        }
        .profile-info {
          padding: 56px 32px 24px;
        }
        .profile-info-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }
        .profile-name {
          font-family: var(--font-heading);
          font-size: 28px;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 4px;
        }
        .profile-meta {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }
        .profile-bio {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .profile-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
        }
        .profile-stats {
          display: flex;
          gap: 32px;
          padding-top: 16px;
          border-top: 1px solid var(--border-subtle);
        }
        .stat {
          display: flex;
          flex-direction: column;
        }
        .stat-num {
          font-weight: 700;
          font-size: 20px;
          color: var(--text-primary);
          font-family: var(--font-heading);
        }
        .stat-label {
          font-size: 12px;
          color: var(--text-tertiary);
          margin-top: 2px;
        }
        .profile-tabs {
          display: flex;
          gap: 4px;
          margin: 0 32px 24px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          padding: 4px;
          border: 1px solid var(--border-subtle);
        }
        .tab-btn {
          flex: 1;
          padding: 10px 20px;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: var(--font-body);
        }
        .tab-btn.active {
          background: var(--accent);
          color: white;
        }
        .tab-btn:hover:not(.active) {
          color: var(--text-primary);
        }
        .profile-content {
          padding: 0 32px;
        }
        .profile-posts {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .profile-projects {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }
        .empty-state {
          text-align: center;
          color: var(--text-tertiary);
          padding: 40px;
        }
        .profile-about {
          padding: 24px;
        }
        .about-section {
          margin-bottom: 20px;
        }
        .about-section:last-child {
          margin-bottom: 0;
        }
        .about-section h4 {
          font-family: var(--font-heading);
          font-size: 14px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 10px;
        }
        .about-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .about-text {
          font-size: 14px;
          color: var(--text-secondary);
        }
        .about-links {
          display: flex;
          gap: 16px;
        }
        .about-link {
          font-size: 14px;
          color: var(--accent);
          text-decoration: none;
          transition: opacity 0.2s;
        }
        .about-link:hover {
          opacity: 0.8;
        }

        @media (max-width: 640px) {
          .profile-info, .profile-content, .profile-tabs {
            padding-left: 16px;
            padding-right: 16px;
            margin-left: 0;
            margin-right: 0;
          }
          .profile-banner {
            height: 120px;
            padding: 0 16px;
          }
          .profile-avatar-wrap {
            left: 16px;
          }
          .profile-name { font-size: 22px; }
          .profile-projects { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
