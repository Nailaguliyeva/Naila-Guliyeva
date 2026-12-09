import React, { useState } from 'react';
import { Bookmark, Mail, RotateCcw, Sparkles } from 'lucide-react';
import { SignatureButterfly } from './SignatureButterfly';
import { useLanguage } from '../../i18n/LanguageContext';
import { AZ_PROFILE } from '../../i18n/azData';
import { journalAudio } from '../../audio/journalAudio';
import { DisappearingCosmos3D } from './universe/DisappearingCosmos3D';

interface JournalClosingCoverProps {
  onLeaveNote: () => void;
  onReturnBeginning: () => void;
}

/**
 * Personalized Closing Experience — Closing the Journal.
 * Renders the closed stitched pink leather hardcover diary with visible satin ribbon,
 * gliding Signature Butterfly, golden-rose warmth, and heartfelt farewell message.
 */
export const JournalClosingCover: React.FC<JournalClosingCoverProps> = ({
  onLeaveNote,
  onReturnBeginning,
}) => {
  const { isAz } = useLanguage();
  const [dissolved, setDissolved] = useState(false);

  if (dissolved) {
    return <DisappearingCosmos3D onReassemble={() => setDissolved(false)} />;
  }

  return (
    <div className="relative flex min-h-[560px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-gradient-to-b from-[#fce8df] via-[#f6d6d6] to-[#eac0cc] p-6 text-center shadow-inner sm:p-10">
      {/* Warm Golden-Rose Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,224,158,0.52)_0%,rgba(244,178,194,0.22)_50%,transparent_75%)]"
      />

      {/* Signature Butterfly Gliding Across the Closing Cover */}
      <div className="relative z-30 mb-3">
        <SignatureButterfly
          size="lg"
          arriveAnimation
          hiddenThought={
            isAz
              ? 'Hər fəsli incəliklə gəzdiyin üçün təşəkkür edirəm ♡'
              : 'Thank you for wandering softly through every chapter ♡'
          }
        />
      </div>

      {/* Gently Closed Physical Hardcover Diary */}
      <div className="animate-journal-close relative z-20 w-full max-w-md rounded-r-[24px] rounded-l-[10px] border-[3px] border-[#9f4164] bg-gradient-to-br from-[#d984a1] via-[#c7698a] to-[#a24869] p-7 shadow-[22px_28px_60px_-14px_rgba(64,18,36,0.5)] sm:p-9">
        {/* Leather Spine Binding Groove */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 w-2 border-r border-[#893252]/45 bg-[#8f3858]/25"
        />
        {/* Stitched Thread Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-r-[18px] rounded-l-[6px] border border-dashed border-[#f7d8b5]/60"
        />
        {/* Brass Corners */}
        <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-6 w-6 rounded-tr-[22px] border-t-4 border-r-4 border-[#d9ae72]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 rounded-br-[22px] border-b-4 border-r-4 border-[#d9ae72]" />

        {/* Embossed Gold Cover Plate */}
        <div className="relative z-10 border border-[#f2d39d]/65 bg-[#fff8f0]/14 px-5 py-6 backdrop-blur-[1px]">
          <div className="font-mono-num text-[10px] uppercase tracking-[0.22em] text-[#fce7c4]">
            {isAz ? AZ_PROFILE.brandTitle : "Naila's Little World"}
          </div>

          <p className="font-hand animate-handwrite mt-4 text-3xl leading-snug text-[#fffaf5] sm:text-4xl">
            {isAz ? (
              <>
                &ldquo;Və bu da mənim dünyamdan kiçik bir parça.
                <br />
                Vaxt ayırıb kəşf etdiyin üçün təşəkkür edirəm. ♡&rdquo;
              </>
            ) : (
              <>
                &ldquo;And that&apos;s a little glimpse of my world.
                <br />
                Thank you for taking the time to explore it. ♡&rdquo;
              </>
            )}
          </p>
        </div>

        {/* Visible Satin Ribbon Bookmark Draping Out From Closed Book */}
        <div
          aria-hidden="true"
          className="ribbon-bookmark pointer-events-none absolute -bottom-11 right-10 flex h-14 w-9 items-start justify-center bg-gradient-to-b from-[#962952] via-[#7e1f44] to-[#57122d] pt-2 shadow-lg"
        >
          <Bookmark className="h-3.5 w-3.5 text-[#f0c78d]" />
        </div>
      </div>

      {/* Action Buttons Below Closed Journal */}
      <div className="relative z-20 mt-14 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={onLeaveNote}
          className="inline-flex items-center gap-2 bg-[var(--rose-accent)] px-6 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-[var(--cover-burgundy)] active:scale-[0.98] cursor-pointer"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>
            {isAz
              ? 'Getməzdən əvvəl kiçik bir qeyd burax ♡'
              : 'Leave a little note before you go ♡'}
          </span>
        </button>

        <button
          type="button"
          onClick={onReturnBeginning}
          className="inline-flex items-center gap-2 border border-[#cfa4b6] bg-[#fffaf7]/95 px-5 py-3 text-xs font-semibold text-[var(--ink-plum)] shadow transition hover:border-[var(--rose-accent)] active:scale-[0.98] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
          <span>{isAz ? 'Jurnalın əvvəlinə qayıt' : 'Return to beginning of journal'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            journalAudio.playSparkle(4);
            setDissolved(true);
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#d9ae72] bg-[#2c1939] px-5 py-3 text-xs font-semibold text-[#ffe8c2] shadow-lg transition hover:bg-[#3f2352] active:scale-[0.98] cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#f3cf98]" aria-hidden="true" />
          <span>
            {isAz ? 'Səhifələrin ulduza çevrilməsini izlə ✧' : 'Dissolve diary into stars ✧'}
          </span>
        </button>
      </div>
    </div>
  );
};
