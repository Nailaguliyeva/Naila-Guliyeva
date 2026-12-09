import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE, SCENE_ASSETS } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_PROFILE, AZ_TRANSITION_DETAIL_WORD } from '../../../i18n/azData';
import { SignatureButterfly } from '../SignatureButterfly';
import { TransitionCanvasFX } from './TransitionCanvasFX';
import { InfiniteJournalCorridor3D } from '../universe/InfiniteJournalCorridor3D';
import { LiquidGlassSurface } from '../universe/LiquidGlassSurface';
import type { ActiveTransitionPlan } from './transitionTypes';

interface CinematicTransitionStageProps {
  plan: ActiveTransitionPlan | null;
  onSwapChapter: () => void;
  onFinish: () => void;
  onSkip: () => void;
}

export const CinematicTransitionStage: React.FC<CinematicTransitionStageProps> = ({
  plan,
  onSwapChapter,
  onFinish,
  onSkip,
}) => {
  const { isAz } = useLanguage();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const titleCardRef = useRef<HTMLDivElement | null>(null);
  const butterflyRef = useRef<HTMLDivElement | null>(null);
  const polaroidRef = useRef<HTMLDivElement | null>(null);
  const giantPageRef = useRef<HTMLDivElement | null>(null);
  const giantBookShellRef = useRef<HTMLDivElement | null>(null);
  const windowFrameRef = useRef<HTMLDivElement | null>(null);
  const curtainLRef = useRef<HTMLDivElement | null>(null);
  const curtainRRef = useRef<HTMLDivElement | null>(null);
  const clockHandMinRef = useRef<SVGLineElement | null>(null);
  const clockHandHourRef = useRef<SVGLineElement | null>(null);
  const clockShellRef = useRef<HTMLDivElement | null>(null);
  const detailWordRef = useRef<HTMLDivElement | null>(null);
  const inkDropRef = useRef<HTMLDivElement | null>(null);
  const waterWaveRef = useRef<HTMLDivElement | null>(null);
  const glassVeilRef = useRef<HTMLDivElement | null>(null);
  const glassTurbRef = useRef<SVGFETurbulenceElement | null>(null);
  const glassDispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const goldenLayerRef = useRef<HTMLDivElement | null>(null);
  const cloudBackRef = useRef<HTMLDivElement | null>(null);
  const cloudFrontRef = useRef<HTMLDivElement | null>(null);

  const swappedRef = useRef(false);
  const onSwapRef = useRef(onSwapChapter);
  const onFinishRef = useRef(onFinish);
  onSwapRef.current = onSwapChapter;
  onFinishRef.current = onFinish;

  useEffect(() => {
    if (!plan) return;
    swappedRef.current = false;

    // Trigger tasteful optional transition audio cues (strictly muted unless sound enabled)
    if (plan.kind === 'journal-alive') journalAudio.playLivingPages();
    else if (plan.kind === 'butterfly-journey' || plan.kind === 'stardust-explosion')
      journalAudio.playSparkle(3);
    else if (plan.kind === 'ink-bloom') journalAudio.playInkBloom();
    else if (plan.kind === 'underwater-passage') journalAudio.playWaterGlide();
    else if (plan.kind === 'magical-clock') journalAudio.playClockChime();
    else journalAudio.playPageTurn();

    const totalSec = plan.durationMs / 1000;
    const swapSec = plan.swapAtMs / 1000;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (!swappedRef.current) {
            swappedRef.current = true;
            onSwapRef.current();
          }
          onFinishRef.current();
        },
      });

      // Midpoint chapter swap right at peak transition veil
      tl.call(
        () => {
          if (!swappedRef.current) {
            swappedRef.current = true;
            onSwapRef.current();
          }
        },
        [],
        swapSec
      );

      // Gentle backdrop fade in/out across every transition
      if (backdropRef.current) {
        tl.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: totalSec * 0.34, ease: 'power2.out' },
          0
        ).to(
          backdropRef.current,
          { opacity: 0, duration: totalSec * 0.34, ease: 'power2.inOut' },
          totalSec * 0.66
        );
      }

      // Subtle floating destination title card (except stardust where canvas spells title directly)
      if (titleCardRef.current && plan.kind !== 'stardust-explosion') {
        tl.fromTo(
          titleCardRef.current,
          { opacity: 0, y: 16, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: 'power3.out' },
          swapSec * 0.62
        ).to(
          titleCardRef.current,
          { opacity: 0, y: -12, scale: 1.03, duration: 0.34, ease: 'power2.in' },
          totalSec * 0.7
        );
      }

      // Specific directed choreography per transition kind
      if (plan.kind === 'journal-alive') {
        const scraps = rootRef.current?.querySelectorAll('.alive-scrap');
        if (scraps?.length) {
          tl.fromTo(
            scraps,
            {
              opacity: 0,
              y: 45,
              scale: 0.72,
              rotation: () => gsap.utils.random(-14, 14),
            },
            {
              opacity: 1,
              y: () => gsap.utils.random(-95, -20),
              x: () => gsap.utils.random(-90, 90),
              scale: 1.06,
              rotation: () => gsap.utils.random(-22, 22),
              stagger: 0.045,
              duration: totalSec * 0.48,
              ease: 'power2.out',
            },
            0.03
          ).to(
            scraps,
            {
              opacity: 0,
              y: -140,
              scale: 0.85,
              stagger: 0.03,
              duration: totalSec * 0.38,
              ease: 'power2.in',
            },
            totalSec * 0.6
          );
        }
      } else if (plan.kind === 'butterfly-journey' && butterflyRef.current) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        tl.fromTo(
          butterflyRef.current,
          { x: -w * 0.42, y: h * 0.24, scale: 0.8, rotation: -18, opacity: 0 },
          {
            x: 0,
            y: -h * 0.08,
            scale: 1.45,
            rotation: 6,
            opacity: 1,
            duration: totalSec * 0.52,
            ease: 'power2.inOut',
          },
          0
        ).to(
          butterflyRef.current,
          {
            x: w * 0.38,
            y: -h * 0.26,
            scale: 0.95,
            rotation: 16,
            opacity: 0,
            duration: totalSec * 0.46,
            ease: 'power2.in',
          },
          totalSec * 0.52
        );
      } else if (plan.kind === 'polaroid-journey' && polaroidRef.current) {
        tl.fromTo(
          polaroidRef.current,
          { scale: 0.34, rotation: -9, opacity: 0, y: 60 },
          { scale: 1.0, rotation: 0, opacity: 1, y: 0, duration: totalSec * 0.46, ease: 'power3.out' },
          0
        ).to(
          polaroidRef.current,
          { scale: 2.9, opacity: 0, duration: totalSec * 0.5, ease: 'power2.in' },
          totalSec * 0.5
        );
      } else if (plan.kind === 'cloud-fall') {
        if (cloudBackRef.current) {
          tl.fromTo(
            cloudBackRef.current,
            { yPercent: 35, scale: 0.94, opacity: 0 },
            { yPercent: -25, scale: 1.18, opacity: 1, duration: totalSec * 0.6, ease: 'sine.inOut' },
            0
          ).to(
            cloudBackRef.current,
            { yPercent: -85, scale: 1.35, opacity: 0, duration: totalSec * 0.4, ease: 'power2.in' },
            totalSec * 0.6
          );
        }
        if (cloudFrontRef.current) {
          tl.fromTo(
            cloudFrontRef.current,
            { yPercent: 55, scale: 0.9, opacity: 0 },
            { yPercent: -15, scale: 1.22, opacity: 0.95, duration: totalSec * 0.55, ease: 'power2.out' },
            0.08
          ).to(
            cloudFrontRef.current,
            { yPercent: -105, scale: 1.48, opacity: 0, duration: totalSec * 0.4, ease: 'power2.in' },
            totalSec * 0.58
          );
        }
      } else if (plan.kind === 'giant-book') {
        if (giantBookShellRef.current) {
          tl.fromTo(
            giantBookShellRef.current,
            { scale: 0.72, rotateX: 16, opacity: 0 },
            { scale: 1.0, rotateX: 4, opacity: 1, duration: totalSec * 0.34, ease: 'power3.out' },
            0
          ).to(
            giantBookShellRef.current,
            { scale: 1.18, opacity: 0, duration: totalSec * 0.32, ease: 'power2.inOut' },
            totalSec * 0.68
          );
        }
        if (giantPageRef.current) {
          tl.fromTo(
            giantPageRef.current,
            { rotateY: 0 },
            { rotateY: -178, duration: totalSec * 0.62, ease: 'power2.inOut' },
            totalSec * 0.2
          );
        }
      } else if (plan.kind === 'ink-bloom' && inkDropRef.current) {
        tl.fromTo(
          inkDropRef.current,
          { y: -140, scale: 0.7, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.26, ease: 'power2.in' },
          0
        ).to(
          inkDropRef.current,
          { scale: 9, opacity: 0, duration: 0.48, ease: 'power3.out' },
          0.24
        );
      } else if (plan.kind === 'underwater-passage' && waterWaveRef.current) {
        tl.fromTo(
          waterWaveRef.current,
          { yPercent: 100, opacity: 0.6 },
          { yPercent: 0, opacity: 1, duration: totalSec * 0.48, ease: 'power2.out' },
          0
        ).to(
          waterWaveRef.current,
          { yPercent: -18, opacity: 0, duration: totalSec * 0.42, ease: 'power2.inOut' },
          totalSec * 0.58
        );
      } else if (plan.kind === 'liquid-glass') {
        if (glassVeilRef.current) {
          tl.fromTo(
            glassVeilRef.current,
            { opacity: 0, scale: 1.03 },
            { opacity: 1, scale: 1, duration: totalSec * 0.42, ease: 'sine.out' },
            0
          ).to(
            glassVeilRef.current,
            { opacity: 0, scale: 1.06, duration: totalSec * 0.44, ease: 'sine.inOut' },
            totalSec * 0.56
          );
        }
        const waveState = { disp: 0, freq: 0.012 };
        tl.to(
          waveState,
          {
            disp: 42,
            freq: 0.026,
            duration: totalSec * 0.48,
            ease: 'sine.inOut',
            onUpdate: () => {
              glassDispRef.current?.setAttribute('scale', waveState.disp.toFixed(1));
              glassTurbRef.current?.setAttribute(
                'baseFrequency',
                `${waveState.freq.toFixed(4)} ${(waveState.freq * 1.4).toFixed(4)}`
              );
            },
          },
          0
        ).to(
          waveState,
          {
            disp: 0,
            freq: 0.008,
            duration: totalSec * 0.5,
            ease: 'sine.out',
            onUpdate: () => {
              glassDispRef.current?.setAttribute('scale', waveState.disp.toFixed(1));
            },
          },
          totalSec * 0.48
        );
      } else if (plan.kind === 'window-world') {
        if (windowFrameRef.current) {
          tl.fromTo(
            windowFrameRef.current,
            { scale: 0.72, opacity: 0 },
            { scale: 1.04, opacity: 1, duration: totalSec * 0.44, ease: 'power2.out' },
            0
          ).to(
            windowFrameRef.current,
            { scale: 2.85, opacity: 0, duration: totalSec * 0.52, ease: 'power2.in' },
            totalSec * 0.48
          );
        }
        if (curtainLRef.current && curtainRRef.current) {
          tl.fromTo(
            curtainLRef.current,
            { xPercent: 0, skewX: 0 },
            { xPercent: -48, skewX: -8, duration: totalSec * 0.68, ease: 'sine.inOut' },
            0.1
          );
          tl.fromTo(
            curtainRRef.current,
            { xPercent: 0, skewX: 0 },
            { xPercent: 48, skewX: 8, duration: totalSec * 0.68, ease: 'sine.inOut' },
            0.1
          );
        }
      } else if (plan.kind === 'golden-hour' && goldenLayerRef.current) {
        tl.fromTo(
          goldenLayerRef.current,
          { opacity: 0, filter: 'brightness(0.45)' },
          { opacity: 1, filter: 'brightness(1.12)', duration: totalSec * 0.52, ease: 'sine.inOut' },
          0
        ).to(
          goldenLayerRef.current,
          { opacity: 0, duration: totalSec * 0.42, ease: 'power2.out' },
          totalSec * 0.58
        );
      } else if (plan.kind === 'detail-zoom' && detailWordRef.current) {
        tl.fromTo(
          detailWordRef.current,
          { scale: 0.55, opacity: 0 },
          { scale: 1.28, opacity: 1, duration: totalSec * 0.44, ease: 'power2.out' },
          0
        ).to(
          detailWordRef.current,
          { scale: 10.5, opacity: 0, duration: totalSec * 0.54, ease: 'power2.in' },
          totalSec * 0.44
        );
      } else if (plan.kind === 'magical-clock') {
        if (clockShellRef.current) {
          tl.fromTo(
            clockShellRef.current,
            { scale: 0.68, opacity: 0, rotation: -10 },
            { scale: 1, opacity: 1, rotation: 0, duration: totalSec * 0.36, ease: 'back.out(1.4)' },
            0
          ).to(
            clockShellRef.current,
            { scale: 1.24, opacity: 0, duration: totalSec * 0.34, ease: 'power2.in' },
            totalSec * 0.66
          );
        }
        if (clockHandMinRef.current) {
          tl.fromTo(
            clockHandMinRef.current,
            { rotation: 0, svgOrigin: '70 70' },
            { rotation: 360, duration: totalSec * 0.64, ease: 'power2.inOut' },
            0.12
          );
        }
        if (clockHandHourRef.current) {
          tl.fromTo(
            clockHandHourRef.current,
            { rotation: 210, svgOrigin: '70 70' },
            { rotation: 280, duration: totalSec * 0.64, ease: 'power2.inOut' },
            0.12
          );
        }
      }
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [plan]);

  if (!plan) return null;

  const backdropPalette: Record<ActiveTransitionPlan['kind'], string> = {
    'journal-alive': 'from-[#fceef4]/88 via-[#f6dbe6]/82 to-[#ebd1dc]/88',
    'butterfly-journey': 'from-[#fdf3f6]/88 via-[#fae3ec]/84 to-[#f3d4e1]/88',
    'polaroid-journey': 'from-[#f8ebe4]/86 via-[#eed7d0]/84 to-[#e2c2cb]/88',
    'cloud-fall': 'from-[#f8e7f1]/88 via-[#e9d8ef]/86 to-[#ffe8e0]/88',
    'giant-book': 'from-[#42192b]/72 via-[#6c2b47]/64 to-[#381424]/74',
    'ink-bloom': 'from-[#f9f0ea]/84 via-[#2b3759]/68 to-[#172844]/76',
    'underwater-passage': 'from-[#1a526e]/72 via-[#2b7a8c]/68 to-[#f4cedc]/74',
    'liquid-glass': 'from-[#f9e5f1]/72 via-[#d6d0f4]/68 to-[#cce8f8]/72',
    'stardust-explosion': 'from-[#1b1228]/84 via-[#341c3d]/82 to-[#20132a]/86',
    'window-world': 'from-[#f7e7e0]/84 via-[#edd1d8]/82 to-[#dfc0ce]/86',
    'golden-hour': 'from-[#221936]/80 via-[#b86e75]/76 to-[#f6c88a]/82',
    'detail-zoom': 'from-[#1c1028]/86 via-[#4d1e42]/84 to-[#22112a]/86',
    'magical-clock': 'from-[#28182a]/82 via-[#6c3d58]/76 to-[#d9a66b]/78',
  };

  return (
    <div
      ref={rootRef}
      aria-live="polite"
      aria-label={`Navigating to ${plan.targetTitle}`}
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden"
    >
      {/* Inline SVG Displacement Filter for Liquid Glass Ripples */}
      {plan.kind === 'liquid-glass' && (
        <svg className="absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id="naila-liquid-glass">
              <feTurbulence
                ref={glassTurbRef}
                type="fractalNoise"
                baseFrequency="0.015 0.022"
                numOctaves="2"
                result="noise"
              />
              <feDisplacementMap
                ref={glassDispRef}
                in="SourceGraphic"
                in2="noise"
                scale="24"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Atmospheric Transition Backdrop (no backdrop-filter over WebGL canvas) */}
      <div
        ref={backdropRef}
        className={`absolute inset-0 bg-gradient-to-br ${backdropPalette[plan.kind]}`}
      />

      {/* Experience 01 & 12: Continuous 3D Infinite Journal Page Corridor */}
      {(plan.kind === 'journal-alive' ||
        plan.kind === 'giant-book' ||
        plan.kind === 'window-world' ||
        plan.kind === 'detail-zoom') && (
        <InfiniteJournalCorridor3D
          active={Boolean(plan)}
          durationMs={plan.durationMs}
          direction={plan.direction}
        />
      )}

      {/* High-DPI Canvas Particles / Ink / Underwater / Stardust Layer */}
      <TransitionCanvasFX
        kind={plan.kind}
        targetTitle={plan.targetTitle}
        durationMs={plan.durationMs}
        active={Boolean(plan)}
      />

      {/* 1. SIGNATURE: THE JOURNAL COMES ALIVE (Lifted Photos, Peeling Stickers, Pressed Flowers, Unraveling Ribbons) */}
      {plan.kind === 'journal-alive' && (
        <div aria-hidden="true" className="relative z-[73] flex h-full w-full items-center justify-center">
          {/* Lifting Taped Polaroid */}
          <div className="alive-scrap absolute top-[22%] left-[18%] w-32 border border-[#e3c7d1] bg-[#fffdf8] p-2 pb-5 shadow-2xl sm:w-40">
            <div className="washi-tape washi-rose mx-auto -mt-4 mb-1.5 h-3.5 w-16" />
            <img
              src={SCENE_ASSETS.pressedFlowers}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </div>

          {/* Lifting Aborad Postcard Fragment */}
          <div className="alive-scrap absolute right-[16%] bottom-[22%] w-36 border border-[#dfc19b] bg-[#fffaf2] p-2 shadow-2xl sm:w-44">
            <div className="washi-tape washi-gold mx-auto -mt-4 mb-1.5 h-3.5 w-16" />
            <img
              src={SCENE_ASSETS.abroadPostcard}
              alt=""
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          {/* Peeling Sticker & Pressed Rose Blossom */}
          <div className="alive-scrap torn-paper-edge paper-vellum absolute top-[18%] right-[24%] border border-[#dfb7c6] px-4 py-2 font-hand text-2xl text-[var(--rose-accent)] shadow-lg">
            {isAz ? '✿ Fəsil Xatirələri ✦' : '✿ Chapter Memories ✦'}
          </div>

          {/* Unraveling Crimson Ribbon */}
          <svg
            viewBox="0 0 260 90"
            className="alive-scrap absolute bottom-[26%] left-[24%] h-20 w-56 drop-shadow-md"
          >
            <path
              d="M12 68 C72 18, 128 84, 186 24 C210 6, 238 22, 248 42"
              fill="none"
              stroke="#9a2b56"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M12 68 C72 18, 128 84, 186 24 C210 6, 238 22, 248 42"
              fill="none"
              stroke="#f3cf98"
              strokeWidth="1.4"
              strokeDasharray="6 6"
            />
          </svg>
        </div>
      )}

      {/* 2. HOME -> ABOUT ME: THE BUTTERFLY JOURNEY */}
      {plan.kind === 'butterfly-journey' && (
        <div ref={butterflyRef} aria-hidden="true" className="relative z-[74]">
          <SignatureButterfly size="lg" />
        </div>
      )}

      {/* 3. ABOUT ME -> PROJECTS: THE POLAROID JOURNEY */}
      {plan.kind === 'polaroid-journey' && (
        <div
          ref={polaroidRef}
          aria-hidden="true"
          className="relative z-[74] w-72 border-2 border-[#e3c7d1] bg-[#fffdf9] p-4 pb-9 shadow-[0_32px_70px_rgba(48,14,28,0.45)] sm:w-88"
        >
          <div className="washi-tape washi-gold mx-auto -mt-6 mb-2 h-4 w-24" />
          <img
            src={PROFILE.portraitSecondary}
            alt=""
            className="aspect-[16/9] w-full border border-[#e7d0c4] object-cover"
          />
          <p className="font-hand mt-3 text-center text-2xl text-[var(--ink-plum)]">
            {isAz ? 'Universitet Layihələrinə Keçid →' : 'Stepping into University Projects →'}
          </p>
        </div>
      )}

      {/* 4. PROJECTS -> HOBBIES: FALLING THROUGH CLOUDS */}
      {plan.kind === 'cloud-fall' && (
        <div aria-hidden="true" className="relative z-[73] h-full w-full overflow-hidden">
          <div
            ref={cloudBackRef}
            className="absolute -inset-x-20 top-1/4 flex justify-around opacity-85"
          >
            <div className="h-52 w-80 rounded-full bg-[#fff9fc]/90 blur-2xl" />
            <div className="mt-10 h-60 w-96 rounded-full bg-[#fce7f0]/90 blur-2xl" />
          </div>
          <div
            ref={cloudFrontRef}
            className="absolute -inset-x-24 bottom-0 flex justify-between opacity-95"
          >
            <div className="h-64 w-96 rounded-full bg-white/95 blur-xl" />
            <div className="h-72 w-[28rem] rounded-full bg-[#fff4f8]/95 blur-xl" />
            <div className="h-60 w-80 rounded-full bg-[#f4eaf8]/95 blur-xl" />
          </div>
        </div>
      )}

      {/* 5. HOBBIES -> BOOKSHELF: THE GIANT BOOK TRANSFORMATION */}
      {plan.kind === 'giant-book' && (
        <div
          ref={giantBookShellRef}
          aria-hidden="true"
          className="journal-perspective relative z-[74] flex h-64 w-[310px] rounded-[18px] border-4 border-[#9b3d60] bg-gradient-to-r from-[#b95779] via-[#9c3e60] to-[#b95779] p-3 shadow-[0_32px_90px_rgba(24,8,14,0.65)] sm:h-80 sm:w-[540px]"
        >
          {/* Left Page */}
          <div className="journal-paper relative flex-1 border-r border-[#cfa9b8] p-5 shadow-inner">
            <div className="font-mono-num text-[10px] uppercase tracking-widest text-[var(--rose-accent)]">
              {isAz ? 'Səhifələr Çevrilir' : 'Turning Pages'}
            </div>
            <div className="font-display mt-4 text-2xl font-semibold text-[var(--ink-plum)] sm:text-3xl">
              {isAz ? AZ_PROFILE.brandTitle : "Naila's Little World"}
            </div>
            <div className="mt-4 h-px w-3/4 bg-[#dfc1cd]" />
            <div className="mt-2 h-px w-1/2 bg-[#dfc1cd]" />
          </div>

          {/* Right Page Underneath */}
          <div className="journal-paper relative flex-1 p-5 shadow-inner">
            <div className="font-hand mt-6 text-2xl text-[var(--rose-accent)] sm:text-3xl">
              {plan.targetTitle} ♡
            </div>
          </div>

          {/* Turning Center Leaf */}
          <div
            ref={giantPageRef}
            style={{ transformOrigin: 'left center' }}
            className="journal-paper absolute top-3 right-3 bottom-3 left-1/2 border-l border-[#cfa9b8] shadow-xl"
          />
        </div>
      )}

      {/* 6. BOOKSHELF -> OCEAN GAME: THE INK TRANSFORMATION */}
      {plan.kind === 'ink-bloom' && (
        <div
          ref={inkDropRef}
          aria-hidden="true"
          className="relative z-[74] h-10 w-10 rounded-full bg-[radial-gradient(circle_at_32%_30%,#5d8fb8,#1d3557_65%,#541c43)] shadow-[0_0_28px_rgba(32,68,112,0.7)]"
        />
      )}

      {/* 7. OCEAN GAME -> SECRET MESSAGE: THE UNDERWATER PASSAGE */}
      {plan.kind === 'underwater-passage' && (
        <div
          ref={waterWaveRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-[73] h-full bg-gradient-to-t from-[#1a526e]/75 via-[#2e8599]/52 to-[#f7d8e4]/35"
        />
      )}

      {/* Experience 03: REALITY DISTORTION WEBGL SHADER LIQUID GLASS */}
      {plan.kind === 'liquid-glass' && (
        <div
          ref={glassVeilRef}
          aria-hidden="true"
          className="absolute inset-0 z-[73]"
        >
          <LiquidGlassSurface className="h-full w-full" intensity={1.5} />
        </div>
      )}

      {/* C. WINDOW TO ANOTHER WORLD */}
      {plan.kind === 'window-world' && (
        <div
          ref={windowFrameRef}
          aria-hidden="true"
          className="relative z-[74] flex h-80 w-64 items-end justify-center overflow-hidden rounded-t-full border-[8px] border-[#7b4d3a] bg-gradient-to-b from-[#fce8ef]/50 via-[#fff7eb]/35 to-transparent shadow-[0_28px_80px_rgba(40,14,26,0.5)] sm:h-[420px] sm:w-80"
        >
          {/* Wooden Mullion */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-[#7b4d3a]" />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-1.5 bg-[#7b4d3a]" />
          {/* Gentle Breeze Sheer Curtains */}
          <div
            ref={curtainLRef}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#fff8f4]/92 via-[#fde9f0]/80 to-transparent"
          />
          <div
            ref={curtainRRef}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#fff8f4]/92 via-[#fde9f0]/80 to-transparent"
          />
        </div>
      )}

      {/* D. GOLDEN-HOUR TRANSFORMATION */}
      {plan.kind === 'golden-hour' && (
        <div
          ref={goldenLayerRef}
          aria-hidden="true"
          className="absolute inset-0 z-[73] bg-[radial-gradient(circle_at_72%_25%,rgba(255,222,148,0.8)_0%,rgba(236,158,162,0.55)_45%,rgba(34,20,44,0.65)_100%)]"
        />
      )}

      {/* E. ZOOM INTO A TINY DETAIL */}
      {plan.kind === 'detail-zoom' && (
        <div
          ref={detailWordRef}
          aria-hidden="true"
          className="font-hand relative z-[74] text-6xl font-bold text-[#ffe6c4] drop-shadow-[0_0_28px_rgba(244,168,196,0.95)] sm:text-7xl"
        >
          {isAz ? AZ_TRANSITION_DETAIL_WORD : 'Dreams ♡'}
        </div>
      )}

      {/* F. MAGICAL CLOCK */}
      {plan.kind === 'magical-clock' && (
        <div ref={clockShellRef} aria-hidden="true" className="relative z-[74]">
          <svg viewBox="0 0 140 140" className="h-44 w-44 drop-shadow-[0_18px_40px_rgba(24,8,16,0.55)]">
            <circle cx="70" cy="70" r="60" fill="#fff7ea" stroke="#d5a45c" strokeWidth="6" />
            <circle cx="70" cy="70" r="52" fill="none" stroke="#c89248" strokeWidth="1.4" strokeDasharray="3 4" />
            <circle cx="70" cy="18" r="2.2" fill="#8b2f55" />
            <circle cx="122" cy="70" r="2.2" fill="#8b2f55" />
            <circle cx="70" cy="122" r="2.2" fill="#8b2f55" />
            <circle cx="18" cy="70" r="2.2" fill="#8b2f55" />
            <line
              ref={clockHandHourRef}
              x1="70"
              y1="70"
              x2="70"
              y2="42"
              stroke="#4a2034"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <line
              ref={clockHandMinRef}
              x1="70"
              y1="70"
              x2="70"
              y2="28"
              stroke="#a63460"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="70" cy="70" r="4.5" fill="#d5a45c" />
          </svg>
        </div>
      )}

      {/* Subtle Floating Destination Caption */}
      {plan.kind !== 'stardust-explosion' && (
        <div
          ref={titleCardRef}
          aria-hidden="true"
          className="torn-paper-edge paper-vellum pointer-events-none absolute bottom-16 z-[75] border border-[#dfc19b] px-6 py-2.5 text-center shadow-xl"
        >
          <div className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
            {plan.targetSubtitle}
          </div>
          <div className="font-display text-2xl font-semibold text-[var(--ink-plum)] sm:text-3xl">
            {plan.targetTitle}
          </div>
        </div>
      )}

      {/* Accessible Non-Blocking Skip Button */}
      <button
        type="button"
        onClick={onSkip}
        className="pointer-events-auto absolute top-5 right-5 z-[76] border border-[#e3c6d4] bg-white/95 px-4 py-1.5 text-xs font-semibold text-[var(--ink-plum)] shadow-md transition hover:border-[var(--rose-accent)] cursor-pointer"
      >
        {isAz ? 'Keçidi ötür →' : 'Skip transition →'}
      </button>
    </div>
  );
};
