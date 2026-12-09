import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { useUniverse } from './UniverseContext';

/**
 * Experiences 02, 10 & 11:
 * - Zero-Gravity Room props drifting gently around the journal desk margins
 * - Fabric & Paper Physics (wind-reactive silk curtain sheen & curled edges)
 * - Interactive Light & Prism refracting spectral pastel caustics onto the paper
 */
export const ZeroGravityDeskProps: React.FC = () => {
  const { isAz } = useLanguage();
  const { reducedMotion, alternateUniverseActive, pulseFormation } = useUniverse();
  const [prismActive, setPrismActive] = useState(false);
  const [prismAngle, setPrismAngle] = useState(28);

  const handleTogglePrism = () => {
    journalAudio.playSparkle(prismActive ? 1 : 4);
    setPrismActive((prev) => !prev);
    setPrismAngle((a) => (a + 35) % 360);
    if (!prismActive) {
      pulseFormation('constellation', 3000);
    }
  };

  return (
    <>
      {/* Experience 10: Subtle Wind-Reactive Sheer Linen Curtain Light Veil on Outer Edges */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="fabric-curtain-veil pointer-events-none fixed inset-y-0 left-0 z-[2] hidden w-28 xl:block"
        />
      )}

      {/* Experience 02: Zero-Gravity Desk Props floating softly on large screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[3] hidden overflow-hidden 2xl:block"
      >
        {/* Top-left drifting folded origami star */}
        <div
          className="zero-grav-prop absolute top-28 left-7 opacity-85"
          style={{
            transform:
              'translate3d(calc(var(--universe-mx, 0) * -14px), calc(var(--universe-my, 0) * 12px), 0) rotate(-8deg)',
          }}
        >
          <div className="paper-vellum flex h-12 w-12 items-center justify-center rounded-lg border border-[#dfb8c8] shadow-md">
            <span className="font-hand text-2xl text-[var(--rose-accent)]">✧</span>
          </div>
        </div>

        {/* Bottom-left drifting blank letter scrap */}
        <div
          className="zero-grav-prop absolute bottom-24 left-8 opacity-80"
          style={{
            transform:
              'translate3d(calc(var(--universe-mx, 0) * -18px), calc(var(--universe-my, 0) * -14px), 0) rotate(7deg)',
          }}
        >
          <div className="torn-paper-edge paper-lined w-24 border border-[#dfbecb] px-2.5 py-2 shadow-lg">
            <div className="h-1.5 w-12 rounded bg-[#d68ba6]/40" />
            <div className="mt-1.5 h-1.5 w-16 rounded bg-[#d68ba6]/30" />
            <div className="mt-1 font-hand text-sm text-[var(--rose-accent)]">p.s. ♡</div>
          </div>
        </div>

        {/* Right margin floating brass nib pen emblem */}
        <div
          className="zero-grav-prop absolute top-56 right-7 opacity-80"
          style={{
            transform:
              'translate3d(calc(var(--universe-mx, 0) * 16px), calc(var(--universe-my, 0) * 14px), 0) rotate(14deg)',
          }}
        >
          <svg viewBox="0 0 44 120" className="h-24 w-9 drop-shadow-md">
            <rect x="17" y="10" width="10" height="72" rx="4" fill="#9a2f58" />
            <rect x="16" y="78" width="12" height="6" rx="2" fill="#d9ae72" />
            <polygon points="17,84 27,84 22,110" fill="#f3cf98" stroke="#9e6d2c" strokeWidth="1" />
            <circle cx="22" cy="94" r="1.6" fill="#4e1a2e" />
          </svg>
        </div>
      </div>

      {/* Experience 11: Interactive Light & Prism Optical Spectrum Caustics */}
      {prismActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[25] overflow-hidden transition-opacity duration-700"
        >
          <div
            className={`absolute top-[16%] left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full transition-transform duration-700 ${
              alternateUniverseActive ? 'opacity-70 mix-blend-screen' : 'opacity-75 mix-blend-multiply'
            }`}
            style={{
              transform: `translate3d(calc(var(--universe-mx, 0) * 45px), calc(var(--universe-my, 0) * 35px), 0) rotate(${prismAngle}deg)`,
              background:
                'conic-gradient(from 40deg at 50% 50%, rgba(244,148,188,0.38), rgba(252,208,128,0.34), rgba(146,216,232,0.36), rgba(192,162,246,0.36), rgba(244,148,188,0.38))',
              filter: 'blur(26px)',
            }}
          />
        </div>
      )}

      {/* Compact Desk Prism Control Pill tucked neatly on bottom-left */}
      <div className="fixed bottom-4 left-4 z-[46] flex items-center gap-2 sm:bottom-6 sm:left-6">
        <button
          type="button"
          onClick={handleTogglePrism}
          aria-pressed={prismActive}
          title={
            isAz
              ? 'Prizma işığını sındır və səhifəyə göy qurşağı rəngləri yay'
              : 'Catch sunlight in a crystal prism across the journal'
          }
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-md transition active:scale-[0.98] cursor-pointer ${
            prismActive
              ? 'border-[#e6be7c] bg-gradient-to-r from-[#fff4e6] via-[#fce8f4] to-[#e9f7ff] text-[#6d2244] ring-2 ring-[#f3cf98]/60'
              : alternateUniverseActive
                ? 'border-[#8d68a8] bg-[#2c1d3e]/95 text-[#fde8f4] hover:border-[#f3cf98]'
                : 'border-[#d6b2c2] bg-[#fffaf7]/95 text-[var(--ink-plum)] hover:border-[var(--rose-accent)]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#c5893e]" aria-hidden="true" />
          <span>
            {isAz
              ? prismActive
                ? 'Prizma İşığı Açıq ✦'
                : 'Kristal Prizma'
              : prismActive
                ? 'Prism Spectrum On ✦'
                : 'Crystal Prism'}
          </span>
        </button>
      </div>
    </>
  );
};
