import React, { useCallback, useEffect, useRef, useState } from 'react';
import ContactSection from './components/ContactSection';
import CurrentlySection from './components/CurrentlySection';
import EducationSection from './components/EducationSection';
import FooterSection from './components/FooterSection';
import HeaderSection from './components/HeaderSection';
import IntroOverlay from './components/IntroOverlay';
import ProfileSection from './components/ProfileSection';
import ProjectsSection from './components/ProjectsSection';
import TechStackSection from './components/TechStackSection';
import portfolioData from './data/portfolio';
import introSession from './utils/introSession';
import prefersReducedMotion from './utils/prefersReducedMotion';
import runPageReveal from './utils/runPageReveal';
import themeUtils, { type Theme } from './utils/theme';

function shouldPlayIntroOnMount(): boolean {
  if (prefersReducedMotion()) {
    return false;
  }
  return !introSession.hasSeenIntro();
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => themeUtils.resolveInitialTheme());
  const [showIntro, setShowIntro] = useState<boolean>(() => shouldPlayIntroOnMount());
  const [introKey, setIntroKey] = useState(0);
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const documentRef = useRef<HTMLDivElement | null>(null);
  const headerNameRef = useRef<HTMLHeadingElement | null>(null);
  const revealCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeUtils.persistTheme(theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (revealCleanupRef.current) {
        revealCleanupRef.current();
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleRevealStart = useCallback(() => {
    if (revealCleanupRef.current) {
      revealCleanupRef.current();
    }
    revealCleanupRef.current = runPageReveal(documentRef.current);
  }, []);

  const handleIntroComplete = useCallback(() => {
    introSession.markIntroSeen();
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (prefersReducedMotion()) {
      handleRevealStart();
      return;
    }
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
  }, [handleRevealStart]);

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div ref={documentRef} className="document">
        <HeaderSection
          data={portfolioData}
          theme={theme}
          nameRef={headerNameRef}
          hideNameDuringIntro={showIntro}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content">
          <ProfileSection rows={portfolioData.profileRows} />
          <ProjectsSection
            projects={portfolioData.projects}
            repositoriesUrl={portfolioData.repositoriesUrl}
            activeTech={activeTech}
          />
          <TechStackSection
            categories={portfolioData.techStack}
            activeTech={activeTech}
            onTechChange={setActiveTech}
          />
          <EducationSection items={portfolioData.education} />
          <CurrentlySection rows={portfolioData.currently} />
          <ContactSection
            email={portfolioData.email}
            resumePath={portfolioData.resumePath}
            socialLinks={portfolioData.socialLinks}
          />
        </main>

        <FooterSection
          copyrightName={portfolioData.copyrightName}
          socialLinks={portfolioData.socialLinks}
          resumePath={portfolioData.resumePath}
          onReplayIntro={handleReplayIntro}
        />
      </div>

      {showIntro && (
        <IntroOverlay
          key={introKey}
          name={portfolioData.name}
          targetNameRef={headerNameRef}
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
        />
      )}
    </div>
  );
};

export default App;
