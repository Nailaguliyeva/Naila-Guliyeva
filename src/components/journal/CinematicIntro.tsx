import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX, ArrowRight, Globe } from 'lucide-react';
import { SCENE_ASSETS } from '../../data/journalData';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';
import { SignatureButterfly } from './SignatureButterfly';

interface CinematicIntroProps {
  onComplete: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

type IntroScene = 'stars' | 'waking' | 'real' | 'typing';

const WELCOME_TYPED_TEXT_EN =
  'Hi! Welcome to my world... well, um, my website. I hope you enjoy!';
const WELCOME_TYPED_TEXT_AZ =
  'Salam! Dünyama xoş gəlmisiniz... yəni, veb-saytıma. Ümid edirəm bəyənərsiniz!';

// Subtle constellation star coordinates (% across the starry night sky)
const CONSTELLATION_POINTS = [
  { x: 0.16, y: 0.24 },
  { x: 0.22, y: 0.19 },
  { x: 0.28, y: 0.23 },
  { x: 0.34, y: 0.17 },
  { x: 0.39, y: 0.22 },
];

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onComplete,
  isMuted,
  onToggleMute,
}) => {
  const { lang, toggleLang, isAz } = useLanguage();
  const [scene, setScene] = useState<IntroScene>('stars');
  const [typedText, setTypedText] = useState('');
  const [audioStarted, setAudioStarted] = useState(false);

  const welcomeTypedText = isAz ? WELCOME_TYPED_TEXT_AZ : WELCOME_TYPED_TEXT_EN;
  const welcomeRef = useRef(welcomeTypedText);
  welcomeRef.current = welcomeTypedText;

  const nightImgRef = useRef<HTMLDivElement | null>(null);
  const morningImgRef = useRef<HTMLDivElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<IntroScene>(scene);
  sceneRef.current = scene;

  // Orchestrate Scene 1 -> Scene 2 -> Scene 3 -> Scene 4
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setScene('typing');
      setTypedText(welcomeRef.current);
      const t = window.setTimeout(onComplete, 2000);
      return () => window.clearTimeout(t);
    }

    // Gentle camera drift looking up at the night sky, then transitioning into morning bedroom
    const ctx = gsap.context(() => {
      if (nightImgRef.current) {
        gsap.fromTo(
          nightImgRef.current,
          { scale: 1.12, yPercent: 2 },
          { scale: 1.0, yPercent: -1.5, duration: 11, ease: 'sine.inOut' }
        );
      }
    });

    const t1 = window.setTimeout(() => {
      setScene('waking');
      journalAudio.playSparkle(1);
      if (morningImgRef.current) {
        gsap.fromTo(
          morningImgRef.current,
          { opacity: 0, scale: 1.07 },
          { opacity: 1, scale: 1.0, duration: 3.2, ease: 'power2.out' }
        );
      }
    }, 5600);

    const t2 = window.setTimeout(() => {
      journalAudio.stopOceanAmbience();
      setScene('real');
      journalAudio.playSparkle(3);
    }, 11500);

    const t3 = window.setTimeout(() => {
      setScene('typing');
    }, 14600);

    return () => {
      ctx.revert();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      journalAudio.stopOceanAmbience();
    };
  }, [onComplete]);

  // Real-time letter-by-letter typing effect in Scene 4
  useEffect(() => {
    if (scene !== 'typing') return;
    let idx = 0;
    const text = welcomeTypedText;
    setTypedText('');

    const interval = window.setInterval(() => {
      idx += 1;
      setTypedText(text.slice(0, idx));
      if (idx % 3 === 0) journalAudio.playTypingTick();
      if (idx >= text.length) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          journalAudio.playPageTurn();
          onComplete();
        }, 1650);
      }
    }, 52);

    return () => window.clearInterval(interval);
  }, [scene, onComplete, welcomeTypedText]);

  // Subtle interactive atmospheric canvas overlay: twinkling stars, faint constellations, water shimmer
  useEffect(() => {
    if (scene !== 'stars' && scene !== 'waking') return;
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sparkles = Array.from({ length: 68 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.62,
      r: 0.7 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.6,
    }));

    const waterGlints = Array.from({ length: 24 }, (_, i) => ({
      y: 0.56 + (i / 24) * 0.22,
      spread: 0.04 + (i / 24) * 0.14,
      phase: Math.random() * Math.PI * 2,
    }));

    let frameId = 0;
    let tick = 0;
    let dawnMix = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      tick += 0.018;
      const targetDawn = sceneRef.current === 'stars' ? 0 : 1;
      dawnMix += (targetDawn - dawnMix) * 0.025;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const nightStrength = Math.max(0, 1 - dawnMix * 1.3);

      if (nightStrength > 0.02) {
        for (const s of sparkles) {
          const alpha =
            (0.2 + 0.65 * (0.5 + 0.5 * Math.sin(tick * s.speed + s.phase))) * nightStrength;
          ctx.fillStyle = `rgba(255, 250, 236, ${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.strokeStyle = `rgba(220, 235, 255, ${0.22 * nightStrength})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        CONSTELLATION_POINTS.forEach((pt, idx) => {
          const px = pt.x * w;
          const py = pt.y * h;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        CONSTELLATION_POINTS.forEach((pt) => {
          ctx.fillStyle = `rgba(255, 245, 224, ${0.8 * nightStrength})`;
          ctx.beginPath();
          ctx.arc(pt.x * w, pt.y * h, 2.2, 0, Math.PI * 2);
          ctx.fill();
        });

        for (const g of waterGlints) {
          const offset = Math.sin(tick * 1.4 + g.phase) * w * 0.012;
          const cx = w * 0.25 + offset;
          const halfLen = w * g.spread * (0.65 + 0.35 * Math.cos(tick + g.phase));
          ctx.strokeStyle = `rgba(255, 247, 228, ${0.19 * nightStrength})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(cx - halfLen, g.y * h);
          ctx.lineTo(cx + halfLen, g.y * h);
          ctx.stroke();
        }
      }

      if (dawnMix > 0.2) {
        const morningStrength = (dawnMix - 0.2) / 0.8;
        for (let i = 0; i < 18; i++) {
          const mx = ((i * 0.061 + tick * 0.012) % 1) * w;
          const my = (0.18 + ((i * 0.13) % 0.65) + Math.sin(tick + i) * 0.02) * h;
          ctx.fillStyle = `rgba(255, 236, 186, ${0.26 * morningStrength})`;
          ctx.beginPath();
          ctx.arc(mx, my, 1.5 + (i % 3), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      frameId = window.requestAnimationFrame(draw);
    };

    frameId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [scene === 'stars' || scene === 'waking']);

  const handleSoundButton = () => {
    const nextMuted = !isMuted;
    onToggleMute();
    if (!nextMuted && (scene === 'stars' || scene === 'waking')) {
      setAudioStarted(true);
      journalAudio.startOceanAmbience();
    } else if (nextMuted) {
      setAudioStarted(false);
    }
  };

  const handleSkip = () => {
    journalAudio.stopOceanAmbience();
    journalAudio.playPageTurn();
    onComplete();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#05060d] text-white"
      role="region"
      aria-label="Cinematic introduction"
    >
      {/* Photorealistic Night Beach Layer (Scene 1 -> fades to golden morning) */}
      {(scene === 'stars' || scene === 'waking') && (
        <div
          ref={nightImgRef}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-[2600ms] ease-out ${
            scene === 'waking' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <img
            src={SCENE_ASSETS.nightBeach}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060914]/55 via-transparent to-[#050713]/35" />
        </div>
      )}

      {/* Photorealistic Golden Morning Bedroom Layer (Scene 2) */}
      {scene === 'waking' && (
        <div
          ref={morningImgRef}
          aria-hidden="true"
          className="absolute inset-0"
        >
          <img
            src={SCENE_ASSETS.goldenBedroom}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3a1f24]/45 via-[#f5ba7e]/15 to-[#ffe9c9]/20" />
        </div>
      )}

      {/* Atmospheric Twinkling Stars, Constellation Lines & Golden Motes Overlay */}
      {(scene === 'stars' || scene === 'waking') && (
        <canvas
          ref={overlayCanvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
      )}

      {/* Top Controls: Visible Sound Mute Button + Language Switcher + Skip Intro */}
      <div className="absolute top-5 right-5 left-5 z-30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSoundButton}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-black/70 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-200" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-amber-200" aria-hidden="true" />
            )}
            <span>
              {isAz
                ? isMuted
                  ? 'Səsi aç'
                  : audioStarted
                    ? 'Okean səsi: Açıq'
                    : 'Səs: Açıq'
                : isMuted
                  ? 'Enable Sound'
                  : audioStarted
                    ? 'Ocean Ambience: On'
                    : 'Sound: On'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={isAz ? 'Switch language to English' : 'Dili Azərbaycan dilinə dəyiş'}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-rose-200" aria-hidden="true" />
            <span>{lang === 'az' ? 'AZ · EN' : 'EN · AZ'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{isAz ? 'Girişi keç' : 'Skip Intro'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Scene 1 Thought Bubble (First-Person Stargazing) */}
      {scene === 'stars' && (
        <div className="relative z-20 max-w-md px-6 text-center animate-float-gentle">
          <div className="mb-3 flex justify-end pr-4">
            <SignatureButterfly size="sm" arriveAnimation />
          </div>
          <div className="rounded-[2.2rem] border border-white/30 bg-[#0d1224]/45 px-9 py-6 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <p className="font-hand text-3xl tracking-wide text-amber-50 sm:text-4xl">
              {isAz ? '“Vau, necə gözəldir!”' : '“Wow, that’s cool!”'}
            </p>
          </div>
          <div className="mx-auto mt-3.5 h-3.5 w-3.5 rounded-full bg-white/35 backdrop-blur-sm" aria-hidden="true" />
          <div className="mx-auto mt-2 h-2 w-2 rounded-full bg-white/25 backdrop-blur-sm" aria-hidden="true" />
        </div>
      )}

      {/* Scene 2 Waking Thought Bubble (Golden Bedroom Morning) */}
      {scene === 'waking' && (
        <div className="relative z-20 max-w-xl px-6 text-center animate-float-gentle">
          <div className="rounded-[2.2rem] border border-amber-100/45 bg-[#2d161f]/55 px-8 py-6 backdrop-blur-md shadow-[0_24px_60px_rgba(32,12,18,0.5)]">
            {isAz ? (
              <p className="font-hand text-2xl leading-relaxed text-amber-50 sm:text-3xl">
                &ldquo;Oh, bu yəqin ki yuxu idi, çünki yalnız yuxular bu qədər heyranedici ola
                bilər... Dayanın, bu{' '}
                <span className="font-semibold text-amber-200 underline decoration-amber-200/70 decoration-wavy underline-offset-4">
                  gerçək
                </span>{' '}
                ola bilər?&rdquo;
              </p>
            ) : (
              <p className="font-hand text-2xl leading-relaxed text-amber-50 sm:text-3xl">
                &ldquo;Oh, it must have been a dream, cuz only dreams can be that fascinating...
                Wait, can it be{' '}
                <span className="font-semibold text-amber-200 underline decoration-amber-200/70 decoration-wavy underline-offset-4">
                  real
                </span>
                ?&rdquo;
              </p>
            )}
          </div>
          <div className="mx-auto mt-3.5 h-3.5 w-3.5 rounded-full bg-amber-100/40" aria-hidden="true" />
          <div className="mx-auto mt-2 h-2 w-2 rounded-full bg-amber-100/25" aria-hidden="true" />
        </div>
      )}

      {/* Scene 3: Camera Zoom Toward Glowing Word REAL / GERÇƏK */}
      {scene === 'real' && (
        <div className="relative z-20 flex h-full w-full items-center justify-center bg-[#040305]">
          <span className="font-display animate-real-zoom text-6xl font-bold tracking-[0.22em] text-rose-100 uppercase select-none">
            {isAz ? 'GERÇƏK' : 'REAL'}
          </span>
        </div>
      )}

      {/* Scene 4: Black Screen Letter-by-Letter Welcome Typewriter */}
      {scene === 'typing' && (
        <div className="relative z-20 flex h-full w-full flex-col items-center justify-center bg-black px-6 text-center">
          <p
            aria-live="polite"
            className="font-display max-w-2xl text-2xl leading-relaxed text-white sm:text-4xl"
          >
            {typedText}
            <span className="ml-1 inline-block h-7 w-0.5 bg-rose-300 align-middle" aria-hidden="true" />
          </p>
          <button
            type="button"
            onClick={handleSkip}
            className="mt-9 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-xs font-medium text-rose-100 transition hover:bg-white/15 cursor-pointer"
          >
            <span>{isAz ? 'Jurnalımı aç' : 'Open My Journal'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};
