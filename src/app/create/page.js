'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { staticTimelines } from '@/lib/data';

export default function CreatePage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [teamSize, setTeamSize] = useState(3);
  const [status, setStatus] = useState('Ideation');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSkillKey = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (s) => setSkills(skills.filter((sk) => sk !== s));

  const handleSubmit = () => {
    if (!name.trim() || !description.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2000);
  };

  const fakeTimeline = staticTimelines.ecotrack;

  return (
    <div className="create-page">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="create-form-wrapper"
      >
        <h1 className="create-heading">Create a Project ✨</h1>
        <p className="create-subtitle">Start something awesome and find your dream team.</p>

        <div className="form-group">
          <label>Project Name</label>
          <input
            type="text"
            placeholder="e.g., EcoTrack, MindSpace"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="What are you building and why?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="form-group">
          <label>Skills Needed</label>
          <input
            type="text"
            placeholder="Type a skill and press Enter"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKey}
          />
          {skills.length > 0 && (
            <div className="skill-tags">
              {skills.map((s) => (
                <span key={s} className="tag-pill" onClick={() => removeSkill(s)}>
                  {s} ×
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Team Size: {teamSize}</label>
          <input
            type="range"
            min="1"
            max="8"
            value={teamSize}
            onChange={(e) => setTeamSize(Number(e.target.value))}
            className="range-slider"
          />
          <div className="range-labels">
            <span>1</span>
            <span>8</span>
          </div>
        </div>

        <div className="form-group">
          <label>Status</label>
          <div className="status-toggles">
            {['Ideation', 'Building', 'Launched'].map((s) => (
              <button
                key={s}
                className={`status-btn ${status === s ? 'active' : ''}`}
                onClick={() => setStatus(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {!submitted && !loading && (
          <button className="create-cta" onClick={handleSubmit}>
            ✨ Create Project + Generate AI Timeline
          </button>
        )}

        {loading && (
          <motion.div
            className="loading-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="typing-dots">
              <span /><span /><span />
            </div>
            <p>🤖 AI is building your timeline...</p>
          </motion.div>
        )}

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="success-banner">
              ✅ Project created!
            </div>

            <div className="timeline-preview">
              <h3>Generated Timeline</h3>
              {fakeTimeline.map((item, i) => (
                <motion.div
                  key={i}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div className="timeline-week">W{item.week}</div>
                  <div className="timeline-content card-static">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                    <span className="timeline-deliverable">📦 {item.deliverable}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      <style jsx>{`
        .create-page { display: flex; justify-content: center; padding: 40px 24px 60px; }
        .create-form-wrapper { max-width: 600px; width: 100%; }
        .create-heading { font-family: var(--font-heading); font-size: 32px; font-weight: 800; color: var(--text-primary); margin-bottom: 8px; }
        .create-subtitle { font-size: 15px; color: var(--text-secondary); margin-bottom: 32px; }
        .form-group { margin-bottom: 24px; }
        .form-group label { display: block; font-size: 13px; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em; }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
        .range-slider { width: 100%; height: 4px; -webkit-appearance: none; appearance: none; background: var(--border-subtle); border-radius: 4px; outline: none; border: none; cursor: pointer; margin: 8px 0; }
        .range-slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 20px; height: 20px; border-radius: 50%; background: var(--accent); cursor: pointer; box-shadow: 0 0 12px var(--accent-glow); }
        .range-labels { display: flex; justify-content: space-between; font-size: 11px; color: var(--text-tertiary); }
        .status-toggles { display: flex; gap: 8px; }
        .status-btn { padding: 8px 20px; border-radius: 10px; border: 1px solid var(--border-subtle); background: transparent; color: var(--text-secondary); font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; font-family: var(--font-body); }
        .status-btn.active { background: var(--accent); color: white; border-color: var(--accent); }
        .status-btn:hover:not(.active) { border-color: rgba(255,255,255,0.1); color: var(--text-primary); }
        .create-cta { width: 100%; padding: 14px; border-radius: 12px; border: none; background: linear-gradient(135deg, var(--accent), var(--purple)); color: white; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s ease; font-family: var(--font-heading); letter-spacing: -0.02em; margin-top: 8px; }
        .create-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(94,106,210,0.3); }
        .loading-state { text-align: center; padding: 32px; color: var(--text-secondary); display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .success-banner { padding: 14px; border-radius: 12px; background: rgba(0,201,167,0.1); color: var(--teal); font-weight: 700; text-align: center; font-size: 16px; margin-bottom: 24px; border: 1px solid rgba(0,201,167,0.2); }
        .timeline-preview h3 { font-family: var(--font-heading); font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 16px; }
        .timeline-item { display: flex; gap: 16px; }
        .timeline-week { width: 36px; height: 36px; border-radius: 50%; background: var(--accent); color: white; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; margin-top: 14px; }
        .timeline-content { flex: 1; padding: 14px; margin-bottom: 6px; }
        .timeline-content h4 { font-family: var(--font-heading); font-size: 14px; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
        .timeline-content p { font-size: 12px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 6px; }
        .timeline-deliverable { font-size: 11px; color: var(--teal); font-weight: 500; }
      `}</style>
    </div>
  );
}
