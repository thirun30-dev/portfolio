import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CardsSection from './components/CardsSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Landing from './components/Landing';
import ResumeViewer from './components/ResumeViewer';
import { ACHIEVEMENTS, CERTIFICATIONS } from './data/portfolioData';
import { useCallback, useEffect, useState } from 'react';
import { useNavigationState } from './hooks/usePortfolioEffects';

export default function App() {
  const { activeId, progress } = useNavigationState();

  // The landing screen plays once per browser session.
  const [landing, setLanding] = useState(() => {
    try {
      return !sessionStorage.getItem('tk-landed') && !window.location.hash.slice(1);
    } catch {
      return true;
    }
  });
  const finishLanding = useCallback(() => {
    try {
      sessionStorage.setItem('tk-landed', '1');
    } catch {
      /* storage unavailable: it simply plays again next time */
    }
    setLanding(false);
  }, []);
  useEffect(() => {
    if (!landing) return undefined;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [landing]);

  return (
    <>
      {landing && <Landing onDone={finishLanding} />}
      <Navbar activeId={activeId} progress={progress} />
      <Hero3D />
      <About />
      <Skills />
      <Projects />
      <CardsSection
        id="certifications"
        title="Certifications"
        subtitle="Professional courses and credentials."
        items={CERTIFICATIONS}
      />
      <CardsSection
        id="achievements"
        title="Achievements"
        subtitle="Hackathons, innovation competitions and leadership."
        items={ACHIEVEMENTS}
        altBg
      />
      <Contact />
      <Footer />
      <ResumeViewer />
    </>
  );
}
