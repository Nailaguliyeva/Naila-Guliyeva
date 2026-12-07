import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SignatureButterfly } from './SignatureButterfly';
import { useLanguage } from '../../i18n/LanguageContext';
import { AZ_BUTTERFLY_WHISPERS } from '../../i18n/azData';

interface RoamingSignatureButterflyProps {
  paused?: boolean;
}

const WHISPERS = [
  'Follow the ribbon bookmark ✧',
  'Psst — tap any sticker for notes',
  'A quiet memory waits in every chapter',
  'Try spinning the ocean wheel ♡',
];

/**
 * Subtle ambient guide: Naila's Signature Butterfly occasionally glides gracefully
 * across the outer margins of the journal without blocking clicks or distracting.
 */
export const RoamingSignatureButterfly: React.FC<RoamingSignatureButterflyProps> = ({
  paused = false,
}) => {
  const { isAz } = useLanguage();
  const [visibleFlight, setVisibleFlight] = useState(false);
  const [whisperIdx, setWhisperIdx] = useState(0);
  const actorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused) {
      setVisibleFlight(false);
      return;
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let hideTimer: number | undefined;
    let intervalId: number | undefined;

    const triggerFlight = () => {
      setWhisperIdx((prev) => (prev + 1) % WHISPERS.length);
      setVisibleFlight(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        setVisibleFlight(false);
      }, 5600);
    };

    const initialTimer = window.setTimeout(() => {
      triggerFlight();
      intervalId = window.setInterval(triggerFlight, 27000);
    }, 9500);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearTimeout(hideTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [paused]);

  useEffect(() => {
    if (!visibleFlight || !actorRef.current) return;
    const el = actorRef.current;
    const fromRight = whisperIdx % 2 === 1;
    const w = window.innerWidth;
    const h = window.innerHeight;

    const startX = fromRight ? w - 60 : -56;
    const midX = fromRight ? w * 0.72 : w * 0.22;
    const endX = fromRight ? -64 : w + 56;
    const baseY = Math.max(88, Math.min(h * 0.24, 190));

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        el,
        { x: startX, y: baseY + 32, opacity: 0, scale: 0.8, rotation: fromRight ? -16 : 16 },
        {
          x: midX,
          y: baseY - 18,
          opacity: 0.94,
          scale: 1,
          rotation: fromRight ? -6 : 6,
          duration: 2.3,
          ease: 'sine.inOut',
        }
      )
        .to(el, {
          y: baseY - 26,
          rotation: fromRight ? -2 : 2,
          duration: 1.0,
          ease: 'sine.inOut',
        })
        .to(el, {
          x: endX,
          y: baseY - 54,
          opacity: 0,
          scale: 0.85,
          rotation: fromRight ? -18 : 18,
          duration: 2.1,
          ease: 'sine.in',
        });
    }, actorRef);

    return () => {
      ctx.revert();
    };
  }, [visibleFlight, whisperIdx]);

  if (!visibleFlight || paused) return null;
  const whisper = isAz ? AZ_BUTTERFLY_WHISPERS[whisperIdx] : WHISPERS[whisperIdx];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden select-none"
    >
      <div ref={actorRef} className="absolute top-0 left-0 flex items-center gap-2">
        <SignatureButterfly size="sm" />
        <span className="font-hand hidden rounded-full border border-[#e7c4d3]/75 bg-[#fff8f5]/85 px-2.5 py-0.5 text-sm text-[var(--ink-plum)] shadow-xs backdrop-blur-xs sm:inline-block">
          {whisper}
        </span>
      </div>
    </div>
  );
};
