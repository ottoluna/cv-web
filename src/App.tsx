import { useEffect, useState } from 'react';
import { PROFILES, type ProfileMode } from './data/cvData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function getModeFromPath(pathname: string): ProfileMode {
  return pathname.toLowerCase().startsWith('/telecom') ? 'telecom' : 'ia';
}

export function App() {
  const [mode, setMode] = useState<ProfileMode>(() =>
    getModeFromPath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setMode(getModeFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const profile = PROFILES[mode];

  useEffect(() => {
    document.title = `${profile.name} — ${profile.shortLabel}`;
  }, [profile.name, profile.shortLabel]);

  function handleSwitchProfile(nextMode: ProfileMode) {
    if (nextMode === mode) return;
    const targetPath = nextMode === 'telecom' ? '/telecom' : '/';
    window.history.pushState({}, '', targetPath);
    setMode(nextMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar profile={profile} onSwitchProfile={handleSwitchProfile} />
      <main>
        <Hero profile={profile} />
        <ProjectsSection profile={profile} />
        <ExperienceSection profile={profile} />
        <SkillsSection profile={profile} />
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

export default App;
