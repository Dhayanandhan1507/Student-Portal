import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiCheck } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useTheme } from './ThemeContext';
import Input from './Input';
import Button from './Button';
import './Login.css';

const floatingShapes = [
  { id: 1, size: 80, x: '10%', y: '15%', duration: 6, delay: 0, color: 'rgba(99, 102, 241, 0.15)' },
  { id: 2, size: 120, x: '75%', y: '20%', duration: 8, delay: 1, color: 'rgba(168, 85, 247, 0.12)' },
  { id: 3, size: 60, x: '20%', y: '70%', duration: 7, delay: 2, color: 'rgba(59, 130, 246, 0.12)' },
  { id: 4, size: 100, x: '80%', y: '65%', duration: 9, delay: 0.5, color: 'rgba(139, 92, 246, 0.1)' },
  { id: 5, size: 50, x: '50%', y: '10%', duration: 5, delay: 1.5, color: 'rgba(99, 102, 241, 0.08)' },
  { id: 6, size: 90, x: '60%', y: '80%', duration: 7, delay: 2.5, color: 'rgba(168, 85, 247, 0.1)' },
];

function Login({ onLogin }) {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('rememberedEmail');
    if (saved) {
      setEmail(saved);
      setRememberMe(true);
    }
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Please enter a valid email';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    setTouched({ email: true, password: true });

    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (rememberMe) localStorage.setItem('rememberedEmail', email);
    else localStorage.removeItem('rememberedEmail');

    setLoading(false);
    onLogin && onLogin(email.split('@')[0]);
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validate();
    setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
  };

  return (
    <div className={`login-page ${theme}`}>
      <div className="login-bg">
        <div className="bg-gradient" />
        <div className="shapes-container">
          {floatingShapes.map((shape) => (
            <motion.div
              key={shape.id}
              className="floating-shape"
              style={{
                width: shape.size,
                height: shape.size,
                left: shape.x,
                top: shape.y,
                background: shape.color,
              }}
              animate={{
                y: [0, -30, 0, 20, 0],
                x: [0, 20, -10, 10, 0],
                rotate: [0, 90, 180, 270, 360],
              }}
              transition={{
                duration: shape.duration,
                repeat: Infinity,
                delay: shape.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
        <div className="bg-grid" />
      </div>

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="login-card-inner">
          <div className="login-form-side">
            <motion.div
              className="login-form-content"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="login-logo">
                <span className="logo-icon">🎓</span>
                <span className="logo-text">EduPortal</span>
              </div>

              <div className="login-header">
                <h1 className="login-title">Welcome back</h1>
                <p className="login-subtitle">Sign in to your account to continue</p>
              </div>

              <form className="login-form" onSubmit={handleSubmit}>
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (touched.email) setErrors((prev) => ({ ...prev, email: validate().email }));
                  }}
                  onBlur={() => handleBlur('email')}
                  error={touched.email ? errors.email : ''}
                  icon={FiMail}
                  required
                />

                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (touched.password) setErrors((prev) => ({ ...prev, password: validate().password }));
                  }}
                  onBlur={() => handleBlur('password')}
                  error={touched.password ? errors.password : ''}
                  icon={FiLock}
                  togglePassword={() => setShowPassword(!showPassword)}
                  showPassword={showPassword}
                  required
                />

                <div className="login-options">
                  <label className="checkbox-wrapper">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span className="checkbox-custom">{rememberMe && <FiCheck size={12} />}</span>
                    <span className="checkbox-label">Remember me</span>
                  </label>
                  <motion.a href="#" className="forgot-link" whileHover={{ x: 3 }}>
                    Forgot password?
                  </motion.a>
                </div>

                <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </Button>

                <div className="divider">
                  <span>or continue with</span>
                </div>

                <motion.button
                  type="button"
                  className="google-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FcGoogle size={20} />
                  <span>Google</span>
                </motion.button>

                <p className="signup-prompt">
                  Don't have an account?{' '}
                  <motion.a href="#" className="signup-link" whileHover={{ x: 2 }}>
                    Create account
                  </motion.a>
                </p>
              </form>

              <div className="demo-credentials">
                <p>
                  Demo: <strong>student@gmail.com</strong> / <strong>123456</strong>
                </p>
              </div>
            </motion.div>
          </div>

          <div className="login-brand-side">
            <div className="brand-content">
              <motion.div
                className="brand-illustration"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="illustration-circle">
                  <span className="illustration-icon">🎓</span>
                  <div className="illustration-rings">
                    <div className="ring ring-1" />
                    <div className="ring ring-2" />
                    <div className="ring ring-3" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="brand-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <h2>Your Learning Journey Starts Here</h2>
                <p>Access courses, track progress, and connect with a community of learners.</p>
              </motion.div>

              <div className="brand-features">
                {['Interactive Courses', 'Progress Tracking', 'Expert Mentors'].map((feature, i) => (
                  <motion.div
                    key={feature}
                    className="feature-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                  >
                    <span className="feature-dot" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
