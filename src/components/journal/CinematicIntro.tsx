import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX, ArrowRight, Globe } from 'lucide-react';
import { INTRO_SOUNDTRACK, SCENE_ASSETS } from '../../data/journalData';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';
import { SignatureButterfly } from './SignatureButterfly';

interface CinematicIntroProps {
  onComplete: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

type IntroScene = 'stars' | 'waking' | 'real' | 'typing';

const SCENE_ORDER: IntroScene[] = ['stars', 'waking', 'real', 'typing'];

const WELCOME_TYPED_TEXT_EN =
  'Hi! Welcome to my world... well, um, my website. I hope you enjoy!';
const WELCOME_TYPED_TEXT_AZ =
  'Salam! Dünyama xoş gəlmisiniz... yəni, veb-saytıma. Ümid edirəm bəyənərsiniz!';

const CONSTELLATION_POINTS = [
  { x: 0.14, y: 0.23 },
  { x: 0.21, y: 0.17 },
  { x: 0.28, y: 0.22 },
  { x: 0.35, y: 0.16 },
  { x: 0.41, y: 0.21 },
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
  const [volume, setVolume] = useState(() => journalAudio.getVolume());

  const welcomeTypedText = isAz ? WELCOME_TYPED_TEXT_AZ : WELCOME_TYPED_TEXT_EN;
  const welcomeRef = useRef(welcomeTypedText);
  welcomeRef.current = welcomeTypedText;

  const sceneRef = useRef<IntroScene>(scene);
  sceneRef.current = scene;

  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  const userInteractedRef = useRef(false);
  const introPlayingRef = useRef(false);
  const introYtRef = useRef<HTMLIFrameElement | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const nightLayerRef = useRef<HTMLDivElement | null>(null);
  const morningLayerRef = useRef<HTMLDivElement | null>(null);
  const dawnBloomRef = useRef<HTMLDivElement | null>(null);
  const realLayerRef = useRef<HTMLDivElement | null>(null);
  const realWordRef = useRef<HTMLSpanElement | null>(null);
  const realHaloRef = useRef<SVGCircleElement | null>(null);
  const typingLayerRef = useRef<HTMLDivElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const timersRef = useRef<number[]>([]);

  const introYtSrc = useMemo(() => {
    if (typeof window === 'undefined') return INTRO_SOUNDTRACK.embedUrl;
    const sep = INTRO_SOUNDTRACK.embedUrl.includes('?') ? '&' : '?';
    return `${INTRO_SOUNDTRACK.embedUrl}${sep}origin=${encodeURIComponent(window.location.origin)}`;
  }, []);

  const sendIntroYtCommand = useCallback((func: string, args: unknown[] = []) => {
    if (!introYtRef.current?.contentWindow) return;
    introYtRef.current.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*'
    );
  }, []);

  const syncIntroTrackAudio = useCallback(
    (forcePlay = false) => {
      const volPct = Math.round(volumeRef.current * 100);
      sendIntroYtCommand('setVolume', [volPct]);

      if (isMutedRef.current || !userInteractedRef.current) {
        introPlayingRef.current = false;
        sendIntroYtCommand('pauseVideo', []);
        sendIntroYtCommand('mute', []);
        return;
      }

      sendIntroYtCommand('unMute', []);
      if (forcePlay || !introPlayingRef.current) {
        sendIntroYtCommand('playVideo', []);
      }
    },
    [sendIntroYtCommand]
  );

  const registerIntroYtHandshake = useCallback(() => {
    if (!introYtRef.current?.contentWindow) return;
    introYtRef.current.contentWindow.postMessage(
      JSON.stringify({ event: 'listening', id: 2, channel: 'widget' }),
      '*'
    );
    sendIntroYtCommand('addEventListener', ['onStateChange']);
    sendIntroYtCommand('addEventListener', ['onReady']);
    syncIntroTrackAudio(!isMutedRef.current && userInteractedRef.current);
  }, [sendIntroYtCommand, syncIntroTrackAudio]);

  useEffect(() => {
    return journalAudio.subscribeVolume((nextVol) => {
      volumeRef.current = nextVol;
      setVolume(nextVol);
      sendIntroYtCommand('setVolume', [Math.round(nextVol * 100)]);
    });
  }, [sendIntroYtCommand]);

