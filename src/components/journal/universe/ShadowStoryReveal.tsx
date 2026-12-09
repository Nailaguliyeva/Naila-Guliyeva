import React, { useState } from 'react';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { useUniverse } from './UniverseContext';

interface ShadowStoryRevealProps {
  secretEn: string;
  secretAz: string;
  silhouette?: 'butterfly' | 'window';
  labelEn?: string;
  labelAz?: string;
}

/**
 * Experience 08 — Shadows Tell Another Story.
 * Interactive cast shadow silhouette tucked subtly beside key objects;
 * clicking the shadow reveals a quiet memory note rather than blocking reading.
 */
export const ShadowStoryReveal: React.FC<ShadowStoryRevealProps> = ({
  secretEn,
  secretAz,
  silhouette = 'butterfly',
  labelEn = 'Inspect shadow whisper',
  labelAz = 'Kölgədəki sirrə bax',
}) => {
  const { isAz } = useLanguage();
  const { pulseFormation } = useUniverse();
  const [open, setOpen] = useState(false);

  const toggle = () => {
    journalAudio.playSparkle(2);
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        pulseFormation(silhouette === 'butterfly' ? 'butterfly' : 'constellation', 2800);
      }
      return next;
    });
  };

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={isAz ? labelAz : labelEn}
        title={isAz ? labelAz : labelEn}
        className="group inline-flex items-center gap-1.5 rounded border border-dashed border-[#cfa9ba] bg-[#f8edf2]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--ink-soft)] transition hover:border-[var(--rose-accent)] hover:text-[var(--rose-accent)] cursor-pointer"
      >
        <svg viewBox="0 0 24 20" className="h-3.5 w-4 opacity-55 transition group-hover:opacity-90" aria-hidden="true">
          {silhouette === 'butterfly' ? (
            <path
              d="M12 10 C8 2, 1 3, 2 10 C3 15, 9 13, 12 11 C15 13, 21 15, 22 10 C23 3, 16 2, 12 10 Z"
              fill="#462033"
            />
          ) : (
            <path d="M5 18 V9 A7 7 0 0 1 19 9 V18 Z" fill="#462033" />
          )}
        </svg>
        <span className="font-hand text-base leading-none">
          {isAz ? (open ? 'kölgə açıldı' : 'kölgəyə toxun') : open ? 'shadow opened' : 'touch the shadow'}
        </span>
      </button>

      {open && (
        <div
          role="status"
          className="torn-paper-edge paper-vellum animate-letter-unfold mt-2 max-w-xs border border-[#d6b2c2] px-3.5 py-2.5 shadow-md"
        >
          <p className="font-hand text-lg leading-snug text-[#462734]">
            {isAz ? secretAz : secretEn}
          </p>
        </div>
      )}
    </div>
  );
};
