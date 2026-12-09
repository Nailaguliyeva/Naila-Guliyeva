import React, { useState } from 'react';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { useUniverse, type ParticleFormation } from './UniverseContext';

interface WordBecomesWorldProps {
  word: string;
  formation: ParticleFormation;
  whisperEn: string;
  whisperAz: string;
}

/**
 * Experience 05 — Words Become Worlds.
 * Meaningful words in Naila's pages shimmer subtly; clicking them scatters particles
 * into a brief butterfly/constellation/book/ocean formation and opens a tiny miniature scene whisper.
 */
export const WordBecomesWorld: React.FC<WordBecomesWorldProps> = ({
  word,
  formation,
  whisperEn,
  whisperAz,
}) => {
  const { isAz } = useLanguage();
  const { pulseFormation, reducedMotion } = useUniverse();
  const [awake, setAwake] = useState(false);

  const handleActivate = () => {
    journalAudio.playSparkle(3);
    pulseFormation(formation, 3400);
    setAwake((prev) => !prev);
  };

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={handleActivate}
        title={isAz ? 'Zərrəciklərə çevirmək üçün kliklə ✦' : 'Click to turn this word into a tiny world ✦'}
        className={`inline cursor-pointer border-b-2 border-dotted border-[var(--rose-accent)]/65 font-semibold text-[var(--rose-accent)] transition-colors hover:border-[var(--gold-brass)] hover:text-[var(--cover-burgundy)] ${
          awake && !reducedMotion ? 'bg-[#fce8f2]/75 px-1 rounded-xs' : ''
        }`}
      >
        {word}
      </button>

      {awake && (
        <span
          role="status"
          className="torn-paper-edge paper-vellum animate-letter-unfold absolute bottom-full left-1/2 z-40 mb-1.5 w-52 -translate-x-1/2 border border-[#dfc19b] px-3 py-2 text-center shadow-lg"
        >
          <span className="block font-hand text-base leading-snug text-[#462734]">
            ✦ {isAz ? whisperAz : whisperEn}
          </span>
        </span>
      )}
    </span>
  );
};
