import React, { useEffect, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';

interface BookReflectionsSlipProps {
  bookId: string;
  reflections: string[];
}

/**
 * Vintage paper-slip reader for "Little Words, Lasting Impressions"
 * inside each book's information panel. Displays one original book-inspired
 * reflection at a time with unfolding animations and clear non-quote attribution.
 */
export const BookReflectionsSlip: React.FC<BookReflectionsSlipProps> = ({
  bookId,
  reflections,
}) => {
  const { isAz } = useLanguage();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [bookId]);

  if (!reflections.length) return null;

  const currentReflection = reflections[index] ?? reflections[0];

  const handleSelect = (nextIdx: number) => {
    const normalized = (nextIdx + reflections.length) % reflections.length;
    if (normalized === index) return;
    journalAudio.playPaperRustle();
    setIndex(normalized);
  };

  return (
    <div className="space-y-2.5 border-t border-dashed border-[#d9b3c3] pt-3">
      {/* Section Heading & Clear Non-Quote Attribution */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
          <h5 className="font-display text-lg font-semibold text-[var(--ink-plum)]">
            {isAz ? 'Hekayədən ilhamlanan düşüncələr' : 'Reflections inspired by the story'}
          </h5>
        </div>
        <span className="font-mono-num text-[10px] text-[var(--ink-soft)]">
          ✿ {index + 1} / {reflections.length}
        </span>
      </div>

      <p className="font-mono-num text-[10px] leading-snug text-[var(--ink-soft)]">
        {isAz
          ? 'Hekayənin mövzularından ilhamlanan orijinal düşüncələr — müəllifdən və ya kitabdan sitat deyil'
          : 'Original personal reflections inspired by the story — not quotes or passages from the book'}
      </p>

      {/* Vintage Paper Slip with Decorative Bookmark Ribbon, Washi Tape, Flower & Stars */}
      <div
        key={`${bookId}-${index}`}
        className="torn-paper-edge paper-vellum animate-letter-unfold relative mt-1 border border-[#dfc19b] px-4 pt-4 pb-3.5 shadow-sm"
      >
        {/* Top Rose Washi Strip */}
        <div
          aria-hidden="true"
          className="washi-tape washi-rose pointer-events-none absolute -top-2 left-6 h-3.5 w-16 -rotate-2"
        />

        {/* Mini Satin Bookmark Tab */}
        <div
          aria-hidden="true"
          className="ribbon-bookmark pointer-events-none absolute -top-1 right-4 flex h-7 w-5 items-start justify-center bg-gradient-to-b from-[#9c2b56] to-[#691637] pt-1 shadow"
        >
          <Bookmark className="h-2.5 w-2.5 text-[#f3cf98]" />
        </div>

        <div className="mb-1 flex items-center gap-1.5 text-[11px] text-[var(--rose-accent)]">
          <span aria-hidden="true">✧</span>
          <span className="font-mono-num text-[10px] uppercase tracking-wider">
            {isAz ? `Düşüncə 0${index + 1}` : `Reflection 0${index + 1}`}
          </span>
          <span aria-hidden="true">✿</span>
        </div>

        <p className="font-hand text-xl leading-snug text-[#462734] sm:text-2xl">
          &ldquo;{currentReflection}&rdquo;
        </p>

        <div
          aria-hidden="true"
          className="mt-1.5 flex items-center justify-end gap-1 text-[11px] text-[#c88c4b]"
        >
          <span>✦</span>
          <span>❀</span>
          <span>✧</span>
        </div>
      </div>

      {/* Browse Controls for All Four Reflections */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <button
          type="button"
          onClick={() => handleSelect(index - 1)}
          aria-label={isAz ? 'Əvvəlki düşüncə' : 'Previous reflection'}
          className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white px-2.5 py-1 text-[11px] font-medium text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] cursor-pointer"
        >
          <ChevronLeft className="h-3 w-3" aria-hidden="true" />
          <span>{isAz ? 'Əvvəlki' : 'Prev'}</span>
        </button>

        <div className="flex items-center gap-1" role="tablist" aria-label={isAz ? 'Düşüncə seçin' : 'Choose reflection'}>
          {reflections.map((_, idx) => {
            const active = idx === index;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={isAz ? `Düşüncə ${idx + 1}` : `Reflection ${idx + 1}`}
                onClick={() => handleSelect(idx)}
                className={`h-6 w-6 border font-mono-num text-[11px] transition cursor-pointer ${
                  active
                    ? 'border-[var(--rose-accent)] bg-[var(--rose-accent)] font-semibold text-white'
                    : 'border-[#dfb8c8] bg-[#fff9fb] text-[var(--ink-soft)] hover:border-[var(--rose-accent)]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleSelect(index + 1)}
          aria-label={isAz ? 'Növbəti düşüncə' : 'Next reflection'}
          className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white px-2.5 py-1 text-[11px] font-medium text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] cursor-pointer"
        >
          <span>{isAz ? 'Növbəti' : 'Next'}</span>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
