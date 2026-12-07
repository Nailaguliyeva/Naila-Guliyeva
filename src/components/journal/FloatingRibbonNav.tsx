import React, { useEffect } from 'react';
import { Bookmark, Home, Volume2, VolumeX, RotateCcw, X, Globe } from 'lucide-react';
import { JOURNAL_CHAPTERS, type JournalChapterId } from '../../data/journalData';
import { useLanguage } from '../../i18n/LanguageContext';
import { AZ_CHAPTERS } from '../../i18n/azData';

interface FloatingRibbonNavProps {
  open: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  currentChapterId: JournalChapterId;
  currentChapterNumber: string;
  currentChapterLabel: string;
  onSelectChapter: (id: JournalChapterId) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onReplayIntro: () => void;
  visitedChapters?: JournalChapterId[];
}

export const FloatingRibbonNav: React.FC<FloatingRibbonNavProps> = ({
  open,
  onToggleOpen,
  onClose,
  currentChapterId,
  currentChapterNumber,
  currentChapterLabel,
  onSelectChapter,
  isMuted,
  onToggleMute,
  onReplayIntro,
  visitedChapters = [],
}) => {
  const { lang, toggleLang, isAz } = useLanguage();
  const numberedChapters = JOURNAL_CHAPTERS.filter((c) => c.id !== 'toc');
  const discoveredCount = numberedChapters.filter((c) => visitedChapters.includes(c.id)).length;
  const resolvedCurrentLabel = isAz ? AZ_CHAPTERS[currentChapterId].label : currentChapterLabel;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePick = (id: JournalChapterId) => {
    onSelectChapter(id);
    onClose();
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      {/* Miniature Table of Contents Popover */}
      {open && (
        <div
          id="miniature-toc-drawer"
          role="dialog"
          aria-label={isAz ? 'Mini mündəricat' : 'Miniature table of contents'}
          className="torn-paper-edge paper-vellum mb-3 w-[300px] border-2 border-[#c89260] p-4 shadow-[0_24px_48px_-12px_rgba(48,14,28,0.45)] animate-letter-unfold sm:w-[336px]"
        >
          <div className="flex items-center justify-between border-b border-dashed border-[#cfa79e] pb-2.5">
            <div>
              <span className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
                {isAz
                  ? `Lent Əlfəcin · ${discoveredCount}/${numberedChapters.length} kəşf edildi`
                  : `Ribbon Bookmark · ${discoveredCount}/${numberedChapters.length} explored`}
              </span>
              <h3 className="font-display text-xl font-semibold text-[var(--ink-plum)]">
                {isAz ? 'Mini Mündəricat' : 'Miniature Contents'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={isAz ? 'Əlfəcin menyusunu bağla' : 'Close bookmark menu'}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#d6b2c2] bg-white text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Return to Beginning (Table of Contents Cover) */}
          <button
            type="button"
            onClick={() => handlePick('toc')}
            className={`mt-3 flex w-full items-center justify-between border px-3 py-2 text-left text-xs transition cursor-pointer ${
              currentChapterId === 'toc'
                ? 'border-[var(--rose-accent)] bg-[#fff0f6] font-semibold text-[var(--rose-accent)]'
                : 'border-[#dec0a5] bg-[#fffdf9] text-[var(--ink-plum)] hover:border-[var(--rose-accent)]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Home className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
              <span>{isAz ? 'Başlanğıca qayıt (Mündəricat)' : 'Return to Beginning (Index)'}</span>
            </span>
            <span className="font-mono-num text-[10px] opacity-75">00</span>
          </button>

          {/* Six Numbered Chapters */}
          <ol className="mt-2.5 space-y-1">
            {numberedChapters.map((ch) => {
              const active = ch.id === currentChapterId;
              const visited = visitedChapters.includes(ch.id);
              const chLabel = isAz ? AZ_CHAPTERS[ch.id].label : ch.label;
              return (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => handlePick(ch.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex w-full items-center justify-between gap-2 border-b border-dotted border-[#d8b4c4] px-2.5 py-2 text-left transition cursor-pointer ${
                      active
                        ? 'bg-[#fff2f6] font-semibold text-[var(--rose-accent)]'
                        : 'text-[var(--ink-plum)] hover:bg-white/75'
                    }`}
                  >
                    <span className="flex items-baseline gap-2 truncate">
                      <span className="font-mono-num text-[11px] font-semibold text-[var(--rose-accent)]">
                        {ch.number}.
                      </span>
                      <span className="font-display text-lg leading-tight truncate">
                        {chLabel}
                      </span>
                    </span>
                    {active ? (
                      <span className="font-hand shrink-0 text-base text-[var(--rose-accent)]">
                        {isAz ? 'oxunur ✦' : 'reading ✦'}
                      </span>
                    ) : visited ? (
                      <span className="font-hand shrink-0 text-sm text-[var(--rose-accent)]/85">
                        {isAz ? 'kəşf edildi ✓' : 'explored ✓'}
                      </span>
                    ) : (
                      <span className="font-mono-num shrink-0 text-[10px] text-[var(--ink-soft)] opacity-70">
                        {isAz ? 'aç →' : 'go →'}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Quick Sound, Language & Replay Intro Footer */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-dashed border-[#cfa79e] pt-2.5">
            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white/90 px-2.5 py-1.5 text-[11px] font-medium text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
              )}
              <span>{isAz ? (isMuted ? 'Səs yox' : 'Səs var') : isMuted ? 'Sound Off' : 'Sound On'}</span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white/90 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--rose-accent)] hover:border-[var(--rose-accent)] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'az' ? 'AZ · EN' : 'EN · AZ'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayIntro();
              }}
              className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white/90 px-2.5 py-1.5 text-[11px] font-medium text-[var(--ink-soft)] hover:border-[var(--rose-accent)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isAz ? 'Giriş' : 'Replay Intro'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Satin Ribbon Bookmark Trigger */}
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={open}
        aria-controls="miniature-toc-drawer"
        aria-label={
          isAz
            ? `Jurnal fəsilləri menyusunu aç. Hazırda Fəsil ${currentChapterNumber}: ${resolvedCurrentLabel}`
            : `Open journal chapters menu. Currently on Chapter ${currentChapterNumber}: ${resolvedCurrentLabel}`
        }
        className="group flex items-center gap-2.5 rounded-full border-2 border-[#e3be84] bg-gradient-to-r from-[#8f264e] via-[#7a1e41] to-[#631533] px-4 py-2.5 text-left text-[#fff6ee] shadow-[0_12px_28px_rgba(52,14,29,0.42)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
      >
        <Bookmark className="h-4 w-4 shrink-0 text-[#f2cb8d]" aria-hidden="true" />
        <div className="leading-tight">
          <div className="font-mono-num text-[9px] uppercase tracking-widest text-[#f3cf98]">
            {isAz ? `Fəsil ${currentChapterNumber} · Fəsillər` : `Ch. ${currentChapterNumber} · Chapters`}
          </div>
          <div className="font-hand max-w-[140px] truncate text-lg leading-none">
            {resolvedCurrentLabel}
          </div>
        </div>
      </button>
    </div>
  );
};
