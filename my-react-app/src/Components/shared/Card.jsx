import React from 'react';
import { motion } from 'framer-motion';
import './Card.css';

export default function Card({
  children,
  title,
  subtitle,
  icon: Icon,
  iconColor = '#6366f1',
  hoverable = true,
  className = '',
  ...props
}) {
  return (
    <motion.div
      className={`card ${hoverable ? 'card-hoverable' : ''} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={hoverable ? { y: -6, transition: { duration: 0.2 } } : {}}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      {...props}
    >
      {(Icon || title) && (
        <div className="card-header">
          {Icon && (
            <motion.div
              className="card-icon"
              style={{ background: `${iconColor}15`, color: iconColor }}
              whileHover={{ rotate: 10, scale: 1.1 }}
            >
              <Icon size={24} />
            </motion.div>
          )}
          {(title || subtitle) && (
            <div className="card-title-group">
              {title && <h3 className="card-title">{title}</h3>}
              {subtitle && <p className="card-subtitle">{subtitle}</p>}
            </div>
          )}
        </div>
      )}
      <div className="card-body">{children}</div>
    </motion.div>
  );
}
