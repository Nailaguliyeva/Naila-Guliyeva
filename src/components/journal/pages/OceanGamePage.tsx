import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  OCEAN_WHEEL_THEMES,
  type OceanBottleTheme,
} from '../../../data/journalData';
import {
  BOTTLE_QUOTES,
  NAILA_PERSONAL_THOUGHTS,
  pickOceanBottleDiscovery,
} from '../../../data/bottleQuotes.js';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_BOTTLE_QUOTES, AZ_NAILA_THOUGHTS, AZ_WHEEL_THEMES } from '../../../i18n/azData';
import { OceanScene3D, type BottleStage } from '../OceanScene3D';
import {
  KeepsakeBottleShelf,
  MiniatureBottleSvg,
  type CollectedBottleEntry,
} from '../KeepsakeBottleShelf';
import { SignatureButterfly } from '../SignatureButterfly';

type GameView = 'wheel' | 'ocean' | 'message' | 'shelf';

interface ActiveDiscovery {
  kind: 'quote' | 'naila' | 'blank';
  id: string;
  text: string;
  authorLine: string | null;
  labelHeader: string;
  isPlaceholderNote: boolean;
}

interface OceanGamePageProps {
  onOpenSecretMessage?: () => void;
}

const STORAGE_KEY = 'naila_ocean_remembers_collection_v1';

function loadSavedCollection(): CollectedBottleEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CollectedBottleEntry =>
        Boolean(item && typeof item.id === 'string' && typeof item.text === 'string')
    );
  } catch {
    return [];
  }
}

