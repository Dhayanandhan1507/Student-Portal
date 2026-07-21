import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiUserCheck, FiUserX, FiBookOpen, FiTrendingUp, FiAward, FiCalendar, FiClock } from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import FadeIn from '../animations/FadeIn';
import SlideUp from '../animations/SlideUp';
import './Home.css';

const stats = [
  { label: 'Total Students', value: 1247, icon: FiUsers, color: '#6366f1', change: '+12%' },
  { label: 'Present Today', value: 1182, icon: FiUserCheck, color: '#22c55e', change: '+5%' },
  { label: 'Absent', value: 65, icon: FiUserX, color: '#ef4444', change: '-3%' },
  { label: 'Courses', value: 35, icon: FiBookOpen, color: '#f59e0b', change: '+2' },
];

const recentActivities = [
  { id: 1, student: 'Rahul Sharma', action: 'Submitted assignment', course: 'React JS', time: '2 min ago', avatar: 'RS' },
  { id: 2, student: 'Priya Patel', action: 'Completed quiz', course: 'Python', time: '15 min ago', avatar: 'PP' },
  { id: 3, student: 'Arun Kumar', action: 'Joined course', course: 'Data Science', time: '1 hour ago', avatar: 'AK' },
  { id: 4, student: 'Sneha Reddy', action: 'Updated profile', course: 'Web Dev', time: '2 hours ago', avatar: 'SR' },
];

const quickActions = [
  { label: 'Add Student', icon: FiUsers, color: '#6366f1' },
  { label: 'Take Attendance', icon: FiCalendar, color: '#22c55e' },
  { label: 'View Reports', icon: FiTrendingUp, color: '#f59e0b' },
  { label: 'Schedule Class', icon: FiClock, color: '#ec4899' },
];

function Home() {
  const { theme } = useTheme();
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    const increments = stats.map((s) => s.value / steps);

    const timer = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, i) => (count + increments[i] >= stats[i].value ? stats[i].value : count + increments[i]))
      );
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`home-page ${theme}`}>
      <div className="home-container">
        <section className="hero-section">
          <FadeIn>
            <div className="hero-badge">
              <FiAward size={14} />
              <span>Student Management System</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="hero-title">
              Welcome to your <span className="gradient-text">Smart Dashboard</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="hero-subtitle">
              Manage students, track attendance, and monitor academic performance with our comprehensive platform.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="hero-actions">
              <motion.button className="hero-btn primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <FiBookOpen size={18} />
                Explore Courses
              </motion.button>
              <motion.button className="hero-btn secondary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                View Reports
              </motion.button>
            </div>
          </FadeIn>
        </section>

        <section className="stats-section">
          <SlideUp>
            <h2 className="section-title">Overview</h2>
          </SlideUp>
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <SlideUp key={stat.label} delay={i * 0.1}>
                <motion.div
                  className={`stat-card ${theme}`}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                    <stat.icon size={24} />
                  </div>
                  <div className="stat-content">
                    <motion.h3
                      className="stat-value"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      {Math.round(counts[i]).toLocaleString()}
                    </motion.h3>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                  <div className="stat-change positive">{stat.change}</div>
                </motion.div>
              </SlideUp>
            ))}
          </div>
        </section>

        <section className="content-grid">
          <div className="content-main">
            <SlideUp>
              <div className={`section-card ${theme}`}>
                <div className="section-card-header">
                  <h3>Recent Activities</h3>
                  <motion.button className="view-all-btn" whileHover={{ x: 3 }}>
                    View All
                  </motion.button>
                </div>
                <div className="activity-list">
                  {recentActivities.map((activity, i) => (
                    <motion.div
                      key={activity.id}
                      className="activity-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      whileHover={{ x: 4 }}
                    >
                      <div
                        className="activity-avatar"
                        style={{
                          background: `linear-gradient(135deg, ${['#6366f1', '#8b5cf6', '#a855f7', '#d946ef'][i]}, ${
                            ['#8b5cf6', '#a855f7', '#d946ef', '#ec4899'][i]
                          })`,
                        }}
                      >
                        {activity.avatar}
                      </div>
                      <div className="activity-info">
                        <p className="activity-text">
                          <strong>{activity.student}</strong> {activity.action}
                        </p>
                        <span className="activity-course">{activity.course}</span>
                      </div>
                      <span className="activity-time">{activity.time}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </SlideUp>
          </div>

          <div className="content-sidebar">
            <SlideUp>
              <div className={`section-card ${theme}`}>
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  {quickActions.map((action, i) => (
                    <motion.button
                      key={action.label}
                      className="quick-action-btn"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                    >
                      <div className="quick-action-icon" style={{ background: `${action.color}15`, color: action.color }}>
                        <action.icon size={20} />
                      </div>
                      <span>{action.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </SlideUp>

            <SlideUp delay={0.2}>
              <div className={`section-card ${theme}`}>
                <h3>Upcoming Classes</h3>
                <div className="upcoming-list">
                  {[
                    { time: '10:00 AM', subject: 'React Advanced', room: 'Room 301', batch: 'III CSE' },
                    { time: '12:00 PM', subject: 'Python Basics', room: 'Lab 2', batch: 'II CSE' },
                    { time: '2:00 PM', subject: 'Data Structures', room: 'Room 205', batch: 'I CSE' },
                  ].map((cls, i) => (
                    <motion.div key={i} className="upcoming-item" whileHover={{ x: 4 }}>
                      <div className="upcoming-time">{cls.time}</div>
                      <div className="upcoming-details">
                        <p className="upcoming-subject">{cls.subject}</p>
                        <span className="upcoming-meta">
                          {cls.room} • {cls.batch}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </SlideUp>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
