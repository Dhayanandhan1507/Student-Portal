import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiEdit2, FiSave, FiLogOut, FiCheckCircle, FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import { useToast } from './Toast';
import FadeIn from '../animations/FadeIn';
import SlideUp from '../animations/SlideUp';
import Input from './Input';
import Button from './Button';
import Card from './Card';
import './Profile.css';

function Profile({ user, onUpdate, onLogout }) {
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setSaved(false);
  }, [user]);

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email';
    return next;
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onUpdate({ name: name.trim(), email: email.trim() });
    setSaved(true);
    addToast('Profile updated successfully', 'success');
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className={`profile-page ${theme}`}>
      <div className="profile-container">
        <FadeIn>
          <div className="profile-hero">
            <div className="hero-badge">
              <FiUser size={14} />
              <span>Account</span>
            </div>
            <h1 className="hero-title">
              My <span className="gradient-text">Profile</span>
            </h1>
            <p className="hero-subtitle">View and update your personal information.</p>
          </div>
        </FadeIn>

        <div className="profile-grid">
          <SlideUp>
            <Card hoverable={false} className="profile-card">
              <div className="profile-avatar-lg">
                <span>{initials || 'U'}</span>
              </div>
              <h2 className="profile-display-name">{name || 'Student User'}</h2>
              <p className="profile-display-email">{email || 'student@eduportal.com'}</p>
              <div className="profile-meta">
                <div className="profile-meta-item">
                  <FiCheckCircle size={16} />
                  <span>Active account</span>
                </div>
                <div className="profile-meta-item">
                  {theme === 'light' ? <FiSun size={16} /> : <FiMoon size={16} />}
                  <span>{theme === 'light' ? 'Light mode' : 'Dark mode'}</span>
                </div>
              </div>
              <Button variant="outline" fullWidth icon={theme === 'light' ? FiMoon : FiSun} onClick={toggleTheme}>
                Toggle theme
              </Button>
              <Button variant="danger" fullWidth icon={FiLogOut} onClick={onLogout}>
                Log out
              </Button>
            </Card>
          </SlideUp>

          <SlideUp delay={0.15}>
            <Card hoverable={false} title="Edit Details" icon={FiEdit2} iconColor="#6366f1">
              <form className="profile-form" onSubmit={handleSave}>
                <Input
                  label="Full Name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                  }}
                  error={errors.name}
                  icon={FiUser}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                  }}
                  error={errors.email}
                  icon={FiMail}
                  required
                />
                <div className="profile-form-actions">
                  <Button type="submit" variant="primary" icon={FiSave} loading={saved}>
                    {saved ? 'Saved' : 'Save Changes'}
                  </Button>
                </div>
              </form>
            </Card>
          </SlideUp>
        </div>
      </div>
    </div>
  );
}

export default Profile;
