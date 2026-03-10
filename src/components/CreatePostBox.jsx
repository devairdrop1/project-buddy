'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './Avatar';

export default function CreatePostBox({ onPost }) {
  const [expanded, setExpanded] = useState(false);
  const [content, setContent] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);
  const textareaRef = useRef(null);

  const handleExpand = () => {
    setExpanded(true);
    setTimeout(() => textareaRef.current?.focus(), 100);
  };

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const tag = tagInput.startsWith('#') ? tagInput.trim() : `#${tagInput.trim()}`;
      if (!tags.includes(tag)) {
        setTags([...tags, tag]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handlePost = () => {
    if (!content.trim()) return;
    onPost({
      id: Date.now(),
      author: {
        name: 'Aryan Mehta',
        college: 'IIT Delhi',
        year: '3rd Year',
        avatar: '🧑‍💻',
        avatarColor: '#5E6AD2',
        skills: ['React', 'Python', 'ML'],
        slug: 'aryan-mehta',
      },
      content: content.trim(),
      tags,
      likes: 0,
      comments: 0,
      reposts: 0,
      timestamp: 'Just now',
      isOpenToCollab: false,
      attachedProject: null,
    });
    setContent('');
    setTags([]);
    setExpanded(false);
  };

  return (
    <div className="create-post-box card-static">
      {!expanded ? (
        <div className="create-post-collapsed" onClick={handleExpand}>
          <Avatar emoji="🧑‍💻" color="#5E6AD2" size={36} />
          <span className="create-post-placeholder">What are you building?</span>
        </div>
      ) : (
        <motion.div
          className="create-post-expanded"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.2 }}
        >
          <div className="create-post-header">
            <Avatar emoji="🧑‍💻" color="#5E6AD2" size={36} />
            <span className="create-post-user">Aryan Mehta</span>
          </div>
          <textarea
            ref={textareaRef}
            className="create-post-textarea"
            placeholder="Share a project update, ask for collaborators, or drop a hot take..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
          />

          <AnimatePresence>
            {tags.length > 0 && (
              <motion.div
                className="create-post-tags"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {tags.map((tag) => (
                  <span key={tag} className="tag-pill" onClick={() => removeTag(tag)}>
                    {tag} ×
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="create-post-footer">
            <input
              type="text"
              className="tag-input"
              placeholder="Add tags (press Enter)"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
            />
            <div className="create-post-actions">
              <button className="btn-secondary" onClick={() => setExpanded(false)}>Cancel</button>
              <button className="btn-primary" onClick={handlePost} disabled={!content.trim()}>
                Post ✨
              </button>
            </div>
          </div>
        </motion.div>
      )}

      <style jsx>{`
        .create-post-box {
          padding: 16px 20px;
          margin-bottom: 12px;
        }
        .create-post-collapsed {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          padding: 4px 0;
        }
        .create-post-placeholder {
          color: var(--text-tertiary);
          font-size: 15px;
          flex: 1;
          padding: 10px 16px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          transition: all 0.2s ease;
        }
        .create-post-collapsed:hover .create-post-placeholder {
          border-color: rgba(94, 106, 210, 0.2);
          background: rgba(255, 255, 255, 0.04);
        }
        .create-post-expanded {
          overflow: hidden;
        }
        .create-post-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .create-post-user {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 15px;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .create-post-textarea {
          resize: none;
          min-height: 80px;
          margin-bottom: 12px;
        }
        .create-post-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 12px;
        }
        .create-post-footer {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        .tag-input {
          flex: 1;
          padding: 8px 12px;
          font-size: 13px;
        }
        .create-post-actions {
          display: flex;
          gap: 8px;
        }
      `}</style>
    </div>
  );
}
