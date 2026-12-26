import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProjectPage from './pages/ProjectPage';
import Preloader from './components/common/Preloader';
import { Home } from './pages/Home';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

const trackSpotlight = (e: PointerEvent) => {
  const card = (e.target as Element).closest<HTMLElement>('.spotlight');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--x', `${e.clientX - r.left}px`);
  card.style.setProperty('--y', `${e.clientY - r.top}px`);
};

const App = () => {
  useEffect(() => {
    document.addEventListener('pointermove', trackSpotlight, { passive: true });
    return () => document.removeEventListener('pointermove', trackSpotlight);
  }, []);

  return (
  <ThemeProvider>
    <LanguageProvider>
      <Preloader />
      <BrowserRouter>
        <Routes>
          <Route path="/projectos/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  </ThemeProvider>
  );
};

export default App;
