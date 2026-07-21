import React from 'react';
import { motion } from 'framer-motion';
import './Loader.css';

export default function Loader({ size = 40, text = 'Loading...' }) {
  return (
    <div className="loader-wrapper">
      <motion.div
        className="loader-spinner"
        style={{ width: size, height: size }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
}
