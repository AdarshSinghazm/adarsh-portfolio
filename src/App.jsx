import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LoadingScreen from './components/LoadingScreen';
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';

function PortfolioHome() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const fadeInObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -100px 0px', threshold: 0.1 }
    );
    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach((el) => fadeInObserver.observe(el));

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: '-30% 0px -30% 0px', threshold: 0 }
    );
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => spyObserver.observe(section));

    return () => {
      fadeElements.forEach((el) => fadeInObserver.unobserve(el));
      sections.forEach((section) => spyObserver.unobserve(section));
    };
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <ScrollToTop />
    </>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();
  const isBlogPage = location.pathname.startsWith('/blog');

  return (
    <>
      {/* Loading screen only on homepage, only on first load */}
      {!loaded && !isBlogPage && <LoadingScreen onDone={() => setLoaded(true)} />}

      {(loaded || isBlogPage) && (
        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogPost />} />
        </Routes>
      )}
    </>
  );
}

export default App;
