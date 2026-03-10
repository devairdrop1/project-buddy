'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const navItems = [
  { href: '/', icon: '🏠', label: 'Home', id: 'home' },
  { href: '/discover', icon: '🧭', label: 'Discover', id: 'discover' },
  { href: '/discover?tab=people', icon: '👥', label: 'People', id: 'people' },
  { href: '/create', icon: '➕', label: 'Create', id: 'create' },
  { href: '/profile', icon: '👤', label: 'Profile', id: 'profile' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState(null);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // Hide sidebar on onboarding page
  if (pathname === '/onboarding') return null;

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="sidebar-desktop">
        <div className="sidebar-top">
          <Link href="/" className="sidebar-logo">
            <span className="logo-emoji">⚡</span>
          </Link>

          <div className="sidebar-nav">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`sidebar-item ${isActive(item.href) ? 'active' : ''}`}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <AnimatePresence>
                  {hoveredItem === item.id && (
                    <motion.span
                      className="sidebar-tooltip"
                      initial={{ opacity: 0, x: -8, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive(item.href) && (
                  <motion.div
                    className="sidebar-active-indicator"
                    layoutId="sidebar-active"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>
        </div>

        <div className="sidebar-bottom">
          <Link href="/profile" className="sidebar-avatar-link">
            <div
              className="sidebar-user-avatar"
              style={{ background: '#5E6AD2' }}
            >
              🧑‍💻
            </div>
          </Link>
        </div>
      </nav>

      {/* Mobile bottom bar */}
      <nav className="sidebar-mobile">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`mobile-nav-item ${isActive(item.href) ? 'active' : ''}`}
          >
            <span className="mobile-nav-icon">{item.icon}</span>
            <span className="mobile-nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <style jsx>{`
        .sidebar-desktop {
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          width: 64px;
          background: rgba(8, 11, 18, 0.95);
          backdrop-filter: blur(20px);
          border-right: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          padding: 16px 0;
          z-index: 100;
        }
        .sidebar-top {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          margin-bottom: 12px;
          text-decoration: none;
        }
        .logo-emoji {
          font-size: 24px;
          filter: saturate(1.2);
        }
        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: center;
        }
        .sidebar-item {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          text-decoration: none;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .sidebar-item:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .sidebar-item.active {
          background: var(--accent-glow);
        }
        .sidebar-icon {
          font-size: 20px;
          position: relative;
          z-index: 2;
          filter: grayscale(0.3);
          transition: filter 0.2s ease;
        }
        .sidebar-item.active .sidebar-icon,
        .sidebar-item:hover .sidebar-icon {
          filter: grayscale(0);
        }
        .sidebar-active-indicator {
          position: absolute;
          left: -8px;
          width: 3px;
          height: 20px;
          background: var(--accent);
          border-radius: 0 3px 3px 0;
        }
        .sidebar-tooltip {
          position: absolute;
          left: 52px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;
          pointer-events: none;
          z-index: 200;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
        .sidebar-bottom {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        .sidebar-avatar-link {
          text-decoration: none;
        }
        .sidebar-user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .sidebar-user-avatar:hover {
          transform: scale(1.1);
          box-shadow: 0 0 16px var(--accent-glow);
        }

        /* Mobile */
        .sidebar-mobile {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 64px;
          background: rgba(8, 11, 18, 0.97);
          backdrop-filter: blur(20px);
          border-top: 1px solid var(--border-subtle);
          justify-content: space-around;
          align-items: center;
          z-index: 100;
          padding: 0 8px;
        }
        .mobile-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          text-decoration: none;
          padding: 6px 12px;
          border-radius: 12px;
          transition: all 0.2s ease;
        }
        .mobile-nav-item.active {
          background: var(--accent-glow);
        }
        .mobile-nav-icon {
          font-size: 20px;
        }
        .mobile-nav-label {
          font-size: 10px;
          color: var(--text-tertiary);
          font-weight: 500;
        }
        .mobile-nav-item.active .mobile-nav-label {
          color: var(--accent);
        }

        @media (max-width: 768px) {
          .sidebar-desktop { display: none; }
          .sidebar-mobile { display: flex; }
        }
      `}</style>
    </>
  );
}
