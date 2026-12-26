import { lazy, Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import CommandPalette from '../components/common/CommandPalette';
import Header from '../components/sections/Header/Header';

// Lazy load de todas as secções (não carregam até serem necessárias)
const Hero = lazy(() => import('../components/sections/Hero/Hero'));
const About = lazy(() => import('../components/sections/About/About'));
const Services = lazy(() => import('../components/sections/Services/Services'));
const Certificates = lazy(() => import('../components/sections/Certificates/Certificates'));
const Projects = lazy(() => import('../components/sections/Projects/Projects'));
const Experience = lazy(() => import('../components/sections/Experience/Experience'));
const Education = lazy(() => import('../components/sections/Experience/Education'));
const Skills = lazy(() => import('../components/sections/Experience/Skills'));
const Contact = lazy(() => import('../components/sections/Contact/Contact'));
const Footer = lazy(() => import('../components/sections/Footer/Footer'));

// Fallback mínimo entre secções durante carregamento
const SectionLoader = () => (
  <div className="w-full py-20 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-[var(--lime)] border-t-transparent rounded-full animate-spin" />
  </div>
);

export const Home = () => {
  const { scrollYProgress } = useScroll();
  const { hash } = useLocation();

  // Regresso de uma página de projecto: as secções carregam aos poucos, por isso acerta-se mais de uma vez
  useEffect(() => {
    if (!hash) return;
    const timers = [100, 600, 1200].map((ms) =>
      window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' }), ms));
    return () => timers.forEach(window.clearTimeout);
  }, [hash]);
  return (
  <MotionConfig reducedMotion="user">
  <motion.div aria-hidden className="fixed top-0 inset-x-0 h-[3px] bg-[var(--lime)] origin-left z-[60]" style={{ scaleX: scrollYProgress }} />
  <CommandPalette />
  <main className="bg-[var(--black)] text-[var(--text)] overflow-x-hidden">
    <Header />
    <Suspense fallback={null}>
      <Hero />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <About />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Services />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Certificates />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Projects />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Experience />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Education />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Skills />
    </Suspense>
    <Suspense fallback={<SectionLoader />}>
      <Contact />
    </Suspense>
    <Suspense fallback={null}>
      <Footer />
    </Suspense>
  </main>
  </MotionConfig>
  );
};
