import React, { useEffect, useState } from 'react';
import { journalAudio } from './audio/journalAudio';
import { PROFILE, SCENE_ASSETS } from './data/journalData';
import { LanguageProvider } from './i18n/LanguageContext';
import { CinematicIntro } from './components/journal/CinematicIntro';
import { JournalShell } from './components/journal/JournalShell';
import { JournalLoadingCurtain } from './components/journal/JournalLoadingCurtain';

export function App() {
  const [isInitialReady, setIsInitialReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return Boolean(reduced);
  });
  const [showIntro, setShowIntro] = useState(true);
  const [exitingIntro, setExitingIntro] = useState(false);
  const [isMuted, setIsMuted] = useState(() => journalAudio.isMuted());

  useEffect(() => {
    return journalAudio.subscribe(setIsMuted);
  }, []);

  // Show the brief journal curtain ONLY while fonts & initial night sky finish decoding
  useEffect(() => {
    if (isInitialReady) return;
    let settled = false;
    const finish = () => {
      if (!settled) {
        settled = true;
        setIsInitialReady(true);
      }
    };

    const heroImg = new Image();
    heroImg.src = SCENE_ASSETS.nightBeach;

    const imgReady = heroImg.complete
      ? Promise.resolve()
      : new Promise<void>((res) => {
          heroImg.onload = () => res();
          heroImg.onerror = () => res();
        });

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    Promise.all([imgReady, fontsReady]).then(() => {
      window.setTimeout(finish, 260);
    });

    // Guarantee visitors are never held longer than 1.2s even on slow networks
    const maxCap = window.setTimeout(finish, 1200);
    return () => window.clearTimeout(maxCap);
  }, [isInitialReady]);

  // Preload assets needed for upcoming major scene & chapter transitions
  useEffect(() => {
    const preloadUrls = [
      SCENE_ASSETS.goldenBedroom,
      SCENE_ASSETS.pressedFlowers,
      PROFILE.portraitPrimary,
      SCENE_ASSETS.abroadPostcard,
    ];
    preloadUrls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const handleToggleMute = () => {
    journalAudio.toggleMute();
  };

  const handleCompleteIntro = () => {
    if (exitingIntro) return;
    setExitingIntro(true);
    window.setTimeout(() => {
      setShowIntro(false);
      setExitingIntro(false);
    }, 480);
  };

  const handleReplayIntro = () => {
    setExitingIntro(false);
    setShowIntro(true);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen">
        {!isInitialReady && <JournalLoadingCurtain onDismiss={() => setIsInitialReady(true)} />}

        {showIntro ? (
          <div
            className={`transition-opacity duration-500 ease-out ${
              exitingIntro ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <CinematicIntro
              onComplete={handleCompleteIntro}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />
          </div>
        ) : (
          <JournalShell
            isMuted={isMuted}
            onToggleMute={handleToggleMute}
            onReplayIntro={handleReplayIntro}
          />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
