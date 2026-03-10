'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import PostCard from '@/components/PostCard';
import CreatePostBox from '@/components/CreatePostBox';
import Avatar from '@/components/Avatar';
import PersonCard from '@/components/PersonCard';
import { posts as initialPosts, projects, users, demoUser, trendingTags } from '@/lib/data';

// Fallback match reasons for when API is unavailable
const fallbackReasons = [
  "Your ML skills directly match what this project needs, and you share a passion for building impactful tech.",
  "Your React expertise and interest in sustainability make you an ideal fit for this team.",
  "Your Python background aligns perfectly with the backend needs, and your EdTech interest is a bonus.",
  "Your full-stack skills and experience with Firebase are exactly what they're looking for.",
  "Your Node.js experience and AI/ML interest could supercharge this project's development.",
  "Strong overlap in tech stack and shared interest in social impact projects.",
];

function generateFallbackMatches() {
  // Shuffle projects and pick 3 random ones
  const shuffled = [...projects].sort(() => Math.random() - 0.5);
  const picked = shuffled.slice(0, 3);
  return picked.map((p, i) => ({
    projectId: p.id,
    projectTitle: p.title,
    matchPercent: Math.floor(Math.random() * 15) + 82, // 82-96%
    reason: fallbackReasons[Math.floor(Math.random() * fallbackReasons.length)],
  })).sort((a, b) => b.matchPercent - a.matchPercent);
}

function generateFallbackDigest() {
  const collabCount = initialPosts.filter(p => p.isOpenToCollab).length;
  const launchedPosts = initialPosts.filter(p => p.attachedProject?.status === 'Launched');
  return [
    { emoji: '🚀', text: `${launchedPosts.length > 0 ? launchedPosts[0].author.name : 'Meera'} just launched a project and it's already getting traction — check it out!` },
    { emoji: '🤝', text: `${collabCount} people in your network are open to collaborating this week — great time to connect.` },
    { emoji: '🔥', text: 'ML, React, and Python are the most in-demand skills across active projects right now.' },
  ];
}

