import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './Components/shared/ThemeContext';
import { ToastProvider } from './Components/shared/Toast';
import Navbar from './Components/shared/Navbar';
import Login from './Components/shared/Login';
import Home from './Components/shared/Home';
import About from './Components/shared/About';
import Dashboard from './Components/shared/Dashboard';
import Contact from './Components/shared/Contact';
import Profile from './Components/shared/Profile';
import Footer from './Components/shared/Footer';
import BackToTop from './Components/shared/BackToTop';
import './App.css';

const SECTIONS = ['home', 'about', 'dashboard', 'profile', 'contact'];

function useScrollSpy() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY + 120;
      const current =
        SECTIONS.findLast((id) => {
          const el = document.getElementById(id);
          return el ? offset >= el.offsetTop : false;
        }) || 'home';
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return activeSection;
}

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const activeSection = useScrollSpy();

  const handleLogin = useCallback((name) => {
    setUser({ name, email: `${name.toLowerCase().replace(/\s+/g, '.')}@eduportal.com` });
    setIsLoggedIn(true);
  }, []);

  const handleUpdateUser = useCallback((updated) => {
    setUser((prev) => ({ ...prev, ...updated }));
  }, []);

  const handleNavigate = useCallback((section) => {
    if (section === 'logout') {
      setIsLoggedIn(false);
      setUser(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="app">
      <Navbar loggedIn={isLoggedIn} user={user} onNavigate={handleNavigate} activeSection={activeSection} />

      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <main>
            <section id="home" className="page-section">
              <Home />
            </section>
            <section id="about" className="page-section">
              <About />
            </section>
            <section id="dashboard" className="page-section">
              <Dashboard />
            </section>
            <section id="profile" className="page-section">
              <Profile user={user} onUpdate={handleUpdateUser} onLogout={() => handleNavigate('logout')} />
            </section>
            <section id="contact" className="page-section">
              <Contact />
            </section>
          </main>
          <Footer />
          <BackToTop />
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