  useEffect(() => {
    const handleYtMessage = (event: MessageEvent) => {
      if (
        event.origin !== 'https://www.youtube-nocookie.com' &&
        event.origin !== 'https://www.youtube.com'
      ) {
        return;
      }
      let payload: {
        event?: string;
        info?: {
          playerState?: number;
        };
      };
      try {
        payload = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }
      if (!payload || typeof payload !== 'object') return;

      if (typeof payload.info?.playerState === 'number') {
        introPlayingRef.current = payload.info.playerState === 1;
      }

      if (payload.event === 'onReady' || payload.event === 'initialDelivery') {
        syncIntroTrackAudio(!isMutedRef.current && userInteractedRef.current);
      }
    };

    window.addEventListener('message', handleYtMessage);
    const t1 = window.setTimeout(registerIntroYtHandshake, 650);
    const t2 = window.setTimeout(registerIntroYtHandshake, 1500);
    return () => {
      window.removeEventListener('message', handleYtMessage);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [registerIntroYtHandshake, syncIntroTrackAudio]);

  // Respect browser autoplay restrictions: if returning visitor has sound enabled,
  // begin intro audio smoothly on their first interaction anywhere in the stage.
  useEffect(() => {
    const unlockOnGesture = () => {
      userInteractedRef.current = true;
      if (!isMutedRef.current) {
        setAudioStarted(true);
        if (sceneRef.current === 'stars' || sceneRef.current === 'waking') {
          journalAudio.startOceanAmbience();
        }
        registerIntroYtHandshake();
        syncIntroTrackAudio(true);
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, [registerIntroYtHandshake, syncIntroTrackAudio]);

  useEffect(() => {
    if (isMuted) {
      setAudioStarted(false);
      syncIntroTrackAudio(false);
    } else if (userInteractedRef.current) {
      setAudioStarted(true);
      syncIntroTrackAudio(true);
    }
  }, [isMuted, syncIntroTrackAudio]);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleFromScene = useCallback(
    (startScene: IntroScene) => {
      clearScheduledTimers();
      if (startScene === 'stars') {
        timersRef.current = [
          window.setTimeout(() => {
            setScene('waking');
            journalAudio.playSparkle(1);
          }, 5400),
          window.setTimeout(() => {
            journalAudio.stopOceanAmbience();
            setScene('real');
            journalAudio.playSparkle(3);
          }, 11300),
          window.setTimeout(() => {
            setScene('typing');
          }, 14500),
        ];
      } else if (startScene === 'waking') {
        timersRef.current = [
          window.setTimeout(() => {
            journalAudio.stopOceanAmbience();
            setScene('real');
            journalAudio.playSparkle(3);
          }, 5900),
          window.setTimeout(() => {
            setScene('typing');
          }, 9100),
        ];
      } else if (startScene === 'real') {
        timersRef.current = [
          window.setTimeout(() => {
            setScene('typing');
          }, 3200),
        ];
      }
    },
    [clearScheduledTimers]
  );

  const jumpToScene = useCallback(
    (target: IntroScene) => {
      setScene(target);
      if (target === 'real' || target === 'typing') {
        journalAudio.stopOceanAmbience();
      }
      scheduleFromScene(target);
    },
    [scheduleFromScene]
  );

  // Automatic cinematic pacing timeline on mount
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setScene('typing');
      setTypedText(welcomeRef.current);
      const t = window.setTimeout(onComplete, 2000);
      timersRef.current.push(t);
      return clearScheduledTimers;
    }

    scheduleFromScene('stars');

    return () => {
      clearScheduledTimers();
      journalAudio.stopOceanAmbience();
      sendIntroYtCommand('pauseVideo', []);
    };
  }, [onComplete, clearScheduledTimers, scheduleFromScene, sendIntroYtCommand]);

  // Smooth GSAP choreography across all continuously mounted scene layers
  useEffect(() => {
    const layers = [
      nightLayerRef.current,
      morningLayerRef.current,
      dawnBloomRef.current,
      realLayerRef.current,
      realWordRef.current,
      realHaloRef.current,
      typingLayerRef.current,
    ].filter(Boolean);

    gsap.killTweensOf(layers);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      if (nightLayerRef.current) gsap.set(nightLayerRef.current, { opacity: scene === 'stars' ? 1 : 0 });
      if (morningLayerRef.current) gsap.set(morningLayerRef.current, { opacity: scene === 'waking' ? 1 : 0 });
      if (realLayerRef.current) gsap.set(realLayerRef.current, { opacity: scene === 'real' ? 1 : 0 });
      if (typingLayerRef.current) {
        gsap.set(typingLayerRef.current, {
          opacity: scene === 'typing' ? 1 : 0,
          pointerEvents: scene === 'typing' ? 'auto' : 'none',
        });
      }
      return;
    }

    if (scene === 'stars') {
      if (dawnBloomRef.current) gsap.set(dawnBloomRef.current, { opacity: 0 });
      if (nightLayerRef.current) {
        gsap.fromTo(
          nightLayerRef.current,
          { opacity: 0.92, scale: 1.07, yPercent: 1.4 },
          {
            opacity: 1,
            scale: 1.01,
            yPercent: -0.8,
            duration: 7.5,
            ease: 'sine.inOut',
          }
        );
      }
      if (morningLayerRef.current) {
        gsap.to(morningLayerRef.current, { opacity: 0, duration: 0.6, ease: 'power2.out' });
      }
      if (realLayerRef.current) {
        gsap.to(realLayerRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      }
      if (typingLayerRef.current) {
        gsap.to(typingLayerRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      }
    }

    if (scene === 'waking') {
      if (dawnBloomRef.current) {
        gsap.fromTo(
          dawnBloomRef.current,
          { opacity: 0 },
          {
            opacity: 0.78,
            duration: 1.35,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: 1,
          }
        );
      }
      if (nightLayerRef.current) {
        gsap.to(nightLayerRef.current, {
          opacity: 0,
          scale: 1.04,
          duration: 2.8,
          ease: 'power2.inOut',
        });
      }
      if (morningLayerRef.current) {
        gsap.fromTo(
          morningLayerRef.current,
          { opacity: 0, scale: 1.05 },
          {
            opacity: 1,
            scale: 1.0,
            duration: 3.1,
            ease: 'power2.out',
          }
        );
      }
      if (realLayerRef.current) {
        gsap.to(realLayerRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      }
      if (typingLayerRef.current) {
        gsap.to(typingLayerRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      }
    }

    if (scene === 'real') {
      if (dawnBloomRef.current) gsap.to(dawnBloomRef.current, { opacity: 0, duration: 0.5 });
      if (morningLayerRef.current) {
        gsap.to(morningLayerRef.current, {
          opacity: 0,
          scale: 1.05,
          duration: 0.95,
          ease: 'power2.inOut',
        });
      }
      if (nightLayerRef.current) {
        gsap.to(nightLayerRef.current, { opacity: 0, duration: 0.5 });
      }
      if (realLayerRef.current) {
        gsap.fromTo(
          realLayerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.75, ease: 'power2.out' }
        );
      }
      if (realWordRef.current) {
        gsap.fromTo(
          realWordRef.current,
          {
            opacity: 0,
            scale: 0.88,
            letterSpacing: '0.18em',
          },
          {
            opacity: 1,
            scale: 1.08,
            letterSpacing: '0.34em',
            duration: 1.45,
            ease: 'power3.out',
          }
        );
        gsap.to(realWordRef.current, {
          opacity: 0,
          scale: 1.32,
          letterSpacing: '0.48em',
          duration: 0.95,
          delay: 2.15,
          ease: 'power2.in',
        });
      }
      if (realHaloRef.current) {
        gsap.fromTo(
          realHaloRef.current,
          { opacity: 0, scale: 0.65, transformOrigin: '50% 50%' },
          {
            opacity: 0.75,
            scale: 1.25,
            duration: 1.8,
            ease: 'sine.out',
          }
        );
        gsap.to(realHaloRef.current, {
          opacity: 0,
          scale: 1.65,
          duration: 0.9,
          delay: 2.1,
          ease: 'power2.in',
        });
      }
      if (typingLayerRef.current) {
        gsap.set(typingLayerRef.current, { opacity: 0, pointerEvents: 'none' });
      }
    }

    if (scene === 'typing') {
      if (dawnBloomRef.current) gsap.to(dawnBloomRef.current, { opacity: 0, duration: 0.4 });
      if (nightLayerRef.current) gsap.to(nightLayerRef.current, { opacity: 0, duration: 0.4 });
      if (morningLayerRef.current) gsap.to(morningLayerRef.current, { opacity: 0, duration: 0.5 });
      if (realLayerRef.current) {
        gsap.to(realLayerRef.current, {
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
        });
      }
      if (typingLayerRef.current) {
        gsap.fromTo(
          typingLayerRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            onStart: () => {
              if (typingLayerRef.current) {
                typingLayerRef.current.style.pointerEvents = 'auto';
              }
            },
          }
        );
      }
    }

    return () => {
      gsap.killTweensOf(layers);
    };
  }, [scene]);

  // Subtle depth parallax on desktop pointer move (never janky, zero layout thrash)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerTargetRef.current = { x: nx, y: ny };

      if (sceneRef.current === 'stars' && nightLayerRef.current) {
        gsap.to(nightLayerRef.current, {
          x: -nx * 10,
          y: -ny * 7,
          duration: 1.1,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      } else if (sceneRef.current === 'waking' && morningLayerRef.current) {
        gsap.to(morningLayerRef.current, {
          x: -nx * 8,
          y: -ny * 6,
          duration: 1.1,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Scene 4 letter-by-letter typewriter
  useEffect(() => {
    if (scene !== 'typing') return;
    let idx = 0;
    let autoEnterId: number | null = null;
    const text = welcomeTypedText;
    setTypedText('');

    const interval = window.setInterval(() => {
      idx += 1;
      setTypedText(text.slice(0, idx));
      if (idx % 3 === 0) journalAudio.playTypingTick();
      if (idx >= text.length) {
        window.clearInterval(interval);
        autoEnterId = window.setTimeout(() => {
          journalAudio.playPageTurn();
          onComplete();
        }, 1850);
      }
    }, 50);

    return () => {
      window.clearInterval(interval);
      if (autoEnterId !== null) window.clearTimeout(autoEnterId);
    };
  }, [scene, onComplete, welcomeTypedText]);

  // High-DPI atmospheric canvas engine across all 4 scenes:
  // stars + diffraction sparkles + shooting stars + centered moon surf shimmer + morning bokeh + velvet embers
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stars = Array.from({ length: 84 }, (_, i) => ({
      x: Math.random(),
      y: Math.random() * 0.54,
      r: i % 9 === 0 ? 1.65 : 0.45 + Math.random() * 0.95,
      sparkle: i % 11 === 0,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 1.5,
      warm: i % 4 === 0,
    }));

    const morningMotes = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.8 + (i % 4) * 1.6,
      vx: 0.00018 + Math.random() * 0.00022,
      vy: -(0.00025 + Math.random() * 0.0003),
      phase: Math.random() * Math.PI * 2,
      rose: i % 3 === 0,
    }));

    const velvetEmbers = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.9,
      vy: -(0.00022 + Math.random() * 0.00034),
      phase: Math.random() * Math.PI * 2,
      rose: i % 2 === 0,
    }));

    let shootingStar: {
      active: boolean;
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
    } = {
      active: false,
      x: 0.25,
      y: 0.14,
      vx: 0.0055,
      vy: 0.0024,
      life: 0,
      maxLife: 48,
    };

    let frameId = 0;
    let tick = 0;
    let dawnMix = 0;
    let voidMix = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      tick += 0.016;
      const current = sceneRef.current;

      const targetDawn = current === 'waking' ? 1 : 0;
      const targetVoid = current === 'real' || current === 'typing' ? 1 : 0;
      dawnMix += (targetDawn - dawnMix) * 0.032;
      voidMix += (targetVoid - voidMix) * 0.045;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const nightStrength =
        current === 'stars' ? Math.max(0, 1 - voidMix - dawnMix) : Math.max(0, 1 - dawnMix * 1.25 - voidMix);

      // 1. Night Sky Layer: soft glowing stars, diffraction cross-flares, constellations, shooting stars, centered surf glints
      if (nightStrength > 0.015) {
        const pxShift = pointerTargetRef.current.x * 4;
        const pyShift = pointerTargetRef.current.y * 3;

        for (const s of stars) {
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tick * s.speed + s.phase));
          const alpha = twinkle * nightStrength;
          const sx = s.x * w + pxShift * (s.r * 0.5);
          const sy = s.y * h + pyShift * (s.r * 0.5);

          ctx.fillStyle = s.warm
            ? `rgba(255, 232, 212, ${alpha})`
            : `rgba(235, 242, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fill();

          if (s.sparkle && twinkle > 0.72) {
            const flare = 5.5 * twinkle;
            const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, flare * 1.4);
            g.addColorStop(0, `rgba(255, 245, 232, ${0.42 * nightStrength})`);
            g.addColorStop(1, 'rgba(255, 245, 232, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(sx, sy, flare * 1.4, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = `rgba(255, 246, 238, ${0.38 * nightStrength * twinkle})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(sx - flare, sy);
            ctx.lineTo(sx + flare, sy);
            ctx.moveTo(sx, sy - flare);
            ctx.lineTo(sx, sy + flare);
            ctx.stroke();
          }
        }

