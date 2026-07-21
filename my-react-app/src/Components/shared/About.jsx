import React from 'react';
import { motion } from 'framer-motion';
import {
  FiAward,
  FiTarget,
  FiEye,
  FiBookOpen,
  FiUsers,
  FiHeart,
  FiStar,
  FiBriefcase,
} from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import FadeIn from '../animations/FadeIn';
import SlideUp from '../animations/SlideUp';
import Card from './Card';
import './About.css';

const values = [
  {
    icon: FiTarget,
    title: 'Our Mission',
    description:
      'To simplify academic management and improve communication between students and faculty through innovative technology.',
  },
  {
    icon: FiEye,
    title: 'Our Vision',
    description:
      'To create a smart, paperless, and student-friendly digital campus that empowers the next generation of learners.',
  },
];

const highlights = [
  {
    icon: FiBookOpen,
    title: 'Student Focused',
    description: 'Intuitive interfaces and powerful tools designed to improve the learning experience.',
  },
  {
    icon: FiBriefcase,
    title: 'Faculty Support',
    description: 'Easy communication with teachers and departments for seamless academic management.',
  },
  {
    icon: FiAward,
    title: 'Quality Education',
    description: 'Helping students achieve academic excellence through data-driven insights.',
  },
  {
    icon: FiHeart,
    title: 'Student Wellness',
    description: 'Holistic approach with mental health resources and career guidance.',
  },
];



const stats = [
  { value: '5000+', label: 'Students Enrolled', icon: FiUsers },
  { value: '150+', label: 'Expert Faculty', icon: FiBriefcase },
  { value: '50+', label: 'Courses Offered', icon: FiBookOpen },
  { value: '98%', label: 'Satisfaction Rate', icon: FiStar },
];

function About() {
  const { theme } = useTheme();

  return (
    <div className={`about-page ${theme}`}>
      <section className="about-hero">
        <div className="about-hero-content">
          <FadeIn>
            <div className="hero-badge">
              <FiAward size={14} />
              <span>About Us</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="hero-title">
              Empowering the Next Generation of <span className="gradient-text">Learners</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="hero-subtitle">
              We're committed to transforming education through technology, making learning accessible, engaging, and
              effective for every student.
            </p>
          </FadeIn>
        </div>
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
            alt="Students learning"
            className="hero-image"
          />
        </motion.div>
      </section>

      <section className="about-stats">
        {stats.map((stat, i) => (
          <SlideUp key={stat.label} delay={i * 0.1}>
            <motion.div className="about-stat-card" whileHover={{ y: -4 }}>
              <stat.icon size={28} className="stat-icon" />
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          </SlideUp>
        ))}
      </section>

      <section className="about-section">
        <div className="about-section-grid">
          {values.map((item, i) => (
            <SlideUp key={item.title} delay={i * 0.15}>
              <Card title={item.title} subtitle={item.description} icon={item.icon} iconColor="#6366f1" />
            </SlideUp>
          ))}
        </div>
      </section>

      <section className="about-who">
        <div className="who-grid">
          <SlideUp>
            <div className="who-image">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                alt="Students collaborating"
              />
            </div>
          </SlideUp>
          <SlideUp delay={0.2}>
            <div className="who-content">
              <h2>Who We Are</h2>
              <p>
                The Student Portal is a centralized platform that helps students manage academic activities efficiently.
                It provides quick access to attendance, courses, assignments, examination results, fee details, and
                announcements in one secure place.
              </p>
              <p>
                Founded with a vision to democratize education, we've grown into a comprehensive ecosystem serving
                thousands of students and faculty members across institutions.
              </p>
              <div className="who-highlights">
                {['Innovation', 'Excellence', 'Integrity', 'Collaboration'].map((val, i) => (
                  <motion.span
                    key={val}
                    className="highlight-tag"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    {val}
                  </motion.span>
                ))}
              </div>
            </div>
          </SlideUp>
        </div>
      </section>

      <section className="about-highlights">
        <SlideUp>
          <h2 className="section-title">What We Offer</h2>
        </SlideUp>
        <div className="highlights-grid">
          {highlights.map((item, i) => (
            <SlideUp key={item.title} delay={i * 0.1}>
              <Card title={item.title} subtitle={item.description} icon={item.icon} iconColor="#8b5cf6" />
            </SlideUp>
          ))}
        </div>
      </section>

    
    </div>
  );
}

export default About;