export const OceanGamePage: React.FC<OceanGamePageProps> = ({ onOpenSecretMessage }) => {
  const { isAz } = useLanguage();
  const [view, setView] = useState<GameView>('wheel');
  const [spinning, setSpinning] = useState(false);
  const [chosenTheme, setChosenTheme] = useState<OceanBottleTheme>(OCEAN_WHEEL_THEMES[0]);
  const [bottleStage, setBottleStage] = useState<BottleStage>('ashore');
  const [discovery, setDiscovery] = useState<ActiveDiscovery | null>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const [showAuthor, setShowAuthor] = useState(false);

  const [spinCount, setSpinCount] = useState(0);
  const [lastWasBlank, setLastWasBlank] = useState(false);
  const [recentQuoteIds, setRecentQuoteIds] = useState<string[]>([]);
  const [recentNailaIds, setRecentNailaIds] = useState<string[]>([]);
  const [collection, setCollection] = useState<CollectedBottleEntry[]>(loadSavedCollection);
  const [particles, setParticles] = useState<
    { id: number; tx: number; ty: number; color: string }[]
  >([]);

  const wheelRef = useRef<SVGSVGElement | null>(null);
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const rotState = useRef({ deg: 0 });
  const lastSegmentRef = useRef(0);

  // Persist collected bottles cleanly in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch {
      // Ignore storage quota or private-mode restriction
    }
  }, [collection]);

  // Ambient ocean waves while at shore or reading the unfolded letter
  useEffect(() => {
    if (view === 'ocean' || view === 'message') {
      journalAudio.startOceanAmbience();
    } else {
      journalAudio.stopOceanAmbience();
    }
    return () => {
      journalAudio.stopOceanAmbience();
    };
  }, [view]);

  const getLocalizedDiscovery = (d: ActiveDiscovery | null) => {
    if (!d) return null;
    if (!isAz) {
      return {
        text: d.text,
        authorLine: d.authorLine,
        labelHeader: d.labelHeader,
      };
    }
    if (d.kind === 'blank') {
      return {
        text: 'Hələ hər məktub yazılmayıb. Bəlkə bu sənin məktubundur.',
        authorLine: null,
        labelHeader: '',
      };
    }
    if (d.kind === 'naila') {
      return {
        text: AZ_NAILA_THOUGHTS[d.id] ?? d.text,
        authorLine: null,
        labelHeader: 'Nailədən kiçik bir düşüncə ♡',
      };
    }
    const azQ = AZ_BOTTLE_QUOTES[d.id];
    return {
      text: azQ ? azQ.text : d.text,
      authorLine: azQ ? azQ.author : d.authorLine,
      labelHeader: 'Bəlkə bu məktub elə sənə ünvanlanıb...',
    };
  };

  const localizedDiscovery = getLocalizedDiscovery(discovery);

  // Gradual handwriting ink reveal once the aged letter unfolds
  useEffect(() => {
    if (view !== 'message' || !discovery || !localizedDiscovery) {
      setRevealedCount(0);
      setShowAuthor(false);
      return;
    }

    const words = localizedDiscovery.text.split(' ');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setRevealedCount(words.length);
      setShowAuthor(true);
      return;
    }

    setRevealedCount(0);
    setShowAuthor(false);

    let step = 0;
    let authorTimer: number | undefined;
    let intervalId: number | undefined;

    // Wait briefly for the physical letter unfold animation before ink begins appearing
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        step += 1;
        setRevealedCount(step);
        if (step >= words.length) {
          if (intervalId) window.clearInterval(intervalId);
          authorTimer = window.setTimeout(() => setShowAuthor(true), 260);
        }
      }, 95);
    }, 520);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId) window.clearInterval(intervalId);
      if (authorTimer) window.clearTimeout(authorTimer);
    };
  }, [view, discovery, isAz]);

  const spawnBurstParticles = (accentHex: string) => {
    const burst = Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2;
      const dist = 94 + (i % 3) * 32;
      return {
        id: Date.now() + i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist,
        color: i % 2 === 0 ? accentHex : '#e6c178',
      };
    });
    setParticles(burst);
    window.setTimeout(() => setParticles([]), 900);
  };

  const prepareDiscovery = (theme: OceanBottleTheme, nextSpinCount: number) => {
    const result = pickOceanBottleDiscovery({
      bottleId: theme.id,
      recentQuoteIds,
      recentNailaIds,
      spinCount: nextSpinCount,
      lastWasBlank,
    });

    setRecentQuoteIds(result.nextRecentQuoteIds);
    setRecentNailaIds(result.nextRecentNailaIds);
    setLastWasBlank(result.kind === 'blank');

    setDiscovery({
      kind: result.kind,
      id: result.id,
      text: result.text,
      authorLine: result.authorLine,
      labelHeader: result.labelHeader,
      isPlaceholderNote: result.isPlaceholderNote,
    });
  };

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setBottleStage('ashore');

    const nextSpin = spinCount + 1;
    setSpinCount(nextSpin);

    const sliceCount = OCEAN_WHEEL_THEMES.length; // 12 colors -> 30deg each
    const sliceDeg = 360 / sliceCount;
    const winningIndex = Math.floor(Math.random() * sliceCount);
    const chosen = OCEAN_WHEEL_THEMES[winningIndex];

    const targetSliceCenter = winningIndex * sliceDeg + sliceDeg / 2;
    const currentMod = rotState.current.deg % 360;
    const extraSpins = 6 * 360;
    const targetDeg = rotState.current.deg - currentMod + extraSpins + (360 - targetSliceCenter);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      rotState.current.deg = targetDeg;
      if (wheelRef.current) wheelRef.current.style.transform = `rotate(${targetDeg}deg)`;
      setChosenTheme(chosen);
      prepareDiscovery(chosen, nextSpin);
      setSpinning(false);
      journalAudio.playSparkle(winningIndex);
      setView('ocean');
      return;
    }

    gsap.to(rotState.current, {
      deg: targetDeg,
      duration: 4.3,
      ease: 'power4.out',
      onUpdate: () => {
        const d = rotState.current.deg;
        if (wheelRef.current) {
          wheelRef.current.style.transform = `rotate(${d}deg)`;
        }
        const segIdx = Math.floor(d / sliceDeg);
        if (segIdx !== lastSegmentRef.current) {
          lastSegmentRef.current = segIdx;
          journalAudio.playWheelTick();
          if (pointerRef.current) {
            gsap.fromTo(
              pointerRef.current,
              { rotate: -22 },
              { rotate: 0, duration: 0.16, ease: 'back.out(2.5)' }
            );
          }
        }
      },
      onComplete: () => {
        setChosenTheme(chosen);
        prepareDiscovery(chosen, nextSpin);
        setSpinning(false);
        journalAudio.playSparkle(winningIndex);
        spawnBurstParticles(chosen.wheelHex);
        window.setTimeout(() => {
          setView('ocean');
        }, 900);
      },
    });
  };

  const handleOpenBottle = () => {
    if (bottleStage !== 'ashore') return;
    journalAudio.playBottlePop();
    setBottleStage('uncorking');
  };

  const handleUncorkComplete = () => {
    journalAudio.playSparkle(4);
    setBottleStage('revealed');
    setView('message');
  };

  const handleSaveToCollection = () => {
    if (!discovery || discovery.kind === 'blank') return;
    if (collection.some((entry) => entry.id === discovery.id)) return;

    journalAudio.playSparkle(2);
    const nextEntry: CollectedBottleEntry = {
      id: discovery.id,
      kind: discovery.kind,
      text: discovery.text,
      authorLine: discovery.authorLine,
      labelHeader: discovery.labelHeader,
      bottleId: chosenTheme.id,
      bottleName: chosenTheme.bottleName,
      bottleColorLabel: chosenTheme.label,
      glassHex: chosenTheme.bottleGlassHex,
      savedAt: new Date().toISOString(),
    };
    setCollection((prev) => [nextEntry, ...prev]);
  };

  const handleResetToWheel = () => {
    journalAudio.playPageTurn();
    setBottleStage('ashore');
    setView('wheel');
  };

  const isAlreadySaved =
    Boolean(discovery) && collection.some((entry) => entry.id === discovery?.id);

  const sliceDeg = 360 / OCEAN_WHEEL_THEMES.length; // 30deg
  const polarToCart = (cx: number, cy: number, r: number, deg: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const words = localizedDiscovery ? localizedDiscovery.text.split(' ') : [];
  const chosenAzTheme = AZ_WHEEL_THEMES[chosenTheme.id];
  const displayBottleName = isAz && chosenAzTheme ? chosenAzTheme.bottleName : chosenTheme.bottleName;
  const displayBottleDetail =
    isAz && chosenAzTheme ? chosenAzTheme.bottleDetail : chosenTheme.bottleDetail;

  return (
    <div className="journal-chapter-page space-y-8">
      {/* Chapter Header Bar */}
      <div className="journal-chapter-header flex flex-wrap items-baseline justify-between gap-3 border-b border-dashed border-[#d9b3c3] pb-3">
        <div>
          <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz ? 'Fəsil 05 · İnteraktiv Hekayə' : 'Chapter 05 · Interactive Story'}
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)] sm:text-4xl">
            {isAz ? 'Okean Xatırlayır' : 'The Ocean Remembers'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SignatureButterfly
            size="sm"
            hiddenThought={
              isAz
                ? 'Okean ümidlə göndərilən heç bir şüşəni unutmur ✦'
                : 'The ocean never forgets a bottle sent with hope ✦'
            }
          />
          <button
            type="button"
            onClick={() => {
              journalAudio.playPageTurn();
              setView(view === 'shelf' ? 'wheel' : 'shelf');
            }}
            className="font-hand border border-[#d6b2c2] bg-[#fff9f5] px-3.5 py-1 text-lg text-[var(--rose-accent)] shadow-xs transition hover:border-[var(--rose-accent)] cursor-pointer"
          >
            {isAz
              ? view === 'shelf'
                ? '← Çarxa qayıt'
                : `Topladığım mesajlar (${collection.length})`
              : view === 'shelf'
                ? '← Return to wheel'
                : `My collected messages (${collection.length})`}
          </button>
        </div>
      </div>

      {/* SCENE 01 — GLOSSY DIMENSIONAL 12-COLOR MARINER'S WHEEL */}
      {view === 'wheel' && (
        <div className="paper-vellum relative flex flex-col items-center border border-[#dfc1a5] p-6 text-center shadow-sm sm:p-8">
          <p className="font-display max-w-xl text-xl italic text-[var(--ink-plum)] sm:text-2xl">
            {isAz
              ? 'Dəniz bu gecəyə hansı sözlərin aid olduğunu xatırlayır.'
              : 'The sea remembers what words belong to tonight.'}
          </p>
          <p className="font-hand mt-1 mb-6 text-xl text-[var(--ink-soft)]">
            {isAz
              ? 'Sahilə rəngli şüşə qab çağırmaq üçün on iki rəngli minalanmış çarxı fırlat...'
              : 'Spin the twelve-color enameled wheel to summon a tinted glass bottle ashore...'}
          </p>

          <div className="relative flex items-center justify-center">
            {/* Reactive Brass & Pearl Clapper Pointer */}
            <div
              ref={pointerRef}
              aria-hidden="true"
              className="absolute -top-5 z-30 origin-top drop-shadow-[0_6px_8px_rgba(40,18,28,0.35)]"
            >
              <svg viewBox="0 0 40 52" className="h-12 w-10">
                <circle cx="20" cy="11" r="8.5" fill="#c7924e" stroke="#5f3b18" strokeWidth="1.8" />
                <circle cx="20" cy="11" r="3.5" fill="#fff6e3" />
                <path
                  d="M12 14 L20 47 L28 14 Z"
                  fill="#9b2f58"
                  stroke="#fff8f0"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            {/* Subtle Luminous Celebration Sparks on Stop */}
            {particles.map((pt) => (
              <span
                key={pt.id}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-2.5 w-2.5 rounded-full transition-all duration-700"
                style={{
                  backgroundColor: pt.color,
                  boxShadow: `0 0 10px ${pt.color}`,
                  transform: `translate(${pt.tx}px, ${pt.ty}px)`,
                  opacity: 0.9,
                }}
              />
            ))}

            <svg
              ref={wheelRef}
              viewBox="0 0 340 340"
              className="h-72 w-72 drop-shadow-[0_22px_36px_rgba(46,16,32,0.3)] sm:h-92 sm:w-92"
              aria-label="Twelve-color glossy wheel for The Ocean Remembers"
            >
              <defs>
                <linearGradient id="brassRimDeep" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f5dca8" />
                  <stop offset="48%" stopColor="#bd8746" />
                  <stop offset="100%" stopColor="#774d1e" />
                </linearGradient>
                <radialGradient id="wheelSpecDome" cx="34%" cy="28%" r="68%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
                  <stop offset="42%" stopColor="#ffffff" stopOpacity="0.14" />
                  <stop offset="88%" stopColor="#26101c" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#26101c" stopOpacity="0.22" />
                </radialGradient>
                <radialGradient id="centerRoseCabochon" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fff3f7" />
                  <stop offset="55%" stopColor="#e8b8cb" />
                  <stop offset="100%" stopColor="#a64b6d" />
                </radialGradient>
                {OCEAN_WHEEL_THEMES.map((theme) => (
                  <radialGradient
                    key={`grad-${theme.id}`}
                    id={`enamel-${theme.id}`}
                    cx="50%"
                    cy="50%"
                    r="58%"
                  >
                    <stop offset="12%" stopColor={theme.wheelHighlightHex} />
                    <stop offset="100%" stopColor={theme.wheelHex} />
                  </radialGradient>
                ))}
              </defs>

              {/* Outer Engraved Brass Frame */}
              <circle cx="170" cy="170" r="165" fill="url(#brassRimDeep)" />
              <circle cx="170" cy="170" r="154" fill="#fff8f4" stroke="#99682e" strokeWidth="1" />

              {OCEAN_WHEEL_THEMES.map((theme, idx) => {
                const start = idx * sliceDeg;
                const end = start + sliceDeg;
                const p1 = polarToCart(170, 170, 150, end);
                const p2 = polarToCart(170, 170, 150, start);
                const mid = start + sliceDeg / 2;
                const labelPos = polarToCart(170, 170, 104, mid);
                const studPos = polarToCart(170, 170, 159, start);
                const azTheme = AZ_WHEEL_THEMES[theme.id];
                const wedgeLabel = isAz && azTheme ? azTheme.label : theme.label;

                return (
                  <g key={theme.id}>
                    <path
                      d={`M170,170 L${p1.x},${p1.y} A150,150 0 0,0 ${p2.x},${p2.y} Z`}
                      fill={`url(#enamel-${theme.id})`}
                      stroke="#fff9f5"
                      strokeWidth="1.8"
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      fill={theme.textOnWheel}
                      fontSize={isAz ? '8.8' : '10.2'}
                      fontWeight="700"
                      letterSpacing="0.02em"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${mid - 90}, ${labelPos.x}, ${labelPos.y})`}
                    >
                      {wedgeLabel}
                    </text>
                    {/* Pearlescent Brass Rim Stud */}
                    <circle
                      cx={studPos.x}
                      cy={studPos.y}
                      r="3.4"
                      fill="#fff6e3"
                      stroke="#7a5122"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}

              {/* Delicate Filigree Ring & Glass Gloss Dome */}
              <circle
                cx="170"
                cy="170"
                r="146"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="3 4"
                pointerEvents="none"
              />
              <circle cx="170" cy="170" r="150" fill="url(#wheelSpecDome)" pointerEvents="none" />

              {/* Decorative Celestial Compass Medallion Centerpiece */}
              <circle
                cx="170"
                cy="170"
                r="34"
                fill="url(#brassRimDeep)"
                stroke="#fff8ef"
                strokeWidth="2"
              />
              <circle cx="170" cy="170" r="27" fill="url(#centerRoseCabochon)" />
              <path
                d="M170 147 L174.5 165.5 L193 170 L174.5 174.5 L170 193 L165.5 174.5 L147 170 L165.5 165.5 Z"
                fill="#fff9f3"
                stroke="#854b5f"
                strokeWidth="0.9"
              />
              <circle cx="170" cy="170" r="4.2" fill="#d9b563" stroke="#6d471d" strokeWidth="1" />
            </svg>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSpin}
              disabled={spinning}
              className="bg-[var(--rose-accent)] px-8 py-2.5 text-xs font-semibold tracking-wider text-white shadow-md transition hover:bg-[var(--cover-burgundy)] disabled:opacity-60 cursor-pointer"
            >
              {isAz
                ? spinning
                  ? 'Dalğaları dinləyirik...'
                  : 'ÇARXI FIRLAT'
                : spinning
                  ? 'Listening to the tide...'
                  : 'SPIN THE WHEEL'}
            </button>

            <button
              type="button"
              onClick={() => {
                journalAudio.playPageTurn();
                setView('shelf');
              }}
              className="border border-[#d5aebf] bg-[#fffaf7] px-5 py-2.5 text-xs font-semibold text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] cursor-pointer"
            >
              {isAz
                ? `Topladığım mesajlar (${collection.length})`
                : `My collected messages (${collection.length})`}
            </button>
          </div>
        </div>
      )}

      {/* SCENE 02 & 03 — THREE.JS OCEAN + SCULPTED BOTTLE + UNFOLDING LETTER */}
      {(view === 'ocean' || view === 'message') && (
        <div className="relative min-h-[450px] overflow-hidden border-4 border-[#fffdf9] bg-[#16203d] shadow-xl sm:min-h-[500px]">
          <div className="h-[450px] w-full sm:h-[500px]">
            <OceanScene3D
              theme={chosenTheme}
              stage={bottleStage}
              onClickBottle={handleOpenBottle}
              onUncorkComplete={handleUncorkComplete}
            />
          </div>

          {/* Ocean Shoreline Overlay Prompt (Before Uncorking) */}
          {view === 'ocean' && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between p-5 text-center">
              <div className="pointer-events-auto border border-[#e3c9d4]/80 bg-[#fffaf7]/92 px-5 py-2 shadow-md backdrop-blur-xs">
                <div className="font-display text-lg font-semibold text-[var(--ink-plum)]">
                  {isAz ? (
                    <>
                      Sahilə bir{' '}
                      <span style={{ color: chosenTheme.bottleGlassHex }}>
                        {displayBottleName}
                      </span>{' '}
                      çıxdı
                    </>
                  ) : (
                    <>
                      A{' '}
                      <span style={{ color: chosenTheme.bottleGlassHex }}>
                        {displayBottleName}
                      </span>{' '}
                      has washed ashore
                    </>
                  )}
                </div>
                <div className="font-hand text-base text-[var(--ink-soft)]">
                  {displayBottleDetail}
                </div>
              </div>

              <div className="pointer-events-auto pb-1">
                {bottleStage === 'ashore' ? (
                  <button
                    type="button"
                    onClick={handleOpenBottle}
                    className="font-hand border border-[#e6c79c] bg-[#fffdf7]/95 px-6 py-2 text-2xl text-[var(--ink-plum)] shadow-lg transition hover:scale-105 hover:border-[var(--rose-accent)] cursor-pointer"
                  >
                    {isAz
                      ? 'Qabı açmaq və oxumaq üçün kliklə ♡'
                      : 'Click the bottle to uncork & read ♡'}
                  </button>
                ) : (
                  <div className="font-hand border border-[#e6c79c] bg-[#fffdf7]/95 px-5 py-1.5 text-xl text-[var(--rose-accent)] shadow">
                    {isAz
                      ? 'Şüşənin mantarı açılır və məktub çıxarılır...'
                      : 'Uncorking the bottle & drawing out the letter...'}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Smooth Unfolding Aged Paper Letter Overlay */}
          {view === 'message' && discovery && localizedDiscovery && (
            <div className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto bg-[#14172b]/58 p-4 backdrop-blur-[2px]">
              <div className="torn-paper-edge paper-vellum relative max-w-xl border-2 border-[#dfc095] p-6 text-center shadow-2xl animate-letter-unfold sm:p-8">
                {/* Tiny Bottle Emblem & Whisper Line */}
                <div className="flex flex-col items-center">
                  <MiniatureBottleSvg theme={chosenTheme} className="h-12 w-8 opacity-90" />
                  <span
                    className="font-mono-num mt-1 text-[10px] font-semibold uppercase tracking-widest"
                    style={{ color: chosenTheme.bottleGlassHex }}
                  >
                    {displayBottleName}
                  </span>
                </div>

                {/* Required Header Line */}
                {discovery.kind !== 'blank' && (
                  <p className="font-hand mt-3 text-2xl text-[var(--rose-accent)]">
                    {localizedDiscovery.labelHeader}
                  </p>
                )}

                {/* Gradual Ink / Handwriting Text Reveal */}
                <blockquote className="mt-3">
                  <p className="font-display text-xl italic leading-relaxed text-[#2d1722] sm:text-2xl">
                    {discovery.kind !== 'blank' && <>&ldquo;</>}
                    {words.map((word, idx) => (
                      <span
                        key={`${discovery.id}-${isAz ? 'az' : 'en'}-w-${idx}`}
                        className="inline-block transition-opacity duration-300"
                        style={{ opacity: idx < revealedCount ? 1 : 0 }}
                      >
                        {word}
                        {idx < words.length - 1 ? '\u00A0' : ''}
                      </span>
                    ))}
                    {discovery.kind !== 'blank' && <>&rdquo;</>}
                  </p>
                </blockquote>

                {/* Author Attribution Below Quotation in Refined Smaller Typography */}
                {localizedDiscovery.authorLine && (
                  <p
                    className="mt-4 font-display text-sm tracking-wide text-[var(--ink-soft)] transition-opacity duration-500 sm:text-base"
                    style={{ opacity: showAuthor ? 1 : 0 }}
                  >
                    — {localizedDiscovery.authorLine}
                  </p>
                )}

                {discovery.isPlaceholderNote && (
                  <p className="mt-2 text-[11px] text-[var(--ink-soft)]">
                    {isAz ? (
                      <>
                        Redaktə edilə bilən şəxsi qeyd:{' '}
                        <code className="bg-[#f3e1c7] px-1">src/data/bottleQuotes.js</code>
                      </>
                    ) : (
                      <>
                        Editable personal slot in{' '}
                        <code className="bg-[#f3e1c7] px-1">src/data/bottleQuotes.js</code>
                      </>
                    )}
                  </p>
                )}

                {/* Required Interaction Buttons */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 border-t border-dashed border-[#d8ba95] pt-4">
                  {discovery.kind === 'blank' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          journalAudio.playSparkle(5);
                          onOpenSecretMessage?.();
                        }}
                        className="font-hand bg-[var(--rose-accent)] px-6 py-2 text-xl text-white shadow transition hover:bg-[var(--cover-burgundy)] cursor-pointer"
                      >
                        {isAz ? 'Məktub yaz ♡' : 'Leave a message ♡'}
                      </button>
                      <button
                        type="button"
                        onClick={handleResetToWheel}
                        className="font-hand border border-[#d6b2c2] bg-[#fffaf7] px-4 py-1.5 text-lg text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] cursor-pointer"
                      >
                        {isAz ? 'Başqa məktub oxu' : 'Read another letter'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          journalAudio.playPageTurn();
                          setView('shelf');
                        }}
                        className="font-hand border border-[#d6b2c2] bg-[#fffaf7] px-4 py-1.5 text-lg text-[var(--ink-soft)] transition hover:border-[var(--rose-accent)] cursor-pointer"
                      >
                        {isAz ? 'Topladığım mesajlar' : 'My collected messages'}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleResetToWheel}
                        className="font-hand bg-[var(--rose-accent)] px-5 py-1.5 text-lg text-white shadow transition hover:bg-[var(--cover-burgundy)] cursor-pointer"
                      >
                        {isAz ? 'Başqa məktub oxu' : 'Read another letter'}
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveToCollection}
                        disabled={isAlreadySaved}
                        className={`font-hand border px-5 py-1.5 text-lg transition cursor-pointer ${
                          isAlreadySaved
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800 cursor-default'
                            : 'border-[#c89260] bg-[#fff7eb] text-[var(--ink-plum)] hover:border-[var(--rose-accent)]'
                        }`}
                      >
                        {isAz
                          ? isAlreadySaved
                            ? 'Kolleksiyamda saxlanıldı ✓'
                            : 'Kolleksiyama yadda saxla'
                          : isAlreadySaved
                            ? 'Saved to my collection ✓'
                            : 'Save to my collection'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          journalAudio.playPageTurn();
                          setView('shelf');
                        }}
                        className="font-hand border border-[#d6b2c2] bg-[#fffaf7] px-5 py-1.5 text-lg text-[var(--ink-soft)] transition hover:border-[var(--rose-accent)] cursor-pointer"
                      >
                        {isAz
                          ? `Topladığım mesajlar (${collection.length})`
                          : `My collected messages (${collection.length})`}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          SCENE 04 — "THE OCEAN REMEMBERS" LITERARY KEEPSAKE SHELF
         ===================================================================== */}
      {view === 'shelf' && (
        <KeepsakeBottleShelf
          collection={collection}
          totalAvailableCount={BOTTLE_QUOTES.length + NAILA_PERSONAL_THOUGHTS.length}
          onBackToWheel={handleResetToWheel}
          onClearCollection={() => {
            journalAudio.playPageTurn();
            setCollection([]);
          }}
        />
      )}
    </div>
  );
};
