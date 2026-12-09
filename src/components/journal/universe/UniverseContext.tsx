import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { JournalChapterId } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';

export type HeavyWebGLSlot =
  | 'backdrop'
  | 'bookshelf'
  | 'ocean'
  | 'corridor'
  | 'portal'
  | 'voyage'
  | 'finale';

export type ParticleFormation = 'free' | 'butterfly' | 'constellation' | 'ocean' | 'book';

export const DEFAULT_FUTURE_LETTER = {
  en: {
    salutation: "To the person I'm becoming,",
    body: "Right now I am taking my first steps in IT at ADA University—curious, still learning how systems and code fit together, and dreaming boldly even when things feel uncertain. Whenever you open this later, I hope you remember the quiet joy of turning ideas into something real, and that you never let exhaustion become an excuse to stop dreaming.",
    signature: 'With hope from today,\nNaila',
  },
  az: {
    salutation: 'Çevrilməkdə olduğum o insana,',
    body: 'Hazırda ADA Universitetində İT sahəsində ilk addımlarımı atıram — maraqlı, sistemlərin və kodun necə işlədiyini hələ öyrənən, bəzən yorulsam da böyük xəyallar qurmağa davam edən bir tələbə kimi. Bir gün bu məktubu yenidən açanda, ideyaları canlı səhifələrə çevirməyin verdiyi sakit sevinci xatırla və yorğunluğun heç vaxt xəyal qurmaqdan əl çəkmək üçün bəhanə olmasına izin vermə.',
    signature: 'Bu gündən ümidlə,\nNailə',
  },
};

export interface FutureLetterContent {
  en: { salutation: string; body: string; signature: string };
  az: { salutation: string; body: string; signature: string };
}

const KEYS_STORAGE = 'naila_observatory_stars_v1';
const ALT_UNIVERSE_ACTIVE_KEY = 'naila_alternate_universe_active_v1';
const ALT_UNIVERSE_UNLOCKED_KEY = 'naila_alternate_universe_unlocked_v1';
const LAST_CHAPTER_KEY = 'naila_journal_last_chapter_v1';
const VISIT_COUNT_KEY = 'naila_journal_visit_count_v1';
const FUTURE_LETTER_KEY = 'naila_future_self_letter_v1';

export const TOTAL_OBSERVATORY_STARS = 3;

export const isSoftwareGlRenderer = (() => {
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
})();

interface UniverseContextValue {
  currentChapterId: JournalChapterId;
  reducedMotion: boolean;
  isLowPerfDevice: boolean;
  activeWebGLSlots: Set<HeavyWebGLSlot>;
  registerHeavyWebGL: (slot: HeavyWebGLSlot) => void;
  unregisterHeavyWebGL: (slot: HeavyWebGLSlot) => void;
  shouldRunBackdropWebGL: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number; vx: number; vy: number }>;
  particleFormation: ParticleFormation;
  setParticleFormation: (formation: ParticleFormation) => void;
  pulseFormation: (formation: ParticleFormation, ms?: number) => void;
  collectedStars: string[];
  collectStarKey: (starId: string) => void;
  secretUniverseUnlocked: boolean;
  alternateUniverseActive: boolean;
  unlockSecretUniverse: () => void;
  toggleAlternateUniverse: () => void;
  previousChapterOnReturn: JournalChapterId | null;
  visitCount: number;
  recordCurrentChapterVisit: (id: JournalChapterId) => void;
  futureLetter: FutureLetterContent;
  saveFutureLetter: (next: FutureLetterContent) => void;
  resetFutureLetter: () => void;
  recentUnlockBanner: string | null;
  dismissUnlockBanner: () => void;
  typewriterOpen: boolean;
  setTypewriterOpen: (open: boolean) => void;
  portalOpen: boolean;
  setPortalOpen: (open: boolean) => void;
}