export default function HomePage() {
  const [feedPosts, setFeedPosts] = useState(initialPosts);
  const [digestBullets, setDigestBullets] = useState(null);
  const [digestLoading, setDigestLoading] = useState(false);
  const [matches, setMatches] = useState(null);
  const [matchesLoading, setMatchesLoading] = useState(false);

  const handleNewPost = (newPost) => {
    setFeedPosts([newPost, ...feedPosts]);
  };

  const handleGenerateDigest = async () => {
    setDigestLoading(true);
    try {
      const res = await fetch('/api/feed-digest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ posts: feedPosts }),
      });
      const data = await res.json();
      if (data.bullets) {
        setDigestBullets(data.bullets);
      } else {
        // Fallback
        setDigestBullets(generateFallbackDigest());
      }
    } catch (err) {
      console.error('Digest error, using fallback:', err);
      setDigestBullets(generateFallbackDigest());
    }
    setDigestLoading(false);
  };

  const handleFindMatches = async () => {
    setMatchesLoading(true);
    try {
      const res = await fetch('/api/find-matches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile: {
            name: demoUser.name,
            college: demoUser.college,
            year: demoUser.year,
            skills: demoUser.skills,
            interests: demoUser.interests,
          },
          projects: projects.map((p) => ({
            id: p.id,
            title: p.title,
            description: p.description,
            tags: p.tags,
            status: p.status,
            lookingFor: p.lookingFor,
            slug: p.slug,
            avatar: p.avatar,
            avatarColor: p.avatarColor,
          })),
        }),
      });
      const data = await res.json();
      if (data.matches) {
        setMatches(data.matches);
      } else {
        // Fallback
        setMatches(generateFallbackMatches());
      }
    } catch (err) {
      console.error('Matches error, using fallback:', err);
      setMatches(generateFallbackMatches());
    }
    setMatchesLoading(false);
  };

  const handleRefreshMatches = () => {
    setMatches(null);
  };

  const suggestedPeople = users.filter((u) => u.slug !== demoUser.slug).slice(0, 3);

  return (
    <div className="home-layout">
      {/* Feed Column */}
      <div className="feed-column">
        {/* AI Digest */}
        <div className="digest-section card-static">
          <div className="digest-header">
            <div className="digest-header-content">
              <Image
                src="/images/network-pattern.png"
                alt=""
                width={40}
                height={40}
                className="digest-icon-img"
                style={{ borderRadius: 10, opacity: 0.9 }}
              />
              <div>
                <h3 className="digest-title">✨ Today&apos;s AI Digest</h3>
                <p className="digest-subtitle">What&apos;s happening in your network</p>
              </div>
            </div>
            {!digestBullets && !digestLoading && (
              <button className="btn-primary digest-btn" onClick={handleGenerateDigest}>
                Generate Digest
              </button>
            )}
          </div>

          <AnimatePresence>
            {digestLoading && (
              <motion.div
                className="digest-loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="skeleton" style={{ height: 20, width: '90%', marginBottom: 10 }} />
                <div className="skeleton" style={{ height: 20, width: '85%', marginBottom: 10 }} />
                <div className="skeleton" style={{ height: 20, width: '80%' }} />
              </motion.div>
            )}

            {digestBullets && (
              <motion.div className="digest-bullets">
                {digestBullets.map((bullet, i) => (
                  <motion.div
                    key={i}
                    className="digest-bullet"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.3, duration: 0.4 }}
                  >
                    <span className="digest-emoji">{bullet.emoji}</span>
                    <span className="digest-text">{bullet.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Create Post */}
        <CreatePostBox onPost={handleNewPost} />

        {/* Posts Feed */}
        {feedPosts.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>

      {/* Right Panel */}
      <div className="right-panel">
        {/* Demo user profile card */}
        <div className="card-static profile-mini">
          <div className="profile-mini-banner">
            <Image
              src="/images/hero-banner.png"
              alt=""
              fill
              style={{ objectFit: 'cover', borderRadius: '12px 12px 0 0', opacity: 0.4 }}
            />
          </div>
          <div className="profile-mini-body">
            <div className="profile-mini-header">
              <Avatar emoji={demoUser.avatar} color={demoUser.avatarColor} size={48} />
              <div>
                <h3 className="profile-mini-name">{demoUser.name}</h3>
                <p className="profile-mini-meta">
                  {demoUser.year} · {demoUser.college}
                </p>
              </div>
            </div>
            <div className="profile-mini-skills">
              {demoUser.skills.map((s) => (
                <span key={s} className="tag-pill">{s}</span>
              ))}
            </div>
            <div className="profile-mini-stats">
              <div className="stat"><span className="stat-num">{demoUser.followers}</span><span className="stat-label">Followers</span></div>
              <div className="stat"><span className="stat-num">{demoUser.following}</span><span className="stat-label">Following</span></div>
              <div className="stat"><span className="stat-num">{demoUser.projectsCount}</span><span className="stat-label">Projects</span></div>
            </div>
            <Link href="/profile" className="btn-secondary edit-profile-btn">Edit Profile</Link>
          </div>
        </div>

        {/* AI Match Panel */}
        <div className="card-static ai-match-panel">
          <div className="ai-match-header">
            <h3 className="ai-match-title">🤖 AI Match for You</h3>
            {matches && (
              <button className="refresh-btn" onClick={handleRefreshMatches} title="Find new matches">
                🔄
              </button>
            )}
          </div>

          {!matches && !matchesLoading && (
            <div className="match-empty">
              <Image
                src="/images/collab-illustration.png"
                alt="Find collaborators"
                width={200}
                height={120}
                style={{ borderRadius: 10, opacity: 0.85, marginBottom: 14 }}
              />
              <button
                className="btn-primary find-matches-btn"
                onClick={handleFindMatches}
              >
                Find My Best Matches
              </button>
            </div>
          )}

          <AnimatePresence>
            {matchesLoading && (
              <motion.div
                className="matches-loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[1, 2, 3].map((i) => (
                  <div key={i} className="match-skeleton">
                    <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div className="skeleton" style={{ height: 14, width: '70%', marginBottom: 8 }} />
                      <div className="skeleton" style={{ height: 12, width: '100%' }} />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {matches && (
              <motion.div className="matches-list">
                {matches.map((match, i) => {
                  const project = projects.find((p) => p.id === match.projectId);
                  return (
                    <motion.div
                      key={match.projectId}
                      className="match-card"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.15, duration: 0.3 }}
                    >
                      <div className="match-card-top">
                        <Avatar
                          emoji={project?.avatar || '📦'}
                          color={project?.avatarColor || '#5E6AD2'}
                          size={36}
                        />
                        <div className="match-card-info">
                          <span className="match-card-title">{match.projectTitle}</span>
                          <span className="match-percent">{match.matchPercent}% match</span>
                        </div>
                      </div>
                      <p className="match-reason">{match.reason}</p>
                      {project && (
                        <Link href={`/project/${project.slug}`} className="match-view-link">
                          View Project →
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Trending Tags */}
        <div className="card-static trending-panel">
          <h4 className="panel-title">🔥 Trending Tags</h4>
          <div className="trending-tags">
            {trendingTags.map((tag) => (
              <span key={tag} className="tag-pill">{tag}</span>
            ))}
          </div>
        </div>

        {/* People you might know */}
        <div className="card-static people-panel">
          <h4 className="panel-title">👥 People You Might Know</h4>
          {suggestedPeople.map((user) => (
            <PersonCard key={user.id} user={user} compact />
          ))}
        </div>
      </div>

      <style jsx>{`
        .home-layout {
          display: flex;
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 32px;
        }
        .feed-column {
          flex: 0 0 60%;
          max-width: 60%;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .right-panel {
          flex: 0 0 calc(40% - 24px);
          max-width: calc(40% - 24px);
          position: sticky;
          top: 32px;
          align-self: flex-start;
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-height: calc(100vh - 64px);
          overflow-y: auto;
        }

        /* Digest */
        .digest-section {
          padding: 16px;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(0, 201, 167, 0.04));
          border-color: rgba(99, 102, 241, 0.15);
        }
        .digest-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }
        .digest-header-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .digest-title {
          font-family: var(--font-heading);
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 2px;
          letter-spacing: -0.01em;
        }
        .digest-subtitle {
          font-size: 13px;
          color: var(--text-tertiary);
          line-height: 1.5;
        }
        .digest-btn {
          white-space: nowrap;
          font-size: 13px;
          padding: 7px 16px;
        }
        .digest-loading {
          margin-top: 16px;
        }
        .digest-bullets {
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .digest-bullet {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 10px;
          border: 1px solid var(--border-subtle);
        }
        .digest-emoji {
          font-size: 18px;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .digest-text {
          font-size: 14px;
          color: var(--text-primary);
          line-height: 1.6;
        }

        /* Profile Mini */
        .profile-mini {
          padding: 0;
          overflow: hidden;
        }
        .profile-mini-banner {
          position: relative;
          height: 70px;
          width: 100%;
        }
        .profile-mini-body {
          padding: 16px;
        }
        .profile-mini-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
          margin-top: -32px;
          position: relative;
          z-index: 2;
        }
        .profile-mini-name {
          font-family: var(--font-heading);
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .profile-mini-meta {
          font-size: 13px;
          color: var(--text-meta);
          margin-top: 2px;
          font-weight: 500;
        }
        .profile-mini-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 14px;
        }
        .profile-mini-stats {
          display: flex;
          gap: 20px;
          margin-bottom: 14px;
          padding-top: 14px;
          border-top: 1px solid var(--border-subtle);
        }
        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .stat-num {
          font-weight: 700;
          font-size: 16px;
          color: var(--text-primary);
          font-family: var(--font-heading);
        }
        .stat-label {
          font-size: 11px;
          color: var(--text-tertiary);
          margin-top: 2px;
        }
        .edit-profile-btn {
          display: block;
          text-align: center;
          text-decoration: none;
          width: 100%;
        }

        /* AI Matches */
        .ai-match-panel {
          padding: 16px;
        }
        .ai-match-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }
        .ai-match-title {
          font-family: var(--font-heading);
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0;
          letter-spacing: -0.01em;
        }
        .refresh-btn {
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
          padding: 4px 8px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.2s ease;
        }
        .refresh-btn:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.1);
        }
        .match-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .find-matches-btn {
          width: 100%;
          padding: 10px;
          font-size: 14px;
        }
        .matches-loading {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .match-skeleton {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }
        .matches-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .match-card {
          padding: 12px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          transition: all 0.2s ease;
        }
        .match-card:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(94, 106, 210, 0.15);
        }
        .match-card-top {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
        }
        .match-card-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .match-card-title {
          font-weight: 600;
          font-size: 15px;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .match-percent {
          font-size: 13px;
          font-weight: 600;
          color: var(--teal);
        }
        .match-reason {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 8px;
        }
        .match-view-link {
          font-size: 13px;
          color: var(--accent);
          font-weight: 600;
          text-decoration: none;
        }
        .match-view-link:hover {
          text-decoration: underline;
        }

        /* Trending & People */
        .trending-panel, .people-panel {
          padding: 16px;
        }
        .panel-title {
          font-family: var(--font-heading);
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 12px;
          letter-spacing: -0.01em;
        }
        .trending-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        /* Responsive */
        @media (max-width: 1280px) {
          .right-panel { display: none; }
          .feed-column { flex: 1; max-width: 100%; }
        }
        @media (max-width: 768px) {
          .home-layout {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
}
