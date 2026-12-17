import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { CursorAura } from './components/CursorAura';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { JerseyShowcase } from './components/JerseyShowcase';
import { Navbar } from './components/Navbar';
import { PlayerProfileModal } from './components/PlayerProfileModal';
import { RosterSection } from './components/RosterSection';
import { getPlayerById, type Player } from './data/team';

function readPlayerFromHash(): Player | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#player/')) return null;
  const slug = hash.replace('#player/', '').trim();
  return getPlayerById(slug) ?? null;
}

export function App() {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(() =>
    typeof window !== 'undefined' ? readPlayerFromHash() : null
  );

  useEffect(() => {
    const syncFromHash = () => {
      setSelectedPlayer(readPlayerFromHash());
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectPlayer = useCallback((player: Player) => {
    setSelectedPlayer(player);
    const targetHash = `#player/${player.id}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  const handleCloseProfile = useCallback(() => {
    setSelectedPlayer(null);
    if (window.location.hash.startsWith('#player/')) {
      window.history.pushState(null, '', '#roster');
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bone text-ink">
        {/* Fine film grain over the whole composition */}
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-[55]"
        />

        <CursorAura />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <RosterSection onSelectPlayer={handleSelectPlayer} />
          <JerseyShowcase />
          <GallerySection />
        </main>

        <ContactFooter />

        <PlayerProfileModal
          player={selectedPlayer}
          onClose={handleCloseProfile}
          onSelectPlayer={handleSelectPlayer}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
