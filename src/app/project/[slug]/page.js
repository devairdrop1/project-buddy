'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Avatar from '@/components/Avatar';
import Badge from '@/components/Badge';
import { projects, staticTimelines, staticTools, staticAssistantMessages } from '@/lib/data';

export default function ProjectDetailPage() {
  const params = useParams();
  const [tab, setTab] = useState('timeline');
  const [requested, setRequested] = useState(false);

  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return (
      <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-tertiary)' }}>
        <h2>Project not found</h2>
        <Link href="/discover" style={{ color: 'var(--accent)', textDecoration: 'none', marginTop: 12, display: 'inline-block' }}>← Back to Discover</Link>
      </div>
    );
  }

  const timeline = staticTimelines[project.slug] || staticTimelines.ecotrack;
  const tools = staticTools[project.slug] || staticTools.ecotrack;
  const messages = staticAssistantMessages;

  const categoryColors = {
    Coding: { bg: 'rgba(94,106,210,0.1)', color: '#5E6AD2', border: 'rgba(94,106,210,0.2)' },
    Design: { bg: 'rgba(0,201,167,0.1)', color: '#00C9A7', border: 'rgba(0,201,167,0.2)' },
    Research: { bg: 'rgba(249,115,22,0.1)', color: '#F97316', border: 'rgba(249,115,22,0.2)' },
    Backend: { bg: 'rgba(139,92,246,0.1)', color: '#8B5CF6', border: 'rgba(139,92,246,0.2)' },
    Writing: { bg: 'rgba(236,72,153,0.1)', color: '#EC4899', border: 'rgba(236,72,153,0.2)' },
    Testing: { bg: 'rgba(16,185,129,0.1)', color: '#10B981', border: 'rgba(16,185,129,0.2)' },
  };

  return (
    <div className="project-detail">
      <Link href="/discover" className="back-btn">← Back</Link>

      {/* Header */}
      <div className="project-header">
        <Avatar emoji={project.avatar} color={project.avatarColor} size={64} />
        <div className="project-header-info">
          <h1 className="project-title">{project.title}</h1>
          <p className="project-desc">{project.description}</p>
          <div className="project-header-meta">
            <Badge text={project.status} />
            <span className="project-match">{project.matchScore}% match</span>
            <span className="project-owner-link">by {project.owner.name} · {project.owner.college}</span>
          </div>
          <div className="project-tags">
            {project.tags.map((t) => <span key={t} className="tag-pill">{t}</span>)}
          </div>
        </div>
        <div className="project-actions">
          <button
            className={`btn-primary ${requested ? 'btn-requested' : ''}`}
            onClick={() => setRequested(!requested)}
            style={requested ? { background: 'rgba(0,201,167,0.15)', color: 'var(--teal)' } : {}}
          >
            {requested ? '✓ Requested' : 'Request to Join'}
          </button>
          <button className="btn-secondary">Share</button>
        </div>
      </div>

      {/* Team */}
      <div className="team-row card-static">
        <h4 className="team-title">Team ({project.members.length}/{project.maxMembers})</h4>
        <div className="team-members">
          {project.members.map((m, i) => (
            <div key={i} className="team-member">
              <Avatar emoji={m.avatar} color={m.avatarColor} size={32} />
              <div className="team-member-info">
                <span className="team-member-name">{m.name}</span>
                <span className="team-member-role">{m.role}</span>
              </div>
            </div>
          ))}
          {project.lookingFor.map((role, i) => (
            <div key={`open-${i}`} className="team-member open-spot">
              <div className="open-avatar">?</div>
              <div className="team-member-info">
                <span className="team-member-name open">{role}</span>
                <span className="team-member-role">Open spot</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="project-tabs">
        {['timeline', 'tools', 'assistant'].map((t) => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'timeline' ? 'Timeline' : t === 'tools' ? 'AI Tools' : 'Assistant'}
          </button>
        ))}
      </div>

      {/* Timeline */}
      {tab === 'timeline' && (
        <div className="timeline-section">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="timeline-week">W{item.week}</div>
              <div className="timeline-content card-static">
                <h4 className="timeline-title">{item.title}</h4>
                <p className="timeline-desc">{item.description}</p>
                <span className="timeline-deliverable">📦 {item.deliverable}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Tools */}
      {tab === 'tools' && (
        <div className="tools-grid">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              className="tool-card card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="tool-header">
                <h4 className="tool-name">{tool.name}</h4>
                <span
                  className="tool-category"
                  style={{
                    background: (categoryColors[tool.category] || categoryColors.Coding).bg,
                    color: (categoryColors[tool.category] || categoryColors.Coding).color,
                    border: `1px solid ${(categoryColors[tool.category] || categoryColors.Coding).border}`,
                  }}
                >
                  {tool.category}
                </span>
              </div>
              <p className="tool-usecase">{tool.useCase}</p>
              <div className="tool-footer">
                <span className={`tool-price ${tool.free ? 'free' : 'paid'}`}>
                  {tool.free ? 'Free' : 'Paid'}
                </span>
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="tool-link">Visit →</a>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Assistant */}
      {tab === 'assistant' && (
        <div className="assistant-section card-static">
          <div className="assistant-header">
            <span>🤖 Project Buddy AI</span>
            <span className="online-dot-row">
              <span className="glow-dot" /> Online
            </span>
          </div>
          <div className="assistant-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`assistant-msg ${msg.role}`}>
                <div className={`msg-bubble ${msg.role}`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
          <div className="assistant-input-area">
            <input type="text" placeholder="Type a message..." className="assistant-input" disabled />
            <button className="btn-primary assistant-send" disabled>Send</button>
          </div>
          <p className="assistant-note">This is a static preview. AI assistant is available on the homepage.</p>
        </div>
      )}

      <style jsx>{`
        .project-detail { max-width: 900px; margin: 0 auto; padding: 32px 24px 48px; }
        .back-btn { color: var(--text-secondary); text-decoration: none; font-size: 14px; font-weight: 500; display: inline-block; margin-bottom: 20px; transition: color 0.2s; }
        .back-btn:hover { color: var(--text-primary); }
        .project-header { display: flex; gap: 20px; margin-bottom: 24px; align-items: flex-start; }
        .project-header-info { flex: 1; }
        .project-title { font-family: var(--font-heading); font-size: 32px; font-weight: 800; color: var(--text-primary); margin-bottom: 6px; }
        .project-desc { font-size: 15px; color: var(--text-secondary); margin-bottom: 10px; line-height: 1.5; }
        .project-header-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap; }
        .project-match { font-size: 13px; font-weight: 700; color: var(--teal); }
        .project-owner-link { font-size: 13px; color: var(--text-tertiary); }
        .project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .project-actions { display: flex; flex-direction: column; gap: 8px; flex-shrink: 0; }
        .team-row { padding: 18px; margin-bottom: 24px; }
        .team-title { font-family: var(--font-heading); font-size: 14px; font-weight: 700; color: var(--text-primary); margin-bottom: 14px; }
        .team-members { display: flex; gap: 20px; flex-wrap: wrap; }
        .team-member { display: flex; align-items: center; gap: 10px; }
        .team-member-info { display: flex; flex-direction: column; }
        .team-member-name { font-size: 13px; font-weight: 600; color: var(--text-primary); }
        .team-member-name.open { color: var(--orange); }
        .team-member-role { font-size: 11px; color: var(--text-tertiary); }
        .open-avatar { width: 32px; height: 32px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 14px; background: rgba(249,115,22,0.1); color: var(--orange); border: 1px dashed rgba(249,115,22,0.3); }
        .project-tabs { display: flex; gap: 4px; margin-bottom: 24px; background: rgba(255,255,255,0.03); border-radius: 12px; padding: 4px; border: 1px solid var(--border-subtle); }
        .tab-btn { flex: 1; padding: 10px 20px; border-radius: 10px; border: none; background: transparent; color: var(--text-secondary); font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; font-family: var(--font-body); }
        .tab-btn.active { background: var(--accent); color: white; }
        .tab-btn:hover:not(.active) { color: var(--text-primary); }

        /* Timeline */
        .timeline-section { display: flex; flex-direction: column; gap: 2px; }
        .timeline-item { display: flex; gap: 16px; }
        .timeline-week { width: 40px; height: 40px; border-radius: 50%; background: var(--accent); color: white; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; margin-top: 16px; }
        .timeline-content { flex: 1; padding: 16px; margin-bottom: 8px; }
        .timeline-title { font-family: var(--font-heading); font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 6px; }
        .timeline-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 8px; }
        .timeline-deliverable { font-size: 12px; color: var(--teal); font-weight: 500; }

        /* Tools */
        .tools-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .tool-card { padding: 18px; }
        .tool-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .tool-name { font-family: var(--font-heading); font-size: 15px; font-weight: 700; color: var(--text-primary); }
        .tool-category { padding: 2px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
        .tool-usecase { font-size: 13px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 12px; }
        .tool-footer { display: flex; justify-content: space-between; align-items: center; }
        .tool-price { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 6px; }
        .tool-price.free { background: rgba(0,201,167,0.1); color: var(--teal); }
        .tool-price.paid { background: rgba(249,115,22,0.1); color: var(--orange); }
        .tool-link { font-size: 12px; color: var(--accent); text-decoration: none; font-weight: 600; }

        /* Assistant */
        .assistant-section { padding: 0; overflow: hidden; }
        .assistant-header { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; border-bottom: 1px solid var(--border-subtle); font-weight: 600; font-size: 14px; color: var(--text-primary); }
        .online-dot-row { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--teal); }
        .assistant-messages { padding: 18px; height: 360px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
        .assistant-msg { display: flex; }
        .assistant-msg.user { justify-content: flex-end; }
        .assistant-msg.assistant { justify-content: flex-start; }
        .msg-bubble { max-width: 80%; padding: 12px 16px; border-radius: 14px; font-size: 13px; line-height: 1.6; white-space: pre-line; }
        .msg-bubble.user { background: var(--accent); color: white; border-bottom-right-radius: 4px; }
        .msg-bubble.assistant { background: rgba(255,255,255,0.04); color: var(--text-primary); border: 1px solid var(--border-subtle); border-bottom-left-radius: 4px; }
        .assistant-input-area { display: flex; gap: 8px; padding: 14px 18px; border-top: 1px solid var(--border-subtle); }
        .assistant-input { flex: 1; }
        .assistant-send { padding: 8px 16px; }
        .assistant-note { padding: 8px 18px 14px; font-size: 11px; color: var(--text-tertiary); text-align: center; }

        @media (max-width: 768px) {
          .project-header { flex-direction: column; }
          .project-actions { flex-direction: row; }
          .tools-grid { grid-template-columns: 1fr; }
          .project-title { font-size: 24px; }
        }
      `}</style>
    </div>
  );
}
