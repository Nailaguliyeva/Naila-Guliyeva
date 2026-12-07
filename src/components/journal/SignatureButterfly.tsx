import React, { useState } from 'react';
import { journalAudio } from '../../audio/journalAudio';

interface SignatureButterflyProps {
  hiddenThought?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
  arriveAnimation?: boolean;
}

/**
 * Naila's Signature Butterfly — one cohesive dusty-rose & gilded-gold emblem
 * appearing intentionally across key moments of the journal.
 */
export const SignatureButterfly: React.FC<SignatureButterflyProps> = ({
  hiddenThought,
  size = 'md',
  className = '',
  label = 'Naila signature butterfly',
  arriveAnimation = false,
}) => {
  const [thoughtOpen, setThoughtOpen] = useState(false);

  const dims =
    size === 'sm' ? 'h-9 w-11' : size === 'lg' ? 'h-16 w-20' : 'h-12 w-14';

  const svgElement = (
    <svg
      viewBox="0 0 80 64"
      className={`${dims} drop-shadow-[0_4px_10px_rgba(166,52,96,0.34)]`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="wingRoseGrad" cx="40%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#ffeaf1" />
          <stop offset="55%" stopColor="#e692b1" />
          <stop offset="100%" stopColor="#9c2e59" />
        </radialGradient>
        <radialGradient id="wingGoldGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#fff4d6" />
          <stop offset="100%" stopColor="#d9aa64" />
        </radialGradient>
      </defs>

      {/* Left Wing Group */}
      <g className="animate-wing-left">
        <path
          d="M39 30 C28 10, 6 10, 8 27 C9 37, 25 36, 38 33 Z"
          fill="url(#wingRoseGrad)"
          stroke="#f6d8a2"
          strokeWidth="1.2"
        />
        <path
          d="M38 34 C24 36, 13 47, 20 55 C26 60, 36 50, 39 36 Z"
          fill="url(#wingRoseGrad)"
          fillOpacity="0.92"
          stroke="#f6d8a2"
          strokeWidth="1.1"
        />
        <circle cx="20" cy="24" r="2.2" fill="url(#wingGoldGlow)" />
        <circle cx="24" cy="46" r="1.6" fill="url(#wingGoldGlow)" />
      </g>

      {/* Right Wing Group */}
      <g className="animate-wing-right">
        <path
          d="M41 30 C52 10, 74 10, 72 27 C71 37, 55 36, 42 33 Z"
          fill="url(#wingRoseGrad)"
          stroke="#f6d8a2"
          strokeWidth="1.2"
        />
        <path
          d="M42 34 C56 36, 67 47, 60 55 C54 60, 44 50, 41 36 Z"
          fill="url(#wingRoseGrad)"
          fillOpacity="0.92"
          stroke="#f6d8a2"
          strokeWidth="1.1"
        />
        <circle cx="60" cy="24" r="2.2" fill="url(#wingGoldGlow)" />
        <circle cx="56" cy="46" r="1.6" fill="url(#wingGoldGlow)" />
      </g>

      {/* Slender Body & Delicate Antennae */}
      <ellipse cx="40" cy="34" rx="2.1" ry="12" fill="#4f2034" />
      <path d="M39 23 Q34 12 29 11" fill="none" stroke="#6b3449" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M41 23 Q46 12 51 11" fill="none" stroke="#6b3449" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="29" cy="11" r="1.4" fill="#d9aa64" />
      <circle cx="51" cy="11" r="1.4" fill="#d9aa64" />
    </svg>
  );

  if (!hiddenThought) {
    return (
      <div
        className={`pointer-events-none select-none ${
          arriveAnimation ? 'animate-butterfly-arrive' : 'animate-float-gentle'
        } ${className}`}
      >
        {svgElement}
      </div>
    );
  }

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={() => {
          journalAudio.playSparkle(4);
          setThoughtOpen((prev) => !prev);
        }}
        aria-expanded={thoughtOpen}
        aria-label={`${label} — click to read a hidden note`}
        title="Click the butterfly for a tiny handwritten thought"
        className={`group relative cursor-pointer transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[var(--rose-accent)] ${
          arriveAnimation ? 'animate-butterfly-arrive' : 'animate-float-gentle'
        }`}
      >
        {svgElement}
      </button>

      {thoughtOpen && (
        <div
          role="status"
          className="torn-paper-edge paper-vellum animate-letter-unfold absolute top-full z-40 mt-1.5 w-56 border border-[#dfc19b] p-3 text-center shadow-xl"
        >
          <p className="font-hand text-lg leading-snug text-[#462734]">{hiddenThought}</p>
        </div>
      )}
    </div>
  );
};
