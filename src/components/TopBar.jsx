'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function TopBar() {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifCount] = useState(3);

  const notifications = [
    { id: 1, text: 'Priya Sharma accepted your connect request', time: '2m ago', emoji: '🤝' },
    { id: 2, text: 'Your post got 12 new likes', time: '1h ago', emoji: '❤️' },
    { id: 3, text: 'Kabir Tiwari wants to collaborate on VoiceNotes', time: '3h ago', emoji: '🚀' },
  ];

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <h2 className="topbar-brand">⚡ Project Buddy</h2>
        </div>
        <div className="topbar-right">
          {/* Notification Bell */}
          <div className="notif-wrapper">
            <button
              className="topbar-icon-btn"
              onClick={() => setNotifOpen(!notifOpen)}
              aria-label="Notifications"
            >
              🔔
              {notifCount > 0 && <span className="notif-badge">{notifCount}</span>}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  className="notif-dropdown"
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="notif-header">
                    <span className="notif-title">Notifications</span>
                    <span className="notif-clear">Mark all read</span>
                  </div>
                  {notifications.map((n) => (
                    <div key={n.id} className="notif-item">
                      <span className="notif-emoji">{n.emoji}</span>
                      <div className="notif-content">
                        <p className="notif-text">{n.text}</p>
                        <span className="notif-time">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Login / Signup */}
          {/* Login / Signup */}
          <a href="/onboarding" onClick={() => localStorage.removeItem('pb_onboarded')} className="topbar-login-btn">
            Log in
          </a>
          <a href="/onboarding" onClick={() => localStorage.removeItem('pb_onboarded')} className="topbar-signup-btn">
            Sign up
          </a>
        </div>
      </div>

      <style jsx>{`
        .topbar {
          position: fixed;
          top: 0;
          left: var(--sidebar-width);
          right: 0;
          height: 52px;
          background: rgba(8, 11, 18, 0.85);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          z-index: 90;
        }
        .topbar-left {
          display: flex;
          align-items: center;
        }
        .topbar-brand {
          font-family: var(--font-heading);
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .topbar-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .notif-wrapper {
          position: relative;
        }
        .topbar-icon-btn {
          position: relative;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          padding: 7px 10px;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          line-height: 1;
        }
        .topbar-icon-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.1);
        }
        .notif-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #EF4444;
          color: white;
          font-size: 10px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-body);
          border: 2px solid var(--bg-primary);
        }
        .notif-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 320px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 14px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
          overflow: hidden;
          z-index: 200;
        }
        .notif-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 16px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .notif-title {
          font-weight: 600;
          font-size: 15px;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .notif-clear {
          font-size: 13px;
          color: var(--accent);
          cursor: pointer;
          font-weight: 500;
        }
        .notif-clear:hover {
          text-decoration: underline;
        }
        .notif-item {
          display: flex;
          gap: 10px;
          padding: 12px 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          transition: background 0.15s ease;
        }
        .notif-item:last-child {
          border-bottom: none;
        }
        .notif-item:hover {
          background: rgba(255, 255, 255, 0.03);
        }
        .notif-emoji {
          font-size: 18px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .notif-content {
          flex: 1;
        }
        .notif-text {
          font-size: 14px;
          color: var(--text-primary);
          line-height: 1.6;
          margin-bottom: 2px;
        }
        .notif-time {
          font-size: 12px;
          color: var(--text-meta);
        }

        .topbar-login-btn {
          padding: 6px 16px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.15s ease;
        }
        .topbar-login-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }
        .topbar-signup-btn {
          padding: 7px 18px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 600;
          background: var(--accent);
          color: white;
          text-decoration: none;
          transition: all 0.15s ease;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
        }
        .topbar-signup-btn:hover {
          background: #7C83FF;
          box-shadow: 0 4px 16px rgba(99, 102, 241, 0.4);
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .topbar {
            left: 0;
            padding: 0 16px;
          }
          .topbar-brand {
            font-size: 13px;
          }
          .topbar-login-btn {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
