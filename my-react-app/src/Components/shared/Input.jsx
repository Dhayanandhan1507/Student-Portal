import React, { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import './Input.css';

const Input = forwardRef(function Input(
  {
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    onFocus,
    onBlur,
    error,
    hint,
    icon: Icon,
    togglePassword,
    showPassword,
    required,
    disabled,
    ...props
  },
  ref
) {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);

  const handleFocus = (e) => {
    setFocused(true);
    onFocus && onFocus(e);
  };

  const handleBlur = (e) => {
    setFocused(false);
    onBlur && onBlur(e);
  };

  return (
    <motion.div
      className={`input-wrapper ${theme} ${focused ? 'focused' : ''} ${error ? 'has-error' : ''}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="required"> *</span>}
        </label>
      )}
      <div className="input-container">
        {Icon && <Icon className="input-icon" size={18} />}
        <input
          ref={ref}
          type={togglePassword ? (showPassword ? 'text' : 'password') : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          className={`input-field ${Icon ? 'with-icon' : ''}`}
          {...props}
        />
        {togglePassword && (
          <button type="button" className="password-toggle" onClick={togglePassword} tabIndex={-1}>
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <motion.p className="input-error" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>
          {error}
        </motion.p>
      )}
      {hint && !error && <p className="input-hint">{hint}</p>}
    </motion.div>
  );
});

export default Input;
