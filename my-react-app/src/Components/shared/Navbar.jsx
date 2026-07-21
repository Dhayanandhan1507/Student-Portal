import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiBell,
  FiUser,
  FiLogOut,
  FiHome,
  FiInfo,
  FiBookOpen,
  FiMail,
} from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import './Navbar.css';

const navItems = [
  { id: 'home', label: 'Home', icon: FiHome },
  { id: 'about', label: 'About', icon: FiInfo },
  { id: 'dashboard', label: 'Student Portal', icon: FiBookOpen },
  { id: 'profile', label: 'Profile', icon: FiUser },
  { id: 'contact', label: 'Contact', icon: FiMail },
];

export default function Navbar({ loggedIn, user, onNavigate, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const { theme, toggleTheme } = useTheme();
  const profileRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    onNavigate && onNavigate('logout');
    setProfileOpen(false);
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''} ${theme}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="navbar-container">
        <motion.div
          className="navbar-logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="logo-icon">🎓</span>
          <span className="logo-text">EduPortal</span>
        </motion.div>

        {loggedIn && (
          <>
            <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <motion.button
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => {
                      onNavigate && onNavigate(item.id);
                      setMobileOpen(false);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </motion.button>
                </li>
              ))}
            </ul>

            <div className="navbar-actions">
              <motion.button
                className="theme-toggle"
                onClick={toggleTheme}
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
              </motion.button>

              <div className="notification-wrapper" ref={profileRef}>
                <motion.button
                  className="icon-btn notification-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setNotifications(0)}
                  aria-label="Notifications"
                >
                  <FiBell size={20} />
                  {notifications > 0 && (
                    <span className="notification-badge">{notifications}</span>
                  )}
                </motion.button>

                <motion.button
                  className="icon-btn profile-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-label="Profile menu"
                >
                  <FiUser size={20} />
                </motion.button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      className="profile-dropdown"
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="profile-header">
                        <div className="profile-avatar">
                          <FiUser size={24} />
                        </div>
                        <div>
                          <p className="profile-name">{user?.name || 'Student User'}</p>
                          <p className="profile-email">{user?.email || 'student@eduportal.com'}</p>
                        </div>
                      </div>
                      <div className="profile-divider" />
                      <motion.button
                        className="profile-item"
                        whileHover={{ x: 5 }}
                        onClick={() => {
                          onNavigate && onNavigate('profile');
                          setProfileOpen(false);
                        }}
                      >
                        <FiUser size={16} />
                        View Profile
                      </motion.button>
                      <motion.button
                        className="profile-item"
                        whileHover={{ x: 5 }}
                        onClick={handleLogout}
                      >
                        <FiLogOut size={16} />
                        Logout
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mobile-menu-btn">
                <motion.button
                  className="icon-btn"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Menu"
                >
                  {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </motion.button>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.nav>
  );
}
