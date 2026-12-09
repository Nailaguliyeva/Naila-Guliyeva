import React from 'react';
import { Sparkles } from 'lucide-react';
import { TOTAL_OBSERVATORY_STARS, useUniverse } from './UniverseContext';
import { useLanguage } from '../../../i18n/LanguageContext';

interface ObservatoryStarTokenProps {
  starId: string;
  hintEn?: string;
  hintAz?: string;
  className?: string;
}

/**
 * Experience 19 — Fair, discoverable golden stars tucked gently in corners of the journal.
 * Gathering all 3 stars (or typing "moonlight" in the Typewriter) unlocks the Secret Alternate Universe.
 */
export const ObservatoryStarToken: React.FC<ObservatoryStarTokenProps> = ({
  starId,
  hintEn = 'Gather glowing Observatory Star',
  hintAz = 'Parlayan Rəsədxana Ulduzunu topla',
  className = '',
}) => {
  const { isAz } = useLanguage();
  const { collectedStars, collectStarKey, alternateUniverseActive } = useUniverse();
  const collected = collectedStars.includes(starId);

  return (
    <button
      type="button"
      onClick={() => collectStarKey(starId)}
      disabled={collected}
      aria-label={
        collected
          ? isAz
            ? `Ulduz toplanıb (${collectedStars.length}/${TOTAL_OBSERVATORY_STARS})`
            : `Observatory star gathered (${collectedStars.length}/${TOTAL_OBSERVATORY_STARS})`
          : isAz
            ? hintAz
            : hintEn
      }
      title={
        collected
          ? isAz
            ? `Toplandı (${collectedStars.length}/${TOTAL_OBSERVATORY_STARS})`
            : `Gathered (${collectedStars.length}/${TOTAL_OBSERVATORY_STARS})`
          : isAz
            ? `${hintAz} (${collectedStars.length}/${TOTAL_OBSERVATORY_STARS})`
            : `${hintEn} (${collectedStars.length}/${TOTAL_OBSERVATORY_STARS})`
      }
      className={`group relative inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition cursor-pointer ${
        collected
          ? alternateUniverseActive
            ? 'border-[#e7c384]/60 bg-[#3a2654]/60 text-[#fde2a0] opacity-75'
            : 'border-[#d9ae72]/60 bg-[#fff5dc]/80 text-[#9c6a24] opacity-75'
          : alternateUniverseActive
            ? 'border-[#f5d08a] bg-[#4a316a]/85 text-[#ffe7ab] shadow-[0_0_12px_rgba(245,208,138,0.45)] hover:scale-105'
            : 'border-[#e0ba78] bg-[#fff9e8] text-[#9b6622] shadow-xs hover:scale-105 hover:border-[var(--rose-accent)]'
      } ${className}`}
    >
      <Sparkles className={`h-3 w-3 ${collected ? '' : 'animate-pulse'}`} aria-hidden="true" />
      <span className="font-mono-num">
        {collected ? '★' : '☆'} {collectedStars.length}/{TOTAL_OBSERVATORY_STARS}
      </span>
    </button>
  );
};
