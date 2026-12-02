import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { MoreWork } from './components/MoreWork';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { CommandPalette } from './components/CommandPalette';
import type { TrackFilter } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [activeTrack, setActiveTrack] = useState<TrackFilter>('All');
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-fg transition-colors duration-200">
        <ScrollProgressBar />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main>
          <Hero />
          <WorkSection activeTrack={activeTrack} onTrackChange={setActiveTrack} />
          <MoreWork activeTrack={activeTrack} />
          <ExperienceSection />
        </main>

        <ContactFooter />

        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectTrack={setActiveTrack}
        />
      </div>
    </MotionConfig>
  );
}
