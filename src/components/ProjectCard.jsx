'use client';

import Link from 'next/link';
import Avatar from './Avatar';
import Badge from './Badge';

export default function ProjectCard({ project, compact = false }) {
  return (
    <Link href={`/project/${project.slug}`} className="project-card-link" style={{ textDecoration: 'none' }}>
      <div className={`project-card card ${compact ? 'compact' : ''}`}>
        <div className="project-card-header">
          <Avatar emoji={project.avatar} color={project.avatarColor} size={compact ? 36 : 44} />
          <div className="project-card-info">
            <h3 className="project-card-title">{project.title}</h3>
            <div className="project-card-badges">
              <Badge text={project.status} />
              {project.matchScore && (
                <span className="match-score">{project.matchScore}% match</span>
              )}
            </div>
          </div>
        </div>

        <p className="project-card-desc">
          {compact ? project.description.slice(0, 80) + '...' : project.description}
        </p>

        <div className="project-card-tags">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="mini-tag">{tag}</span>
          ))}
        </div>

        {!compact && (
          <div className="project-card-footer">
            <div className="project-card-owner">
              <Avatar emoji={project.owner.avatar} color={project.owner.avatarColor} size={20} />
              <span>{project.owner.name}</span>
            </div>
            <div className="project-card-members">
              {project.lookingFor.length > 0 ? (
                <span className="looking-for">Looking for {project.lookingFor[0]}</span>
              ) : (
                <span className="team-full">Team full</span>
              )}
            </div>
          </div>
        )}

        <style jsx>{`
          .project-card {
            padding: 18px;
            cursor: pointer;
            height: 100%;
            display: flex;
            flex-direction: column;
          }
          .project-card.compact {
            padding: 14px;
          }
          .project-card-header {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            margin-bottom: 12px;
          }
          .project-card-info {
            flex: 1;
          }
          .project-card-title {
            font-family: var(--font-heading);
            font-size: 16px;
            font-weight: 700;
            color: var(--text-primary);
            margin-bottom: 4px;
            letter-spacing: -0.02em;
          }
          .project-card-badges {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .match-score {
            font-size: 11px;
            font-weight: 600;
            color: var(--teal);
          }
          .project-card-desc {
            font-size: 13px;
            line-height: 1.55;
            color: var(--text-secondary);
            margin-bottom: 12px;
            flex: 1;
          }
          .project-card-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-bottom: 14px;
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
          .project-card-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 12px;
            border-top: 1px solid var(--border-subtle);
          }
          .project-card-owner {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 12px;
            color: var(--text-secondary);
          }
          .looking-for {
            font-size: 11px;
            color: var(--orange);
            font-weight: 500;
          }
          .team-full {
            font-size: 11px;
            color: var(--text-tertiary);
          }
        `}</style>
      </div>
    </Link>
  );
}
