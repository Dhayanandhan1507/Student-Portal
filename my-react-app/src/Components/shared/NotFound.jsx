import React from 'react';
import { motion } from 'framer-motion';
import { FiCompass } from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import './NotFound.css';

export default function NotFound() {
  const { theme } = useTheme();
  return (
    <div className={`notfound-page ${theme}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="notfound-content"
      >
        <h1 className="notfound-code">404</h1>
        <p className="notfound-text">The page you're looking for doesn't exist.</p>
        <a href="/" className="notfound-link">
          <FiCompass size={18} />
          Go Home
        </a>
      </motion.div>
    </div>
  );
}