        // Delicate tapered constellation filament
        ctx.strokeStyle = `rgba(225, 232, 255, ${0.16 * nightStrength})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        CONSTELLATION_POINTS.forEach((pt, idx) => {
          const px = pt.x * w + pxShift * 0.5;
          const py = pt.y * h + pyShift * 0.5;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Trigger occasional shooting star across upper sky
        if (!shootingStar.active && Math.random() < 0.008) {
          shootingStar = {
            active: true,
            x: 0.12 + Math.random() * 0.45,
            y: 0.08 + Math.random() * 0.18,
            vx: 0.0052 + Math.random() * 0.0025,
            vy: 0.0018 + Math.random() * 0.0012,
            life: 0,
            maxLife: 44,
          };
        }

        if (shootingStar.active) {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;

          const p = shootingStar.life / shootingStar.maxLife;
          const fade = Math.sin(p * Math.PI) * nightStrength;
          const hx = shootingStar.x * w;
          const hy = shootingStar.y * h;
          const tx = hx - shootingStar.vx * w * 8.5;
          const ty = hy - shootingStar.vy * h * 8.5;

          const trail = ctx.createLinearGradient(tx, ty, hx, hy);
          trail.addColorStop(0, 'rgba(255, 226, 238, 0)');
          trail.addColorStop(1, `rgba(255, 245, 230, ${0.78 * fade})`);
          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar.active = false;
          }
        }

        // Feathered horizontal moonlight surf shimmer aligned under center crescent moon
        for (let i = 0; i < 16; i++) {
          const gy = (0.535 + (i / 16) * 0.21) * h;
          const wave = Math.sin(tick * 1.25 + i * 0.85);
          const halfSpan = w * (0.025 + (i / 16) * 0.075) * (0.7 + 0.3 * wave);
          const cx = w * 0.5 + wave * w * 0.008;
          const glintGrad = ctx.createLinearGradient(cx - halfSpan, gy, cx + halfSpan, gy);
          const alpha = 0.14 * nightStrength * (0.55 + 0.45 * Math.cos(tick + i));
          glintGrad.addColorStop(0, 'rgba(255, 246, 230, 0)');
          glintGrad.addColorStop(0.5, `rgba(255, 246, 230, ${alpha})`);
          glintGrad.addColorStop(1, 'rgba(255, 246, 230, 0)');
          ctx.strokeStyle = glintGrad;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(cx - halfSpan, gy);
          ctx.lineTo(cx + halfSpan, gy);
          ctx.stroke();
        }
      }

      // 2. Golden Morning Sunbeam Bokeh Motes (Scene 2)
      if (dawnMix > 0.04) {
        for (const m of morningMotes) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          const mx = m.x * w + Math.sin(tick + m.phase) * 8;
          const my = m.y * h;
          const alpha = (0.14 + 0.18 * (0.5 + 0.5 * Math.sin(tick * 1.3 + m.phase))) * dawnMix;
          const glow = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 2.6);
          glow.addColorStop(
            0,
            m.rose ? `rgba(255, 214, 224, ${alpha})` : `rgba(255, 240, 200, ${alpha})`
          );
          glow.addColorStop(1, 'rgba(255, 236, 210, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(mx, my, m.r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Velvet Plum & Rose-Gold Embers (Scene 3 & Scene 4)
      if (voidMix > 0.04) {
        for (const e of velvetEmbers) {
          e.y = (e.y + e.vy + 1) % 1;
          const ex = e.x * w + Math.sin(tick * 0.9 + e.phase) * 10;
          const ey = e.y * h;
          const alpha = (0.18 + 0.25 * (0.5 + 0.5 * Math.sin(tick * 1.6 + e.phase))) * voidMix;
          const glow = ctx.createRadialGradient(ex, ey, 0, ex, ey, e.r * 3.2);
          glow.addColorStop(
            0,
            e.rose ? `rgba(246, 178, 202, ${alpha})` : `rgba(255, 224, 180, ${alpha})`
          );
          glow.addColorStop(1, 'rgba(246, 178, 202, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(ex, ey, e.r * 3.2, 0, Math.PI * 2);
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
  }, []);

  const handleSoundButton = () => {
    userInteractedRef.current = true;
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;

    if (!nextMuted && volumeRef.current <= 0) {
      volumeRef.current = 0.5;
      journalAudio.setVolume(0.5);
    }

    onToggleMute();

    if (!nextMuted) {
      setAudioStarted(true);
      if (scene === 'stars' || scene === 'waking') {
        journalAudio.startOceanAmbience();
      }
      registerIntroYtHandshake();
      syncIntroTrackAudio(true);
      window.setTimeout(() => {
        if (!isMutedRef.current && userInteractedRef.current) {
          syncIntroTrackAudio(true);
        }
      }, 450);
    } else {
      setAudioStarted(false);
      syncIntroTrackAudio(false);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    userInteractedRef.current = true;
    const nextVol = Number(e.target.value) / 100;
    volumeRef.current = nextVol;
    journalAudio.setVolume(nextVol);
    sendIntroYtCommand('setVolume', [Math.round(nextVol * 100)]);
    if (!isMutedRef.current && nextVol > 0) {
      setAudioStarted(true);
      syncIntroTrackAudio(!introPlayingRef.current);
    }
  };

  const handleSkip = () => {
    clearScheduledTimers();
    journalAudio.stopOceanAmbience();
    sendIntroYtCommand('pauseVideo', []);
    journalAudio.playPageTurn();
    onComplete();
  };

  const volumePct = Math.round(volume * 100);

  const sceneLabels = isAz
    ? ['Ulduzlar', 'Səhər', 'Gerçək', 'Giriş']
    : ['Stars', 'Morning', 'Real', 'Welcome'];

  return (
    <div
      ref={stageRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#07050c] text-white"
      role="region"
      aria-label="Cinematic introduction"
    >
      {/* Layer 1: Starlit Coastal Shore Backdrop (Continuously Mounted) */}
      <div
        ref={nightLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 will-change-transform"
      >
        <img
          src={SCENE_ASSETS.nightBeach}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060f]/75 via-[#070917]/15 to-[#04050d]/45" />
      </div>

      {/* Layer 2: Dreamy Blush Morning Window Backdrop (Continuously Mounted, Crossfades In) */}
      <div
        ref={morningLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 opacity-0 will-change-transform"
      >
        <img
          src={SCENE_ASSETS.goldenBedroom}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Warm editorial sunlight wash & legibility scrim */}
        <div
          className="animate-sunbeam-breathe absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 36%, rgba(255, 232, 198, 0.34) 0%, rgba(246, 184, 198, 0.14) 38%, rgba(36, 14, 24, 0.48) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a121c]/68 via-[#2a121c]/18 to-[#2a121c]/30" />
      </div>

      {/* Warm Dawn Iris Transition Bloom Overlay */}
      <div
        ref={dawnBloomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(255, 240, 214, 0.72) 0%, rgba(245, 192, 208, 0.38) 45%, rgba(24, 10, 18, 0) 80%)',
        }}
      />

      {/* Layer 3: Scene 3 Optical Glow Wordmark ("REAL" / "GERÇƏK") */}
      <div
        ref={realLayerRef}
        aria-hidden={scene !== 'real'}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center opacity-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, #28101c 0%, #11060d 48%, #050207 100%)',
        }}
      >
        {/* Crisp Vector Light Rings & Volumetric Rose Aura */}
        <svg
          viewBox="0 0 400 400"
          className="pointer-events-none absolute h-[28rem] w-[28rem] opacity-70 sm:h-[34rem] sm:w-[34rem]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="realAuraGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 224, 200, 0.35)" />
              <stop offset="52%" stopColor="rgba(230, 140, 174, 0.12)" />
              <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
            </radialGradient>
          </defs>
          <circle ref={realHaloRef} cx="200" cy="200" r="175" fill="url(#realAuraGrad)" />
          <circle
            cx="200"
            cy="200"
            r="116"
            fill="none"
            stroke="rgba(255, 226, 210, 0.16)"
            strokeWidth="0.75"
          />
          <circle
            cx="200"
            cy="200"
            r="158"
            fill="none"
            stroke="rgba(244, 178, 202, 0.1)"
            strokeWidth="0.75"
            strokeDasharray="3 6"
          />
        </svg>

        <span
          ref={realWordRef}
          className="font-display relative text-5xl font-semibold text-amber-50 uppercase select-none sm:text-7xl"
          style={{
            textShadow:
              '0 0 28px rgba(255, 222, 204, 0.72), 0 0 70px rgba(226, 134, 168, 0.45)',
          }}
        >
          {isAz ? 'GERÇƏK' : 'REAL'}
        </span>
      </div>

      {/* Layer 4: Scene 4 Velvet-Plum Welcome Typewriter Threshold */}
      <div
        ref={typingLayerRef}
        aria-hidden={scene !== 'typing'}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center opacity-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #26101b 0%, #12070d 55%, #060308 100%)',
        }}
      >
        <div className="relative max-w-2xl px-4 py-10">
          {/* Editorial Top Hairline Flourish */}
          <div className="mx-auto mb-8 flex items-center justify-center gap-3 opacity-60" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-rose-200/70" />
            <SignatureButterfly size="sm" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-rose-200/70" />
          </div>

          <p
            aria-live="polite"
            className="font-display min-h-[4.5rem] text-2xl leading-relaxed tracking-[0.01em] text-rose-50 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {typedText}
            <span
              className="animate-caret-blink ml-1.5 inline-block h-7 w-[2px] rounded-full bg-rose-300 align-middle"
              aria-hidden="true"
            />
          </p>

          <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-amber-200/35 to-transparent" aria-hidden="true" />

          <button
            type="button"
            onClick={handleSkip}
            className="mt-8 inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-rose-200/30 bg-white/[0.06] px-6 py-2.5 text-xs font-medium tracking-wider text-rose-100 uppercase backdrop-blur-md transition duration-200 hover:border-rose-200/60 hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-rose-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isAz ? 'Jurnalımı aç' : 'Open My Journal'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* High-DPI Atmospheric Canvas Overlay (Always Crisp, Continuously Blended) */}
      <canvas
        ref={overlayCanvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />

      {/* Soft Cinematic Lens Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(5, 3, 10, 0.62) 100%)',
        }}
      />

      {/* Hidden Intro Soundtrack YouTube Embed (Starts only on visitor gesture when unmuted) */}
      {introYtSrc && (
        <iframe
          ref={introYtRef}
          src={introYtSrc}
          title={`${INTRO_SOUNDTRACK.artist} — ${INTRO_SOUNDTRACK.shortTitle}`}
          onLoad={registerIntroYtHandshake}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-0 h-px w-px border-0 opacity-0"
        />
      )}

      {/* Top Controls Bar */}
      <div className="absolute top-5 right-5 left-5 z-30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSoundButton}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-medium text-white/95 backdrop-blur-md transition duration-200 hover:border-white/35 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-white cursor-pointer whitespace-nowrap shrink-0"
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

          <div
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-2 text-xs text-white/95 backdrop-blur-md"
            title={`${INTRO_SOUNDTRACK.artist} — ${INTRO_SOUNDTRACK.shortTitle}`}
          >
            <label htmlFor="intro-volume-slider" className="sr-only">
              {isAz ? 'Giriş səsinin ucalığı' : 'Intro sound volume'}
            </label>
            <input
              id="intro-volume-slider"
              type="range"
              min={0}
              max={100}
              value={volumePct}
              onChange={handleVolumeChange}
              aria-label={isAz ? 'Giriş səsinin ucalığı' : 'Intro sound volume'}
              className="h-1.5 w-16 cursor-pointer accent-amber-200 sm:w-20"
            />
            <span className="font-mono-num w-8 text-right text-[11px] text-white/80">
              {volumePct}%
            </span>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={isAz ? 'Switch language to English' : 'Dili Azərbaycan dilinə dəyiş'}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3.5 py-2 text-xs font-semibold text-white/95 backdrop-blur-md transition duration-200 hover:border-white/35 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-rose-200" aria-hidden="true" />
            <span>{lang === 'az' ? 'AZ · EN' : 'EN · AZ'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-medium text-white/95 backdrop-blur-md transition duration-200 hover:border-white/35 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{isAz ? 'Girişi keç' : 'Skip Intro'}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Scene 1 Editorial Glass Caption (Starry Coast — Positioned Below Crescent Moon) */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-[16%] z-20 flex flex-col items-center px-6 text-center transition-all duration-700 ease-out ${
          scene === 'stars'
            ? 'translate-y-0 opacity-100 blur-0'
            : '-translate-y-3 opacity-0 blur-[5px]'
        }`}
        aria-hidden={scene !== 'stars'}
      >
        <div className="mb-2 flex w-full max-w-md justify-end pr-4">
          <SignatureButterfly size="sm" arriveAnimation />
        </div>
        <div className="max-w-md rounded-2xl border border-white/15 bg-[#090e1e]/42 px-8 py-5 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
          <p className="font-hand text-3xl tracking-wide text-amber-50 sm:text-4xl">
            {isAz ? '“Vau, necə gözəldir!”' : '“Wow, that’s cool!”'}
          </p>
        </div>
      </div>

      {/* Scene 2 Sunlit Editorial Caption (Dreamy Morning Room) */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-[14%] z-20 flex flex-col items-center px-6 text-center transition-all duration-900 ease-out ${
          scene === 'waking'
            ? 'translate-y-0 opacity-100 blur-0 delay-300'
            : 'translate-y-4 opacity-0 blur-[6px]'
        }`}
        aria-hidden={scene !== 'waking'}
      >
        <div className="max-w-xl rounded-2xl border border-amber-100/30 bg-[#2a131c]/48 px-8 py-6 backdrop-blur-md shadow-[0_24px_60px_rgba(24,8,14,0.45)]">
          {isAz ? (
            <p className="font-hand text-2xl leading-relaxed text-amber-50 sm:text-3xl">
              &ldquo;Oh, bu, yəqin ki, yuxu idi, çünki yalnız yuxular bu qədər heyranedici ola
              bilər... Dayanın, bu{' '}
              <span className="font-semibold text-amber-200 underline decoration-amber-200/80 decoration-wavy underline-offset-4">
                gerçək
              </span>{' '}
              ola bilər?&rdquo;
            </p>
          ) : (
            <p className="font-hand text-2xl leading-relaxed text-amber-50 sm:text-3xl">
              &ldquo;Oh, it must have been a dream, cuz only dreams can be that fascinating... Wait,
              can it be{' '}
              <span className="font-semibold text-amber-200 underline decoration-amber-200/80 decoration-wavy underline-offset-4">
                real
              </span>
              ?&rdquo;
            </p>
          )}
        </div>
      </div>

      {/* Bottom Interactive Hairline Scene Navigator */}
      <nav
        aria-label={isAz ? 'Giriş səhnələri' : 'Intro scenes'}
        className="absolute right-6 bottom-5 left-6 z-30 flex items-center justify-center gap-3"
      >
        {SCENE_ORDER.map((item, idx) => {
          const active = scene === item;
          const passed = SCENE_ORDER.indexOf(scene) > idx;
          return (
            <button
              key={item}
              type="button"
              onClick={() => jumpToScene(item)}
              aria-label={sceneLabels[idx]}
              aria-current={active ? 'step' : undefined}
              className="group flex min-h-[32px] items-center gap-2 px-1 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-rose-200"
            >
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  active
                    ? 'w-10 bg-rose-200 shadow-[0_0_10px_rgba(255,205,220,0.75)]'
                    : passed
                      ? 'w-6 bg-white/55 group-hover:bg-white/85'
                      : 'w-6 bg-white/25 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
};
