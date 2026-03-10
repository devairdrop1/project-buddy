'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import PostCard from '@/components/PostCard';
import ProjectCard from '@/components/ProjectCard';
import PersonCard from '@/components/PersonCard';
import { posts, projects, users } from '@/lib/data';

const statusFilters = ['All', 'Building', 'Ideation', 'Launched', 'Open to Join'];
const skillOptions = ['All Skills', 'React', 'Python', 'ML', 'Node.js', 'Flutter', 'Design', 'Next.js'];
const collegeOptions = ['All Colleges', 'IIT Bombay', 'IIT Delhi', 'VIT Vellore', 'NLU Delhi', 'BITS Pilani', 'Manipal', 'Ashoka', 'NIT Trichy'];

export default function DiscoverPage() {
  const [tab, setTab] = useState('posts');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All Skills');
  const [collegeFilter, setCollegeFilter] = useState('All Colleges');
  const [collabFilter, setCollabFilter] = useState(false);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) =>
      p.content.toLowerCase().includes(search.toLowerCase()) ||
      p.author.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusFilter === 'Open to Join') return p.lookingFor.length > 0;
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      return true;
    });
  }, [search, statusFilter]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (search && !u.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (skillFilter !== 'All Skills' && !u.skills.includes(skillFilter)) return false;
      if (collegeFilter !== 'All Colleges' && u.college !== collegeFilter) return false;
      if (collabFilter && !u.isOpenToCollab) return false;
      return true;
    });
  }, [search, skillFilter, collegeFilter, collabFilter]);

  return (
    <div className="discover-page">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="discover-heading">Discover</h1>
        <input
          type="text"
          className="discover-search"
          placeholder="Search posts, projects, or people..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </motion.div>

      {/* Tabs */}
      <div className="discover-tabs">
        {['posts', 'projects', 'people'].map((t) => (
          <button
            key={t}
            className={`tab-btn ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Posts Tab */}
      {tab === 'posts' && (
        <div className="posts-masonry">
          {filteredPosts.map((post, i) => (
            <div key={post.id} className="masonry-item">
              <PostCard post={{ ...post, content: post.content.slice(0, 120) + '...' }} index={i} />
            </div>
          ))}
        </div>
      )}

      {/* Projects Tab */}
      {tab === 'projects' && (
        <>
          <div className="filter-pills">
            {statusFilters.map((f) => (
              <button
                key={f}
                className={`filter-pill ${statusFilter === f ? 'active' : ''}`}
                onClick={() => setStatusFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </>
      )}

      {/* People Tab */}
      {tab === 'people' && (
        <>
          <div className="people-filters">
            <select value={skillFilter} onChange={(e) => setSkillFilter(e.target.value)} className="filter-select">
              {skillOptions.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={collegeFilter} onChange={(e) => setCollegeFilter(e.target.value)} className="filter-select">
              {collegeOptions.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <button
              className={`collab-toggle ${collabFilter ? 'active' : ''}`}
              onClick={() => setCollabFilter(!collabFilter)}
            >
              🤝 Open to Collab
            </button>
          </div>
          <div className="people-grid">
            {filteredUsers.map((user) => (
              <PersonCard key={user.id} user={user} />
            ))}
          </div>
        </>
      )}

      <style jsx>{`
        .discover-page {
          max-width: 1100px;
          margin: 0 auto;
          padding: 32px 24px;
        }
        .discover-heading {
          font-family: var(--font-heading);
          font-size: 36px;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 20px;
        }
        .discover-search {
          width: 100%;
          padding: 14px 20px;
          font-size: 15px;
          margin-bottom: 24px;
          border-radius: 12px;
        }
        .discover-tabs {
          display: flex;
          gap: 4px;
          margin-bottom: 24px;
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
          box-shadow: 0 2px 12px var(--accent-glow);
        }
        .tab-btn:hover:not(.active) {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        /* Posts masonry */
        .posts-masonry {
          columns: 2;
          column-gap: 12px;
        }
        .masonry-item {
          break-inside: avoid;
          margin-bottom: 12px;
        }

        /* Projects grid */
        .filter-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        .filter-pill {
          padding: 7px 16px;
          border-radius: 20px;
          border: 1px solid var(--border-subtle);
          background: transparent;
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: var(--font-body);
        }
        .filter-pill.active {
          background: var(--accent);
          color: white;
          border-color: var(--accent);
        }
        .filter-pill:hover:not(.active) {
          border-color: rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        /* People */
        .people-filters {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }
        .filter-select {
          padding: 8px 14px;
          border-radius: 10px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          font-size: 13px;
          font-family: var(--font-body);
          cursor: pointer;
          outline: none;
        }
        .filter-select:focus {
          border-color: var(--accent);
        }
        .collab-toggle {
          padding: 8px 16px;
          border-radius: 10px;
          border: 1px solid var(--border-subtle);
          background: transparent;
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: var(--font-body);
        }
        .collab-toggle.active {
          background: rgba(249, 115, 22, 0.1);
          border-color: rgba(249, 115, 22, 0.2);
          color: var(--orange);
        }
        .people-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        @media (max-width: 1024px) {
          .projects-grid, .people-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .projects-grid, .people-grid { grid-template-columns: 1fr; }
          .posts-masonry { columns: 1; }
          .discover-heading { font-size: 28px; }
        }
      `}</style>
    </div>
  );
}
