import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Github, Volume2, VolumeX, RotateCcw, Bookmark, Globe, Sparkles, Keyboard, Moon, Sun, Trash2 } from 'lucide-react';
import {
  JOURNAL_CHAPTERS,
  PROFILE,
  type JournalChapterId,
} from '../../data/journalData';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';
import { AZ_CHAPTERS, AZ_PROFILE, AZ_TRANSITION_TITLES } from '../../i18n/azData';
import { SparkleCursorTrail } from './SparkleCursorTrail';
import { FloatingRibbonNav } from './FloatingRibbonNav';
import { StoryWindow } from './StoryWindow';
import { JournalClosingCover } from './JournalClosingCover';
import { RoamingSignatureButterfly } from './RoamingSignatureButterfly';
import { CinematicTransitionStage } from './transitions/CinematicTransitionStage';
import {
  resolveChapterTransition,
  type ActiveTransitionPlan,
} from './transitions/transitionTypes';
import { TableOfContentsPage } from './pages/TableOfContentsPage';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { HobbiesPage } from './pages/HobbiesPage';
import { OceanGamePage } from './pages/OceanGamePage';
import { SecretMessagePage } from './pages/SecretMessagePage';
import {
  TOTAL_OBSERVATORY_STARS,
  UniverseProvider,
  useUniverse,
} from './universe/UniverseContext';
import { UniverseLivingBackdrop } from './universe/UniverseLivingBackdrop';
import { ZeroGravityDeskProps } from './universe/ZeroGravityDeskProps';
import { GlassWorldPortal3D } from './universe/GlassWorldPortal3D';
import { InteractiveTypewriter } from './universe/InteractiveTypewriter';

const VISITED_STORAGE_KEY = 'naila_journal_visited_chapters_v1';
const EXPLORABLE_CHAPTER_IDS: JournalChapterId[] = [
  'home',
  'about',
  'projects',
  'hobbies',
  'ocean-game',
  'secret-message',
];

function loadVisitedChapters(): JournalChapterId[] {
  try {
    const raw = window.localStorage.getItem(VISITED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is JournalChapterId =>
      EXPLORABLE_CHAPTER_IDS.includes(id as JournalChapterId)
    );
  } catch {
    return [];
  }
}

interface JournalShellProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onReplayIntro: () => void;
}

const CHAPTER_ATMOSPHERE: Record<
  JournalChapterId,
  { deskWash: string; spreadGlow: string; folioLabel: string }
> = {
  toc: {
    deskWash: 'from-[#f6e4ea] via-[#ebd0da] to-[#dfc1cd]',
    spreadGlow: 'rgba(218, 132, 166, 0.14)',
    folioLabel: 'Frontispiece · Folio I',
  },
  home: {
    deskWash: 'from-[#f8e7e4] via-[#eed5d7] to-[#e4c6cb]',
    spreadGlow: 'rgba(240, 188, 120, 0.16)',
    folioLabel: 'Chapter 01 · Folio II',
  },
  about: {
    deskWash: 'from-[#f5e3e7] via-[#e9cdd6] to-[#dfc0ca]',
    spreadGlow: 'rgba(210, 148, 174, 0.15)',
    folioLabel: 'Chapter 02 · Folio III',
  },
  projects: {
    deskWash: 'from-[#f4e6de] via-[#ead3c9] to-[#dec2ba]',
    spreadGlow: 'rgba(196, 146, 92, 0.14)',
    folioLabel: 'Chapter 03 · Folio IV',
  },
  hobbies: {
    deskWash: 'from-[#f1e1eb] via-[#e4cddc] to-[#d9bfd0]',
    spreadGlow: 'rgba(168, 128, 192, 0.15)',
    folioLabel: 'Chapter 04 · Folio V',
  },
  'ocean-game': {
    deskWash: 'from-[#e8e3f0] via-[#dcd5e9] to-[#cfc8e0]',
    spreadGlow: 'rgba(104, 152, 206, 0.16)',
    folioLabel: 'Chapter 05 · Folio VI',
  },
  'secret-message': {
    deskWash: 'from-[#f8e2e8] via-[#edc9d5] to-[#e2bac8]',
    spreadGlow: 'rgba(198, 86, 126, 0.15)',
    folioLabel: 'Chapter 06 · Folio VII',
  },
};

