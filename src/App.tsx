import { useCallback, useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TickerBar } from './components/TickerBar';
import { JourneyRoad } from './components/JourneyRoad';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactFooter } from './components/ContactFooter';
import { PORTFOLIO_DATA } from './data/portfolio';
import { useLenisScroll } from './hooks/useLenisScroll';

export function App() {
  const [motionOn, setMotionOn] = useState(true);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const { scrollToSection } = useLenisScroll(motionOn);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionOn ? 'on' : 'off');
  }, [motionOn]);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navItems.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleToggleMotion = useCallback(() => {
    setMotionOn((prev) => !prev);
  }, []);

  return (
    <>
      <Preloader motionOn={motionOn} onComplete={handlePreloaderComplete} />

      <Navbar
        activeSection={activeSection}
        motionOn={motionOn}
        onToggleMotion={handleToggleMotion}
        onNavigate={scrollToSection}
      />

      <main>
        <Hero revealed={heroRevealed} onNavigate={scrollToSection} />
        <TickerBar />
        <JourneyRoad>
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <TimelineSection />
        </JourneyRoad>
      </main>

      <ContactFooter />
    </>
  );
}

export default App;
