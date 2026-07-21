import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheck } from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import FadeIn from '../animations/FadeIn';
import SlideUp from '../animations/SlideUp';
import Card from './Card';
import './Contact.css';

function Contact() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className={`contact-page ${theme}`}>
      <div className="contact-container">
        <FadeIn>
          <div className="contact-hero">
            <div className="hero-badge">
              <FiMail size={14} />
              <span>Contact Us</span>
            </div>
            <h1 className="hero-title">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="hero-subtitle">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </FadeIn>

        <div className="contact-grid">
          <div className="contact-info-grid">
            {[
              { icon: FiMapPin, title: 'Visit Us', detail: 'Coimbatore, Tamil Nadu, India', color: '#ef4444' },
              { icon: FiPhone, title: 'Call Us', detail: '+91 9361500141', color: '#22c55e' },
              { icon: FiMail, title: 'Email Us', detail: 'dhayananthan2000@gmail.com', color: '#3b82f6' },
              { icon: FiClock, title: 'Working Hours', detail: 'Mon - Fri, 9:00 AM - 5:00 PM', color: '#f59e0b' },
            ].map((item, i) => (
              <SlideUp key={item.title} delay={i * 0.1}>
                <Card icon={item.icon} iconColor={item.color}>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </Card>
              </SlideUp>
            ))}
          </div>

          <SlideUp delay={0.2}>
            <div className={`contact-form-card ${theme}`}>
              <h3 className="form-title">Send us a Message</h3>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="input-wrapper">
                    <label className="input-label">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="input-wrapper">
                    <label className="input-label">Email Address</label>
                    <input
                      type="email"
                      placeholder="abcd@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Subject</label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                    required
                  />
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Message</label>
                  <textarea
                    rows="5"
                    placeholder="Tell us more about your inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  className="submit-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={submitted}
                >
                  {submitted ? (
                    <>
                      <FiCheck size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <FiSend size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </SlideUp>
        </div>

        <SlideUp delay={0.3}>
          <div className="map-section">
            <div className="map-placeholder">
              <FiMapPin size={32} />
              <p>Coimbatore, Tamil Nadu, India</p>
            </div>
          </div>
        </SlideUp>
      </div>
    </div>
  );
}

export default Contact;
