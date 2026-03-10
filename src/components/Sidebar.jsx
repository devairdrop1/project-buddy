'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', icon: '🏠', label: 'Home', id: 'home' },
  { href: '/discover', icon: '🧭', label: 'Discover', id: 'discover' },
  { href: '/discover?tab=people', icon: '👥', label: 'People', id: 'people' },
  { href: '/create', icon: '➕', label: 'Create', id: 'create' },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // Hide sidebar on onboarding page
  if (pathname === '/onboarding') return null;

  return (
    <>
      <nav className="sidebar-desktop">
        <div className="sidebar-top">
          <Link href="/" className="sidebar-logo">
            <span className="logo-emoji">⚡</span>
            <span className="logo-text">Project Buddy</span>
          </Link>

          <div className="sidebar-nav">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`sidebar-item ${isActive(item.href) ? 'active' : ''}`}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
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
          <Link href="/profile" className="sidebar-user-section">
            <div className="sidebar-user-avatar" style={{ background: '#6366F1' }}>
              🧑‍💻
            </div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">Meera</span>
              <span className="sidebar-user-role">Student</span>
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
          width: var(--sidebar-width);
          background: rgba(11, 15, 23, 0.95);
          backdrop-filter: blur(20px);
          border-right: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px 16px;
          z-index: 100;
        }
        .sidebar-top {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          padding: 0 12px;
        }
        .logo-emoji {
          font-size: 24px;
        }
        .logo-text {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 16px;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .sidebar-item {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          height: 40px;
          padding: 0 12px;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.15s ease;
          color: var(--text-secondary);
        }
        .sidebar-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
        }
        .sidebar-item.active {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
          font-weight: 500;
        }
        .sidebar-icon {
          font-size: 18px;
          filter: grayscale(0.5);
          transition: filter 0.15s ease;
        }
        .sidebar-item.active .sidebar-icon,
        .sidebar-item:hover .sidebar-icon {
          filter: grayscale(0);
        }
        .sidebar-label {
          font-size: 15px;
        }
        .sidebar-active-indicator {
          position: absolute;
          left: 0;
          top: 8px;
          width: 3px;
          height: 24px;
          background: var(--accent);
          border-radius: 0 3px 3px 0;
        }
        .sidebar-bottom {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--border-subtle);
          padding-top: 16px;
        }
        .sidebar-user-section {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          padding: 8px 12px;
          border-radius: 8px;
          transition: background 0.15s ease;
        }
        .sidebar-user-section:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .sidebar-user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }
        .sidebar-user-info {
          display: flex;
          flex-direction: column;
        }
        .sidebar-user-name {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .sidebar-user-role {
          font-size: 13px;
          color: var(--text-meta);
        }

        /* Mobile */
        .sidebar-mobile {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 64px;
          background: rgba(11, 15, 23, 0.97);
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
          transition: all 0.15s ease;
          color: var(--text-secondary);
        }
        .mobile-nav-item.active {
          color: var(--text-primary);
        }
        .mobile-nav-icon {
          font-size: 20px;
          filter: grayscale(0.5);
        }
        .mobile-nav-item.active .mobile-nav-icon {
          filter: grayscale(0);
        }
        .mobile-nav-label {
          font-size: 10px;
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
