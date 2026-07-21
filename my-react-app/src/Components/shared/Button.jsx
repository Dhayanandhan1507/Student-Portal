import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

const buttonVariants = {
  initial: { scale: 1 },
  hover: { scale: 1.03 },
  tap: { scale: 0.97 },
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  icon: Icon,
  className = '',
  ...props
}) {
  return (
    <motion.button
      className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${
        loading ? 'btn-loading' : ''
      } ${className}`}
      variants={buttonVariants}
      initial="initial"
      whileHover={disabled ? {} : 'hover'}
      whileTap={disabled ? {} : 'tap'}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="btn-spinner" />}
      {Icon && !loading && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 20 : 18} />}
      {children && <span>{children}</span>}
    </motion.button>
  );
}