export const JournalShell: React.FC<JournalShellProps> = (props) => {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [activeTransition, setActiveTransition] = useState<ActiveTransitionPlan | null>(null);
  const currentChapter = JOURNAL_CHAPTERS[chapterIndex];

  return (
    <UniverseProvider
      currentChapterId={currentChapter.id}
      isTransitioning={Boolean(activeTransition)}
    >
      <JournalShellInner
        {...props}
        chapterIndex={chapterIndex}
        setChapterIndex={setChapterIndex}
        activeTransition={activeTransition}
        setActiveTransition={setActiveTransition}
      />
    </UniverseProvider>
  );
};

interface JournalShellInnerProps extends JournalShellProps {
  chapterIndex: number;
  setChapterIndex: React.Dispatch<React.SetStateAction<number>>;
  activeTransition: ActiveTransitionPlan | null;
  setActiveTransition: React.Dispatch<React.SetStateAction<ActiveTransitionPlan | null>>;
}

const JournalShellInner: React.FC<JournalShellInnerProps> = ({
  isMuted,
  onToggleMute,
  onReplayIntro,
  chapterIndex,
  setChapterIndex,
  activeTransition,
  setActiveTransition,
}) => {
  const { lang, toggleLang, isAz } = useLanguage();
  const {
    collectedStars,
    secretUniverseUnlocked,
    alternateUniverseActive,
    toggleAlternateUniverse,
    previousChapterOnReturn,
    visitCount,
    recordCurrentChapterVisit,
    recentUnlockBanner,
    dismissUnlockBanner,
    typewriterOpen,
    setTypewriterOpen,
    portalOpen,
    setPortalOpen,
  } = useUniverse();

  const [turnDirection, setTurnDirection] = useState<'next' | 'prev'>('next');
  const [flipKey, setFlipKey] = useState(0);
  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const [ribbonMenuOpen, setRibbonMenuOpen] = useState(false);
  const [visitedChapters, setVisitedChapters] = useState<JournalChapterId[]>(() =>
    loadVisitedChapters()
  );
  const [inBookshelfSubtab, setInBookshelfSubtab] = useState(false);
  const [isJournalClosed, setIsJournalClosed] = useState(false);
  const pendingSwapRef = useRef<(() => void) | null>(null);
  const transitionCounterRef = useRef(0);

  const currentChapter = JOURNAL_CHAPTERS[chapterIndex];
  const atmosphere = CHAPTER_ATMOSPHERE[currentChapter.id];
  const currentChapterLabel = isAz ? AZ_CHAPTERS[currentChapter.id].label : currentChapter.label;
  const currentFolioLabel = isAz
    ? AZ_CHAPTERS[currentChapter.id].folioLabel
    : atmosphere.folioLabel;
  const discoveredCount = EXPLORABLE_CHAPTER_IDS.filter((id) =>
    visitedChapters.includes(id)
  ).length;

  useEffect(() => {
    if (isJournalClosed) return;
    if (!EXPLORABLE_CHAPTER_IDS.includes(currentChapter.id)) return;
    recordCurrentChapterVisit(currentChapter.id);
    setVisitedChapters((prev) => {
      if (prev.includes(currentChapter.id)) return prev;
      const next = [...prev, currentChapter.id];
      try {
        window.localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, [currentChapter.id, isJournalClosed, recordCurrentChapterVisit]);

  const handleResetExplorationMemory = () => {
    try {
      window.localStorage.removeItem(VISITED_STORAGE_KEY);
      window.localStorage.removeItem('naila_journal_last_chapter_v1');
    } catch {
      // Ignore
    }
    setVisitedChapters([]);
  };

  useEffect(() => {
    if (currentChapter.id !== 'hobbies') {
      setInBookshelfSubtab(false);
    }
  }, [currentChapter.id]);

  const commitPendingSwap = useCallback(() => {
    const fn = pendingSwapRef.current;
    pendingSwapRef.current = null;
    if (fn) fn();
  }, []);

  const handleTransitionSwap = useCallback(() => {
    commitPendingSwap();
  }, [commitPendingSwap]);

  const handleTransitionFinish = useCallback(() => {
    commitPendingSwap();
    setActiveTransition(null);
  }, [commitPendingSwap]);

  const handleTransitionSkip = useCallback(() => {
    commitPendingSwap();
    setActiveTransition(null);
  }, [commitPendingSwap]);

  const handleCloseJournal = () => {
    pendingSwapRef.current = null;
    setActiveTransition(null);
    journalAudio.playPageTurn();
    setRibbonMenuOpen(false);
    setIsJournalClosed(true);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(JOURNAL_CHAPTERS.length - 1, nextIdx));
      const wasClosed = isJournalClosed;
      if (clamped === chapterIndex && !wasClosed && !activeTransition) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const direction: 'next' | 'prev' = clamped > chapterIndex ? 'next' : 'prev';

      const performSwap = () => {
        setIsJournalClosed(false);
        setTurnDirection(direction);
        setChapterIndex(clamped);
        setFlipKey((k) => k + 1);
        setRibbonMenuOpen(false);
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      };

      if (prefersReduced || wasClosed) {
        pendingSwapRef.current = null;
        setActiveTransition(null);
        performSwap();
        journalAudio.playPageTurn();
        return;
      }

      const planId = ++transitionCounterRef.current;
      const fromId = activeTransition ? activeTransition.toId : currentChapter.id;
      const toId = JOURNAL_CHAPTERS[clamped].id;

      if (fromId === toId && !wasClosed) {
        pendingSwapRef.current = null;
        performSwap();
        setActiveTransition(null);
        return;
      }

      const resolved = resolveChapterTransition(fromId, toId, direction, planId, lang);
      setRibbonMenuOpen(false);
      pendingSwapRef.current = performSwap;
      setActiveTransition({
        id: planId,
        ...resolved,
      });
    },
    [activeTransition, chapterIndex, currentChapter.id, isJournalClosed, lang]
  );

  const triggerGiantBookSubTransition = useCallback(
    (commitSwap: () => void) => {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        journalAudio.playPageTurn();
        commitSwap();
        return;
      }

      const planId = ++transitionCounterRef.current;
      pendingSwapRef.current = commitSwap;
      setActiveTransition({
        id: planId,
        kind: 'giant-book',
        fromId: 'hobbies',
        toId: 'hobbies',
        targetTitle: isAz ? AZ_TRANSITION_TITLES.bookshelf.title : "Naila's Bookshelf ♡",
        targetSubtitle: isAz
          ? AZ_TRANSITION_TITLES.bookshelf.subtitle
          : 'Chapter 04 · Three.js Personal Library',
        durationMs: 1480,
        swapAtMs: 760,
        direction: 'next',
      });
    },
    [isAz]
  );

  const goToChapterId = useCallback(
    (id: JournalChapterId) => {
      const idx = JOURNAL_CHAPTERS.findIndex((c) => c.id === id);
      if (idx >= 0) goToIndex(idx);
    },
    [goToIndex]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (isJournalClosed) return;
      if (e.key === 'ArrowRight' && chapterIndex < JOURNAL_CHAPTERS.length - 1) {
        goToIndex(chapterIndex + 1);
      } else if (e.key === 'ArrowLeft' && chapterIndex > 0) {
        goToIndex(chapterIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [chapterIndex, goToIndex, isJournalClosed]);

  const renderPageContent = () => {
    switch (currentChapter.id) {
      case 'toc':
        return (
          <TableOfContentsPage
            onSelectChapter={goToChapterId}
            visitedChapters={visitedChapters}
          />
        );
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'hobbies':
        return (
          <HobbiesPage
            onBookshelfActiveChange={setInBookshelfSubtab}
            onBeforeEnterBookshelf={triggerGiantBookSubTransition}
          />
        );
      case 'ocean-game':
        return <OceanGamePage onOpenSecretMessage={() => goToChapterId('secret-message')} />;
      case 'secret-message':
        return <SecretMessagePage onCloseJournal={handleCloseJournal} />;
      default:
        return null;
    }
  };

  const navShortLabel = (id: JournalChapterId, fallback: string) => {
    if (isAz) return AZ_CHAPTERS[id].navShort;
    switch (id) {
      case 'toc':
        return 'Index';
      case 'projects':
        return 'Projects';
      case 'hobbies':
        return 'Hobbies';
      case 'ocean-game':
        return 'Ocean Game';
      case 'secret-message':
        return 'Secret';
      default:
        return fallback;
    }
  };

  return (
    <div
      className={`journal-desk-root journal-sparkle-cursor min-h-screen bg-gradient-to-br ${atmosphere.deskWash} px-3 py-4 transition-colors duration-700 sm:px-6 sm:py-6`}
    >
      <UniverseLivingBackdrop />
      <ZeroGravityDeskProps />
      <SparkleCursorTrail />
      <RoamingSignatureButterfly paused={Boolean(activeTransition) || isJournalClosed} />
      <CinematicTransitionStage
        plan={activeTransition}
        onSwapChapter={handleTransitionSwap}
        onFinish={handleTransitionFinish}
        onSkip={handleTransitionSkip}
      />

      <GlassWorldPortal3D
        open={portalOpen}
        onClose={() => setPortalOpen(false)}
        onEnterChapter={goToChapterId}
      />

      <InteractiveTypewriter
        open={typewriterOpen}
        onClose={() => setTypewriterOpen(false)}
        onNavigateChapter={goToChapterId}
      />

      {/* Secret Alternate Universe Unlocked Toast */}
      {recentUnlockBanner && (
        <div className="fixed top-20 left-1/2 z-[82] -translate-x-1/2 animate-letter-unfold">
          <div className="flex items-center gap-3 rounded-full border-2 border-[#f3cf98] bg-[#2a163b] px-5 py-2.5 text-xs font-medium text-[#fff5e4] shadow-2xl">
            <Sparkles className="h-4 w-4 text-[#f3cf98]" aria-hidden="true" />
            <span>
              {isAz
                ? 'Gizli Ay İşıqlı Rəsədxana Kainatı açıldı!'
                : 'Secret Moonlit Rose Observatory Universe unlocked!'}
            </span>
            <button
              type="button"
              onClick={dismissUnlockBanner}
              className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] hover:bg-white/25 cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Clean Single-Row Top Navigation Bar */}
      <header className="relative z-20 mx-auto mb-6 flex max-w-6xl items-center justify-between gap-3 rounded-xl border border-[#d5aebf] bg-[#fff8f5]/95 px-4 py-3 shadow-[0_8px_24px_rgba(95,39,60,0.08)]">
        <button
          type="button"
          onClick={() => goToChapterId('toc')}
          className="font-display text-2xl font-semibold italic text-[var(--ink-plum)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--rose-accent)] cursor-pointer"
        >
          {isAz ? AZ_PROFILE.brandTitle : "Naila's Little World"}
        </button>

        <nav
          aria-label={isAz ? 'Jurnal menyusu' : 'Journal menu'}
          className="hidden lg:flex items-center gap-4 text-[13px] font-medium text-[var(--ink-soft)]"
        >
          {JOURNAL_CHAPTERS.map((ch, idx) => {
            const active = idx === chapterIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                  active
                    ? 'font-semibold text-[var(--rose-accent)] border-b-2 border-[var(--rose-accent)]'
                    : 'hover:text-[var(--rose-accent)] border-b-2 border-transparent'
                }`}
              >
                {navShortLabel(ch.id, ch.label)}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {secretUniverseUnlocked && (
            <button
              type="button"
              onClick={toggleAlternateUniverse}
              title={
                isAz
                  ? 'Gizli Ay İşıqlı Kainat / Gündüz rejimi keçidi'
                  : 'Switch between Pink Daylight & Moonlit Observatory Universe'
              }
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                alternateUniverseActive
                  ? 'border-[#f3cf98] bg-[#2c193b] text-[#fde7be]'
                  : 'border-[#c595d6] bg-[#f7effc] text-[#5c2c73]'
              }`}
            >
              {alternateUniverseActive ? (
                <Sun className="h-3.5 w-3.5 text-[#f3cf98]" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden xl:inline">
                {isAz
                  ? alternateUniverseActive
                    ? 'Gündüz'
                    : 'Rəsədxana'
                  : alternateUniverseActive
                    ? 'Daylight'
                    : 'Observatory'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPortalOpen(true)}
            title={isAz ? 'Şüşə Kürə Portalı' : 'Glass Globe Miniature World Portal'}
            className="inline-flex items-center gap-1 rounded-lg border border-[#d6b2c2] bg-white px-2.5 py-1.5 text-xs font-medium text-[var(--rose-accent)] transition hover:border-[var(--rose-accent)] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">{isAz ? 'Kürə' : 'Globe'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTypewriterOpen(true)}
            title={isAz ? 'İnteraktiv Yazı Makinası' : 'Interactive Typewriter Index'}
            className="inline-flex items-center gap-1 rounded-lg border border-[#d6b2c2] bg-white px-2.5 py-1.5 text-xs font-medium text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Keyboard className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
            <span className="hidden xl:inline">{isAz ? 'Axtar' : 'Typewriter'}</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={isAz ? 'Switch language to English' : 'Dili Azərbaycan dilinə dəyiş'}
            title={isAz ? 'Switch to English' : 'Azərbaycan dilinə keçid'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6b2c2] bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-[var(--rose-accent)] transition hover:border-[var(--rose-accent)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'az' ? 'AZ · EN' : 'EN · AZ'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-pressed={!isMuted}
            aria-label={
              isAz
                ? isMuted
                  ? 'Səs effektlərini aç'
                  : 'Səs effektlərini söndür'
                : isMuted
                  ? 'Enable ambient sound effects'
                  : 'Mute ambient sound effects'
            }
            title={
              isAz
                ? isMuted
                  ? 'Səs sönülüdür — açmaq üçün kliklə'
                  : 'Səs açıqdır — söndürmək üçün kliklə'
                : isMuted
                  ? 'Sound is off — click to enable'
                  : 'Sound is on — click to mute'
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6b2c2] bg-white/90 px-2.5 py-1.5 text-xs font-medium text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[var(--ink-soft)]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isAz ? (isMuted ? 'Səs yox' : 'Səs var') : isMuted ? 'Sound Off' : 'Sound On'}
            </span>
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            title={isAz ? 'Giriş səhnəsini təkrar izlə' : 'Replay cinematic introduction'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6b2c2] bg-white/90 px-2.5 py-1.5 text-xs font-medium text-[var(--ink-soft)] transition hover:border-[var(--rose-accent)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{isAz ? 'Giriş' : 'Intro'}</span>
          </button>

          <a
            href={PROFILE.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isAz ? 'Veb-saytın GitHub repozitoriyasını aç' : 'Open website GitHub repository'}
            title={isAz ? 'Veb-saytın GitHub Repozitoriyası' : 'Website GitHub Repository'}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--rose-accent)] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--cover-burgundy)] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </header>

      {/* Desk Atmosphere Shelf: Changing Story Window & Exploration Memory Stamp */}
      <div className="relative z-10 mx-auto mb-4 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-2">
        <div className="flex flex-wrap items-center gap-3">
          <div className="border border-dashed border-[#cfa4b6] bg-[#fff9f7]/92 px-3.5 py-2 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="journal-progress-track"
                role="progressbar"
                aria-label={isAz ? 'Kəşf edilmiş fəsillər' : 'Chapter discovery'}
                aria-valuemin={0}
                aria-valuemax={EXPLORABLE_CHAPTER_IDS.length}
                aria-valuenow={discoveredCount}
              >
                {EXPLORABLE_CHAPTER_IDS.map((id) => {
                  const visited = visitedChapters.includes(id);
                  return (
                    <span
                      key={id}
                      aria-hidden="true"
                      className={visited ? 'bg-[var(--rose-accent)]' : 'bg-[#dfc1cd]'}
                    />
                  );
                })}
              </div>
              <span className="font-mono-num text-[11px] font-semibold text-[var(--ink-plum)]">
                {isAz
                  ? `${discoveredCount} / ${EXPLORABLE_CHAPTER_IDS.length} fəsil`
                  : `${discoveredCount} / ${EXPLORABLE_CHAPTER_IDS.length} chapters`}
              </span>
              <span className="font-mono-num text-[10px] text-[#9c6a24]">
                · ★ {collectedStars.length}/{TOTAL_OBSERVATORY_STARS}
              </span>
              {visitedChapters.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetExplorationMemory}
                  title={isAz ? 'Yaddaşı sıfırla' : 'Reset visitor exploration memory'}
                  className="inline-flex items-center gap-0.5 text-[10px] text-[var(--ink-soft)] underline hover:text-[var(--rose-accent)] cursor-pointer"
                >
                  <Trash2 className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>{isAz ? 'sıfırla' : 'reset'}</span>
                </button>
              )}
            </div>
            <p className="font-hand mt-0.5 text-base leading-none text-[var(--rose-accent)]">
              {visitCount > 1 && previousChapterOnReturn && chapterIndex === 0
                ? isAz
                  ? `Xoş gəldin (#${visitCount}) · sonuncu dəfə: ${AZ_CHAPTERS[previousChapterOnReturn].label}`
                  : `Welcome back (visit #${visitCount}) · last explored: ${JOURNAL_CHAPTERS.find((c) => c.id === previousChapterOnReturn)?.label}`
                : isAz
                  ? discoveredCount === EXPLORABLE_CHAPTER_IDS.length
                    ? 'Bütün fəsillər kəşf edildi — bu jurnal xatırlayır ♡'
                    : 'Kəşf etdiyin hər fəsli xatırlayan bir jurnal'
                  : discoveredCount === EXPLORABLE_CHAPTER_IDS.length
                    ? 'Every chapter explored — this journal remembers ♡'
                    : 'A journal that remembers every chapter you explore'}
            </p>
          </div>
        </div>

        <div className="flex items-end gap-3">
          <span
            className={`font-hand hidden text-lg sm:inline ${
              alternateUniverseActive ? 'text-[#f3d8e6]' : 'text-[var(--ink-soft)]'
            }`}
          >
            {isAz ? 'Pəncərəmdən kənarda →' : 'Outside my window →'}
          </span>
          <StoryWindow
            chapterId={currentChapter.id}
            inBookshelfSubtab={inBookshelfSubtab}
            isClosingEnding={isJournalClosed}
          />
        </div>
      </div>

      {/* Physical Hardcover Pink Scrapbook Diary OR Closed Cover Ending */}
      {isJournalClosed ? (
        <div className="mx-auto max-w-6xl">
          <JournalClosingCover
            onLeaveNote={() => goToChapterId('secret-message')}
            onReturnBeginning={() => goToChapterId('toc')}
          />
        </div>
      ) : (
        <div
          className={`journal-perspective mx-auto max-w-6xl animate-journal-open transition-transform duration-500 ease-out ${
            activeTransition ? 'scale-[0.985]' : 'scale-100'
          }`}
        >
          {/* Leather Hardcover Board with Stitched Trim & Brass Corners */}
          <div className="journal-leather-cover relative rounded-[26px] border-[3px] border-[#b45678] bg-gradient-to-br from-[#d984a1] via-[#c7698a] to-[#a64b6d] p-3 shadow-[0_32px_70px_-20px_rgba(68,20,38,0.48)] transition-colors duration-700 sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-[20px] border border-dashed border-[#f7d8b5]/55"
          />

          <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-7 w-7 rounded-tl-[24px] border-t-4 border-l-4 border-[#d9ae72]" />
          <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-7 w-7 rounded-tr-[24px] border-t-4 border-r-4 border-[#d9ae72]" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-7 w-7 rounded-bl-[24px] border-b-4 border-l-4 border-[#d9ae72]" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-7 w-7 rounded-br-[24px] border-b-4 border-r-4 border-[#d9ae72]" />

          {/* Hanging Satin Ribbon Bookmark showing current chapter & opening Miniature TOC */}
          <div className="absolute -top-3 right-8 z-30 sm:right-14">
            <button
              type="button"
              onClick={() => {
                journalAudio.playPaperRustle();
                setRibbonMenuOpen((prev) => !prev);
              }}
              aria-expanded={ribbonMenuOpen}
              title={
                isAz
                  ? 'İstənilən fəslə və ya Mündəricata keçmək üçün lent əlfəcinə kliklə'
                  : 'Click ribbon bookmark to jump to any chapter or Table of Contents'
              }
              className="ribbon-bookmark flex items-center gap-1.5 bg-gradient-to-b from-[#962952] via-[#7e1f44] to-[#5e1431] px-4 pt-3 pb-5 text-xs font-medium text-[#fff4eb] shadow-lg transition-transform hover:translate-y-1 cursor-pointer"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#f0c78d]" aria-hidden="true" />
              <span className="font-hand text-lg leading-none whitespace-nowrap">
                {isAz
                  ? currentChapter.id === 'toc'
                    ? 'Mündəricat Əlfəcini'
                    : `Fəsil ${currentChapter.number} · Mündəricat`
                  : currentChapter.id === 'toc'
                    ? 'Index Bookmark'
                    : `Ch. ${currentChapter.number} · Contents`}
              </span>
            </button>
          </div>

          {/* Tucked Side Easter Egg Margin Tab */}
          <div className="hidden xl:block absolute top-28 -right-4 z-20">
            <button
              type="button"
              onClick={() => {
                journalAudio.playPaperRustle();
                setEasterEggOpen((p) => !p);
              }}
              aria-expanded={easterEggOpen}
              title={
                isAz
                  ? 'Jurnaldakı gizli kənar qeydini kəşf et'
                  : 'Discover a tiny tucked-in journal easter egg'
              }
              className="washi-tape washi-gold px-3 py-1.5 font-hand text-base text-[#4f3314] shadow-md transition hover:translate-x-1 cursor-pointer rotate-3"
            >
              {isAz
                ? easterEggOpen
                  ? '✦ Sirri bağla'
                  : '✦ Psst! Gizli vərəq'
                : easterEggOpen
                  ? '✦ Close secret'
                  : '✦ Psst! Secret tab'}
            </button>
            {easterEggOpen && (
              <div className="torn-paper-edge paper-vellum mt-2 w-60 border border-[#e3c79e] p-3.5 shadow-xl animate-letter-unfold">
                <p className="font-hand text-lg leading-snug text-[#462734]">
                  {isAz
                    ? 'Səhifə kənarında gizlənmiş kiçik bir qeyd tapdın! Hər fəsli kəşf etməyə davam et — açılan stikerlərə, lampa zəncirinə və gizli qeydlərə diqqət yetir.'
                    : 'You found a tiny tucked margin note! Keep exploring every chapter—look out for peelable stickers, the brass lamp chain, and hidden timeline notes.'}
                </p>
              </div>
            )}
          </div>

          {/* Layered Physical Paper Block Thickness */}
          <div className="relative rounded-[18px] border border-[#d6b2c0] bg-[#efe0e5] p-1 sm:p-2 shadow-[inset_0_0_12px_rgba(92,34,58,0.18)]">
            <div className="journal-paper relative min-h-[580px] overflow-hidden rounded-[14px] border border-[#e7cbd7] p-4 shadow-md sm:p-8">
              {/* Chapter-Specific Atmospheric Warm Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-all duration-700"
                style={{
                  background: `radial-gradient(circle at 75% 18%, ${atmosphere.spreadGlow} 0%, transparent 58%)`,
                }}
              />

              {/* Realistic Center Spine Crease */}
              <div
                aria-hidden="true"
                className="spine-crease pointer-events-none absolute inset-y-0 left-1/2 hidden w-14 -translate-x-1/2 lg:block"
              />

              {/* Consistent Recurring Diary Running Header & Engraved Folio Stamp */}
              <div className="relative z-10 mb-5 flex items-center justify-between border-b border-dotted border-[#d9b6c5] pb-2 text-[11px] text-[var(--ink-soft)]">
                <span className="font-mono-num tracking-wider text-[var(--rose-accent)]">
                  {currentFolioLabel}
                </span>
                <span className="font-hand hidden text-lg text-[var(--ink-soft)] sm:inline">
                  {isAz ? `✧ ${AZ_PROFILE.brandTitle} ✧` : "✧ Naila's Little World ✧"}
                </span>
                <span className="font-mono-num">
                  {isAz ? 'səh.' : 'p.'} 0{chapterIndex} / 0{JOURNAL_CHAPTERS.length - 1}
                </span>
              </div>

              {/* Animated Turning Page Spread with Warm Light Sweep */}
              <div
                key={flipKey}
                className={`relative z-10 ${
                  turnDirection === 'next' ? 'animate-page-next' : 'animate-page-prev'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-40 bg-gradient-to-r from-transparent via-[#fff6e3]/45 to-transparent"
                />
                {renderPageContent()}
              </div>

              {/* Physical Page Turn Footer Inside Diary */}
              <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#d8b3c3] pt-4">
                <button
                  type="button"
                  onClick={() => goToIndex(chapterIndex - 1)}
                  disabled={chapterIndex === 0}
                  className="border border-[#d5aebf] bg-[#fffaf7] px-4 py-2 text-xs font-semibold text-[var(--ink-plum)] shadow-xs transition hover:border-[var(--rose-accent)] active:scale-[0.98] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  {isAz ? '← Əvvəlki səhifə' : '← Previous Page'}
                </button>

                <div className="flex flex-col items-center text-center">
                  <button
                    type="button"
                    onClick={() => goToChapterId('toc')}
                    className="font-mono-num text-xs font-semibold text-[var(--rose-accent)] hover:underline cursor-pointer"
                  >
                    {isAz
                      ? `Səhifə 0${chapterIndex} / 0${JOURNAL_CHAPTERS.length - 1} · Mündəricat`
                      : `Page 0${chapterIndex} / 0${JOURNAL_CHAPTERS.length - 1} · Contents`}
                  </button>
                  <span className="font-hand text-lg text-[var(--ink-soft)]">
                    {currentChapterLabel}
                  </span>
                </div>

                {chapterIndex === JOURNAL_CHAPTERS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleCloseJournal}
                    className="bg-[var(--rose-accent)] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--cover-burgundy)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isAz ? 'Jurnalı bağla ♡' : 'Close the Journal ♡'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => goToIndex(chapterIndex + 1)}
                    className="bg-[var(--rose-accent)] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--cover-burgundy)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isAz ? 'Növbəti səhifə →' : 'Next Page →'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Mobile & Tablet Chapter Switcher Strip */}
      <nav
        aria-label={isAz ? 'Fəsil sürətli menyusu' : 'Chapter quick menu'}
        className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-2 lg:hidden"
      >
        {JOURNAL_CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => goToIndex(idx)}
            aria-current={idx === chapterIndex ? 'page' : undefined}
            className={`border px-3 py-1.5 text-xs transition cursor-pointer whitespace-nowrap shrink-0 ${
              idx === chapterIndex
                ? 'border-[var(--rose-accent)] bg-[var(--rose-accent)] text-white font-semibold'
                : 'border-[#d8b3c3] bg-white/85 text-[var(--ink-soft)] hover:border-[var(--rose-accent)]'
            }`}
          >
            {navShortLabel(ch.id, ch.label)}
          </button>
        ))}
      </nav>

      {/* Global Floating Satin Ribbon Bookmark Navigation Control */}
      <FloatingRibbonNav
        open={ribbonMenuOpen}
        onToggleOpen={() => {
          journalAudio.playPaperRustle();
          setRibbonMenuOpen((p) => !p);
        }}
        onClose={() => setRibbonMenuOpen(false)}
        currentChapterId={currentChapter.id}
        currentChapterNumber={currentChapter.number}
        currentChapterLabel={currentChapter.label}
        onSelectChapter={goToChapterId}
        isMuted={isMuted}
        onToggleMute={onToggleMute}
        onReplayIntro={onReplayIntro}
        visitedChapters={visitedChapters}
      />

      {/* Global Site Footer with Website GitHub Repository Icon */}
      <footer className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#d4acb9] px-3 py-5 pb-20 text-xs text-[var(--ink-soft)] sm:pb-6">
        <div className="space-y-0.5">
          <div className="font-semibold text-[var(--ink-plum)]">
            {isAz
              ? `${AZ_PROFILE.fullName} · ${AZ_PROFILE.course} · ${AZ_PROFILE.university}`
              : `${PROFILE.fullName} · ${PROFILE.course} · ${PROFILE.university}`}
          </div>
          <div>
            {isAz
              ? 'İnteraktiv rəqəmsal jurnal · Xəyal gücümə əsaslanan şəxsi dünya kimi AI dostlarımla birlikdə yaradılıb.'
              : 'Interactive digital journal · Co-created with AI buddies as an imaginative personal world.'}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => goToChapterId('toc')}
            className="font-medium text-[var(--ink-plum)] underline underline-offset-4 hover:text-[var(--rose-accent)] cursor-pointer whitespace-nowrap shrink-0"
          >
            {isAz ? 'Mündəricat' : 'Table of Contents'}
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--ink-plum)] underline underline-offset-4 hover:text-[var(--rose-accent)] whitespace-nowrap shrink-0"
          >
            {isAz ? 'GitHub Profili' : 'GitHub Profile'}
          </a>
          <a
            href={PROFILE.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isAz ? 'Veb-saytın GitHub Repozitoriyası' : 'Website GitHub Repository'}
            className="inline-flex items-center gap-1.5 border border-[#cfa4b6] bg-white/85 px-3.5 py-1.5 font-semibold text-[var(--rose-accent)] shadow-xs transition hover:border-[var(--rose-accent)] whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>{isAz ? 'Sayt Repozitoriyası' : 'Website Repository'}</span>
          </a>
        </div>
      </footer>
    </div>
  );
};
