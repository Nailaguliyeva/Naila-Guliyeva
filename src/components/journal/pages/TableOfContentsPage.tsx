import React from 'react';
import {
  AUTHOR_HIDDEN_NOTES,
  JOURNAL_CHAPTERS,
  PROFILE,
  SCENE_ASSETS,
  type JournalChapterId,
} from '../../../data/journalData';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_AUTHOR_NOTES, AZ_CHAPTERS, AZ_PROFILE } from '../../../i18n/azData';
import { AuthorNoteSticker } from '../AuthorNoteSticker';

interface TableOfContentsPageProps {
  onSelectChapter: (id: JournalChapterId) => void;
  visitedChapters?: JournalChapterId[];
}

export const TableOfContentsPage: React.FC<TableOfContentsPageProps> = ({
  onSelectChapter,
  visitedChapters = [],
}) => {
  const { isAz } = useLanguage();
  const chapters = JOURNAL_CHAPTERS.filter((c) => c.id !== 'toc');
  const discoveredCount = chapters.filter((c) => visitedChapters.includes(c.id)).length;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left Spread: Diary Frontispiece, Pressed Botanical Scrap & Dedication */}
      <div className="relative flex flex-col justify-between lg:col-span-5">
        <div className="space-y-5">
          <div className="text-xs font-medium tracking-wider text-[var(--rose-accent)]">
            {isAz
              ? `${AZ_PROFILE.university} · ${AZ_PROFILE.course}`
              : `${PROFILE.university} · ${PROFILE.course}`}
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-[var(--ink-plum)] sm:text-5xl">
            {isAz ? AZ_PROFILE.brandTitle : "Naila's Little World"}
          </h1>

          <p className="font-hand text-2xl leading-relaxed text-[var(--ink-soft)]">
            {isAz
              ? 'Gecə ulduzlarını izləməkdən, universitet xatirələrindən, sakit kitablardan, sevimli mahnılardan və səhifələr arasında gizlənmiş kiçik sirlərdən ibarət çəhrayı xatirə jurnalı.'
              : 'A pink scrapbook journal of late-night stargazing, university milestones, quiet books, favorite songs, and tiny secrets tucked between pages.'}
          </p>

          {/* Pressed Flowers Specimen Scrap + Pink Lily Botanical Scrapbook Sticker */}
          <div className="relative mt-4 flex flex-wrap items-end gap-4">
            <div className="relative inline-block max-w-[240px] -rotate-2 bg-[#fffdf8] p-2.5 shadow-md border border-[#e3c7d1]">
              <div
                aria-hidden="true"
                className="washi-tape washi-rose pointer-events-none absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 rotate-2"
              />
              <img
                src={SCENE_ASSETS.pressedFlowers}
                alt={isAz ? 'Pambıq kağızda qurudulmuş çəhrayı qızılgüllər' : 'Pressed blush roses on cotton paper'}
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover"
              />
              <p className="font-hand mt-1.5 text-center text-lg text-[var(--ink-soft)]">
                {isAz ? 'qurudulmuş qızılgül · fəsil göstəricisi' : 'pressed rose specimens · chapter index'}
              </p>
            </div>

            <img
              src="/assets/aistudio/Elegant_Pink_Lily_Flower_Sticker_for_Scrapbooks_and_Phone_Cases_76659e3e.jpg"
              alt="Pink lily scrapbook flower sticker"
              loading="lazy"
              className="pointer-events-none h-24 w-24 shrink-0 rotate-6 object-contain mix-blend-multiply drop-shadow-[0_4px_10px_rgba(128,44,76,0.18)] sm:h-28 sm:w-28"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#d7b0c0] pt-4">
          <AuthorNoteSticker
            note={isAz ? AZ_AUTHOR_NOTES.toc : AUTHOR_HIDDEN_NOTES.toc}
            label={isAz ? 'Jurnal ipucu' : 'Journal tip'}
          />
          <span className="font-hand text-xl text-[var(--rose-accent)]">
            {isAz ? 'Fəsli çevir →' : 'Turn a chapter →'}
          </span>
        </div>
      </div>

      {/* Right Spread: Ruled Paper Table of Contents Ledger */}
      <div className="paper-lined relative border border-[#e4c6d2] p-6 shadow-sm sm:p-8 lg:col-span-7">
        {/* Decorative Gold Washi Corner Strip */}
        <div
          aria-hidden="true"
          className="washi-tape washi-gold pointer-events-none absolute -top-2.5 right-6 h-4 w-24 rotate-3"
        />

        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#d9b3c3] pb-2.5">
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)]">
            {isAz ? 'Mündəricat' : 'Table of Contents'}
          </h2>
          <span className="font-hand text-xl text-[var(--rose-accent)]">
            {isAz
              ? discoveredCount === 0
                ? 'İçəridə altı fəsil'
                : discoveredCount === chapters.length
                  ? 'Bütün 6 fəsil kəşf edildi ♡'
                  : `${chapters.length} fəsildən ${discoveredCount}-i kəşf edildi`
              : discoveredCount === 0
                ? 'Six chapters inside'
                : discoveredCount === chapters.length
                  ? 'All 6 chapters explored ♡'
                  : `${discoveredCount} of ${chapters.length} chapters discovered`}
          </span>
        </div>

        <ol className="space-y-2">
          {chapters.map((ch, idx) => {
            const isVisited = visitedChapters.includes(ch.id);
            const chLabel = isAz ? AZ_CHAPTERS[ch.id].label : ch.label;
            const chNote = isAz ? AZ_CHAPTERS[ch.id].scrapNote : ch.scrapNote;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  className="group flex w-full items-baseline justify-between gap-4 border-b border-dotted border-[#d9b3c3] py-2.5 text-left transition-all hover:pl-2 cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-num text-xs font-semibold text-[var(--rose-accent)]">
                      0{idx + 1}.
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-2xl font-semibold text-[var(--ink-plum)] transition-colors group-hover:text-[var(--rose-accent)]">
                          {chLabel}
                        </span>
                        {isVisited && (
                          <span className="font-hand -rotate-2 border border-dashed border-[#c35b82]/60 bg-[#fff2f6] px-2 py-0.5 text-sm leading-none text-[var(--rose-accent)]">
                            {isAz ? 'Kəşf edildi ✓' : 'Explored ✓'}
                          </span>
                        )}
                      </div>
                      <p className="font-hand text-base text-[var(--ink-soft)]">{chNote}</p>
                    </div>
                  </div>
                  <span className="font-hand shrink-0 text-xl text-[var(--rose-accent)] opacity-80 transition-transform group-hover:translate-x-1">
                    {isAz ? (isVisited ? 'yenidən aç →' : 'aç →') : isVisited ? 'revisit →' : 'open →'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Ink Postage Stamp Seal in Bottom Corner */}
        <div
          aria-hidden="true"
          className="mt-6 flex justify-end"
        >
          <div className="-rotate-6 border-2 border-dashed border-[#a63460]/55 px-3.5 py-1.5 text-center">
            <div className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
              {isAz ? 'ADA Universiteti · Bakı' : 'ADA University · Baku'}
            </div>
            <div className="font-hand text-base text-[var(--ink-plum)]">
              {isAz ? 'Şəxsi Dünya Arxivi' : 'Personal World Archive'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
