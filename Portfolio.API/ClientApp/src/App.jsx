import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import CodeShowcase from './components/CodeShowcase';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import AiAssistantWidget from './components/AiAssistantWidget';
import './App.css';

function App() {
  const progressRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Scroll progress bar */
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${percent}%`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();

    /* Scroll reveal */
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
    );

    const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
    revealNodes.forEach((node) => revealObserver.observe(node));

    /* Pointer tilt on cards */
    const tiltNodes = Array.from(document.querySelectorAll('[data-tilt]'));
    const tiltCleanups = [];

    if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      tiltNodes.forEach((node) => {
        let raf = 0;

        const handleMove = (event) => {
          const rect = node.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;

          if (raf) cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            node.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`);
            node.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`);
          });
        };

        const reset = () => {
          if (raf) cancelAnimationFrame(raf);
          node.style.setProperty('--rx', '0deg');
          node.style.setProperty('--ry', '0deg');
        };

        node.addEventListener('pointermove', handleMove);
        node.addEventListener('pointerleave', reset);
        tiltCleanups.push(() => {
          node.removeEventListener('pointermove', handleMove);
          node.removeEventListener('pointerleave', reset);
        });
      });
    }

    /* Soft spotlight following the pointer in the hero */
    const hero = document.querySelector('.hero');
    let heroRaf = 0;

    const handleHeroPointer = (event) => {
      if (!hero || reduceMotion) return;
      if (heroRaf) return;
      heroRaf = requestAnimationFrame(() => {
        heroRaf = 0;
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        hero.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    };

    if (hero && !reduceMotion) {
      hero.addEventListener('pointermove', handleHeroPointer);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
      revealObserver.disconnect();
      tiltCleanups.forEach((cleanup) => cleanup());
      if (hero) hero.removeEventListener('pointermove', handleHeroPointer);
      if (heroRaf) cancelAnimationFrame(heroRaf);
    };
  }, []);

  return (
    <div className="app">
      <div className="page-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <CodeShowcase />
        <Education />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
      <AiAssistantWidget />
    </div>
  );
}

export default App;