const UniverseContext = createContext<UniverseContextValue | null>(null);

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const UniverseProvider: React.FC<{
  currentChapterId: JournalChapterId;
  isTransitioning: boolean;
  children: React.ReactNode;
}> = ({ currentChapterId, isTransitioning, children }) => {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  const [isLowPerfDevice, setIsLowPerfDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      isSoftwareGlRenderer ||
      window.innerWidth < 768 ||
      Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
    );
  });

  const [activeWebGLSlots, setActiveWebGLSlots] = useState<Set<HeavyWebGLSlot>>(() => new Set());
  const [particleFormation, setParticleFormation] = useState<ParticleFormation>('free');
  const formationTimerRef = useRef<number | undefined>(undefined);

  const [collectedStars, setCollectedStars] = useState<string[]>(() =>
    safeReadJson<string[]>(KEYS_STORAGE, [])
  );
  const [secretUniverseUnlocked, setSecretUniverseUnlocked] = useState<boolean>(() => {
    const saved = safeReadJson<boolean>(ALT_UNIVERSE_UNLOCKED_KEY, false);
    const stars = safeReadJson<string[]>(KEYS_STORAGE, []);
    return saved || stars.length >= TOTAL_OBSERVATORY_STARS;
  });
  const [alternateUniverseActive, setAlternateUniverseActive] = useState<boolean>(() =>
    safeReadJson<boolean>(ALT_UNIVERSE_ACTIVE_KEY, false)
  );
  const [recentUnlockBanner, setRecentUnlockBanner] = useState<string | null>(null);
  const [typewriterOpen, setTypewriterOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);

  const [previousChapterOnReturn] = useState<JournalChapterId | null>(() => {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(LAST_CHAPTER_KEY) as JournalChapterId | null;
    return raw && raw !== 'toc' ? raw : null;
  });

  const [visitCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    try {
      const prev = Number(window.localStorage.getItem(VISIT_COUNT_KEY) || '0');
      const next = Number.isFinite(prev) ? prev + 1 : 1;
      window.localStorage.setItem(VISIT_COUNT_KEY, String(next));
      return next;
    } catch {
      return 1;
    }
  });

  const [futureLetter, setFutureLetter] = useState<FutureLetterContent>(() =>
    safeReadJson<FutureLetterContent>(FUTURE_LETTER_KEY, DEFAULT_FUTURE_LETTER)
  );

  // Continuous pointer coordinates (-1..1) + velocity stored in mutable ref for 60fps reading
  const pointerRef = useRef({ x: 0, y: 0, vx: 0, vy: 0 });

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const onResize = () => {
      setIsLowPerfDevice(
        isSoftwareGlRenderer ||
          window.innerWidth < 768 ||
          Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Experience 17: Cursor shifts desk aura and subtle CSS atmosphere variables without React re-renders
  useEffect(() => {
    if (reducedMotion) return;
    let lastX = 0;
    let lastY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      pointerRef.current.vx = nx - lastX;
      pointerRef.current.vy = ny - lastY;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      lastX = nx;
      lastY = ny;

      const root = document.documentElement;
      root.style.setProperty('--universe-mx', nx.toFixed(3));
      root.style.setProperty('--universe-my', ny.toFixed(3));
      root.style.setProperty('--universe-glow-x', `${((nx + 1) * 50).toFixed(1)}%`);
      root.style.setProperty('--universe-glow-y', `${((1 - ny) * 50).toFixed(1)}%`);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  // Experience 19: Toggle root class when alternate universe is active
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('universe-alternate', alternateUniverseActive);
    return () => document.documentElement.classList.remove('universe-alternate');
  }, [alternateUniverseActive]);

  const registerHeavyWebGL = useCallback((slot: HeavyWebGLSlot) => {
    setActiveWebGLSlots((prev) => {
      if (prev.has(slot)) return prev;
      const next = new Set(prev);
      next.add(slot);
      return next;
    });
  }, []);

  const unregisterHeavyWebGL = useCallback((slot: HeavyWebGLSlot) => {
    setActiveWebGLSlots((prev) => {
      if (!prev.has(slot)) return prev;
      const next = new Set(prev);
      next.delete(slot);
      return next;
    });
  }, []);

  // Only run background WebGL particle sky when no heavy chapter WebGL scene is active
  const shouldRunBackdropWebGL = useMemo(() => {
    if (isTransitioning) return false;
    for (const slot of activeWebGLSlots) {
      if (slot !== 'backdrop') return false;
    }
    return true;
  }, [activeWebGLSlots, isTransitioning]);

  const pulseFormation = useCallback((formation: ParticleFormation, ms = 3600) => {
    window.clearTimeout(formationTimerRef.current);
    setParticleFormation(formation);
    formationTimerRef.current = window.setTimeout(() => {
      setParticleFormation('free');
    }, ms);
  }, []);

  useEffect(() => () => window.clearTimeout(formationTimerRef.current), []);

  const unlockSecretUniverse = useCallback(() => {
    setSecretUniverseUnlocked(true);
    setAlternateUniverseActive(true);
    setRecentUnlockBanner('unlocked');
    try {
      window.localStorage.setItem(ALT_UNIVERSE_UNLOCKED_KEY, 'true');
      window.localStorage.setItem(ALT_UNIVERSE_ACTIVE_KEY, 'true');
    } catch {
      // Ignore storage restriction
    }
    journalAudio.playSparkle(4);
  }, []);

  const collectStarKey = useCallback(
    (starId: string) => {
      setCollectedStars((prev) => {
        if (prev.includes(starId)) return prev;
        const next = [...prev, starId];
        try {
          window.localStorage.setItem(KEYS_STORAGE, JSON.stringify(next));
        } catch {
          // Ignore storage restriction
        }
        journalAudio.playSparkle(next.length);
        if (next.length >= TOTAL_OBSERVATORY_STARS) {
          setSecretUniverseUnlocked(true);
          setAlternateUniverseActive(true);
          setRecentUnlockBanner('unlocked');
          try {
            window.localStorage.setItem(ALT_UNIVERSE_UNLOCKED_KEY, 'true');
            window.localStorage.setItem(ALT_UNIVERSE_ACTIVE_KEY, 'true');
          } catch {
            // Ignore
          }
        }
        return next;
      });
    },
    []
  );

  const toggleAlternateUniverse = useCallback(() => {
    if (!secretUniverseUnlocked) return;
    journalAudio.playClockChime();
    setAlternateUniverseActive((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(ALT_UNIVERSE_ACTIVE_KEY, String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, [secretUniverseUnlocked]);

  const recordCurrentChapterVisit = useCallback((id: JournalChapterId) => {
    if (id === 'toc') return;
    try {
      window.localStorage.setItem(LAST_CHAPTER_KEY, id);
    } catch {
      // Ignore
    }
  }, []);

  const saveFutureLetter = useCallback((next: FutureLetterContent) => {
    setFutureLetter(next);
    try {
      window.localStorage.setItem(FUTURE_LETTER_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }, []);

  const resetFutureLetter = useCallback(() => {
    setFutureLetter(DEFAULT_FUTURE_LETTER);
    try {
      window.localStorage.removeItem(FUTURE_LETTER_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const dismissUnlockBanner = useCallback(() => setRecentUnlockBanner(null), []);

  const value: UniverseContextValue = {
    currentChapterId,
    reducedMotion,
    isLowPerfDevice,
    activeWebGLSlots,
    registerHeavyWebGL,
    unregisterHeavyWebGL,
    shouldRunBackdropWebGL,
    pointerRef,
    particleFormation,
    setParticleFormation,
    pulseFormation,
    collectedStars,
    collectStarKey,
    secretUniverseUnlocked,
    alternateUniverseActive,
    unlockSecretUniverse,
    toggleAlternateUniverse,
    previousChapterOnReturn,
    visitCount,
    recordCurrentChapterVisit,
    futureLetter,
    saveFutureLetter,
    resetFutureLetter,
    recentUnlockBanner,
    dismissUnlockBanner,
    typewriterOpen,
    setTypewriterOpen,
    portalOpen,
    setPortalOpen,
  };

  return <UniverseContext.Provider value={value}>{children}</UniverseContext.Provider>;
};

export function useUniverse(): UniverseContextValue {
  const ctx = useContext(UniverseContext);
  if (!ctx) {
    throw new Error('useUniverse must be used inside a UniverseProvider');
  }
  return ctx;
}
