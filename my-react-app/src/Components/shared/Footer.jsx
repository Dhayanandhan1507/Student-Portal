import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiClock,
  FiSend,
  FiTwitter,
  FiLinkedin,
  FiInstagram,
  FiYoutube,
} from 'react-icons/fi';
import './Footer.css';

export default function Footer({ theme }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <motion.footer
      className={`footer ${theme}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">🎓</span>
              <span className="logo-text">EduPortal</span>
            </div>
            <p className="footer-tagline">
              Empowering students with modern digital learning experiences. Manage academics, track progress, and achieve
              excellence.
            </p>
            <div className="social-links">
              {[FiTwitter, FiLinkedin, FiInstagram, FiYoutube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="social-link"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Social link ${i + 1}`}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {['Home', 'About Us', 'Student Portal', 'Contact', 'Privacy Policy', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <motion.a href="#" className="footer-link" whileHover={{ x: 5 }}>
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-heading">Contact Info</h4>
            <div className="contact-item">
              <FiMapPin size={16} />
              <span>Karur, Tamil Nadu, India</span>
            </div>
            <div className="contact-item">
              <FiPhone size={16} />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <FiMail size={16} />
              <span>support@eduportal.com</span>
            </div>
            <div className="contact-item">
              <FiClock size={16} />
              <span>Mon - Fri, 9:00 AM - 5:00 PM</span>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-heading">Newsletter</h4>
            <p>Get the latest updates and news directly to your inbox.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <motion.button type="submit" className="newsletter-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <FiSend size={18} />
              </motion.button>
            </form>
            {subscribed && (
              <motion.p
                className="subscribe-success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Subscribed successfully!
              </motion.p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EduPortal. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
}
