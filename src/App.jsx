import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [loaded, setLoaded] = useState(false);

  // Always default to light mode
  const [isDark, setIsDark] = useState(false);

  // Apply / remove dark-theme class on body
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isDark]);

  useEffect(() => {
    if (!loaded) return;

    // 1. Intersection Observer to trigger scroll fade-in animations
    const fadeInOptions = {
      root: null,
      rootMargin: '0px 0px -100px 0px',
      threshold: 0.1,
    };

    const fadeInCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };

    const fadeInObserver = new IntersectionObserver(fadeInCallback, fadeInOptions);
    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach((el) => fadeInObserver.observe(el));

    // 2. Intersection Observer for active section highlighting (Scroll Spy)
    const spyOptions = {
      root: null,
      rootMargin: '-30% 0px -30% 0px',
      threshold: 0,
    };

    const spyCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const spyObserver = new IntersectionObserver(spyCallback, spyOptions);
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => spyObserver.observe(section));

    return () => {
      fadeElements.forEach((el) => fadeInObserver.unobserve(el));
      sections.forEach((section) => spyObserver.unobserve(section));
    };
  }, [loaded]);

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Navbar
            activeSection={activeSection}
            isDark={isDark}
            toggleDark={() => setIsDark((d) => !d)}
          />
          <Hero isDark={isDark} />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
          <ScrollToTop />
        </>
      )}
    </>
  );
}

export default App;
