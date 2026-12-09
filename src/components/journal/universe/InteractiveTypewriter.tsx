import React, { useMemo, useState } from 'react';
import { Keyboard, X, ArrowRight, Sparkles } from 'lucide-react';
import {
  ABOUT_ENTRIES,
  AUTHOR_HIDDEN_NOTES,
  BOOK_COLLECTION,
  MUSIC_PLAYLIST,
  PERSONAL_TIMELINE,
  UNIVERSITY_PROJECTS,
  type JournalChapterId,
} from '../../../data/journalData';
import { NAILA_PERSONAL_THOUGHTS } from '../../../data/bottleQuotes.js';
import { AZ_ABOUT, AZ_BOOKS, AZ_PROJECTS, AZ_TIMELINE } from '../../../i18n/azData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { useUniverse } from './UniverseContext';

interface InteractiveTypewriterProps {
  open: boolean;
  onClose: () => void;
  onNavigateChapter: (id: JournalChapterId) => void;
}

interface SearchHit {
  id: string;
  chapterId: JournalChapterId;
  chapterTitle: string;
  excerpt: string;
  keywords: string;
}

const QUICK_TOPICS_EN = ['ADA', '656.6', 'Logic Gates', 'books', 'music', 'hope', 'dreams'];
const QUICK_TOPICS_AZ = ['ADA', '656.6', 'Logic Gates', 'kitab', 'musiqi', 'ümid', 'xəyallar'];

/**
 * Experience 07 — The Interactive Typewriter.
 * Strictly deterministic index over Naila's EXISTING authentic writings, projects,
 * books, songs, and thoughts. Zero AI chatbot or fabricated biographical text.
 */
export const InteractiveTypewriter: React.FC<InteractiveTypewriterProps> = ({
  open,
  onClose,
  onNavigateChapter,
}) => {
  const { isAz } = useLanguage();
  const { unlockSecretUniverse, secretUniverseUnlocked, pulseFormation } = useUniverse();
  const [query, setQuery] = useState('');
  const [keyPressCount, setKeyPressCount] = useState(0);
  const [secretUnlockedNotice, setSecretUnlockedNotice] = useState(false);

  const index = useMemo<SearchHit[]>(() => {
    const entries: SearchHit[] = [];

    // 1. About Entries & Timeline
    ABOUT_ENTRIES.entry01Paragraphs.forEach((p, idx) => {
      const azP = AZ_ABOUT.entry01Paragraphs[idx] || p;
      entries.push({
        id: `about-1-${idx}`,
        chapterId: 'about',
        chapterTitle: isAz ? 'Haqqımda · Mən kiməm?' : 'About Me · Who am I?',
        excerpt: isAz ? azP : p,
        keywords: `${p} ${azP} 656.6 ADA developer website AI`,
      });
    });

    PERSONAL_TIMELINE.forEach((node) => {
      const azNode = AZ_TIMELINE[node.id];
      entries.push({
        id: `tl-${node.id}`,
        chapterId: 'about',
        chapterTitle: isAz ? `Zaman Xətti · ${azNode?.step || node.step}` : `Timeline · ${node.step}`,
        excerpt: isAz && azNode ? `${azNode.title} — ${azNode.handwrittenNote}` : `${node.title} — ${node.handwrittenNote}`,
        keywords: `${node.title} ${node.handwrittenNote} ${azNode?.title || ''} ${azNode?.handwrittenNote || ''} exam ADA dream`,
      });
    });

    // 2. Projects
    UNIVERSITY_PROJECTS.forEach((proj) => {
      const azP = AZ_PROJECTS[proj.id];
      entries.push({
        id: `proj-${proj.id}`,
        chapterId: 'projects',
        chapterTitle: isAz ? `Layihələr · ${proj.title}` : `Projects · ${proj.title}`,
        excerpt: isAz && azP ? azP.shortDescription : proj.shortDescription,
        keywords: `${proj.title} ${proj.shortDescription} ${azP?.shortDescription || ''} robotics AI logic`,
      });
    });

    // 3. Books & Music
    BOOK_COLLECTION.forEach((book) => {
      const azB = AZ_BOOKS[book.id];
      const snippet = (isAz && azB ? azB.synopsis : book.synopsis) || book.reflections[0] || '';
      entries.push({
        id: `book-${book.id}`,
        chapterId: 'hobbies',
        chapterTitle: isAz ? `Kitabxana · ${azB?.displayTitle || book.title}` : `Bookshelf · ${book.displayTitle || book.title}`,
        excerpt: `${book.title} (${book.author}) — ${snippet}`,
        keywords: `${book.title} ${book.author} ${book.synopsis} ${azB?.synopsis || ''} books reading kitab`,
      });
    });

    MUSIC_PLAYLIST.forEach((song) => {
      entries.push({
        id: `song-${song.id}`,
        chapterId: 'hobbies',
        chapterTitle: isAz ? 'Musiqi Güşəsi' : 'Music Corner',
        excerpt: `${song.title} — ${song.artist}`,
        keywords: `${song.title} ${song.artist} music song playlist mahnı`,
      });
    });

    // 4. Genuine Personal Ocean Thoughts & Hidden Notes
    NAILA_PERSONAL_THOUGHTS.forEach((note) => {
      entries.push({
        id: `naila-${note.id}`,
        chapterId: 'ocean-game',
        chapterTitle: isAz ? 'Okean Oyunu · Şəxsi Qeyd' : 'Ocean Game · Personal Thought',
        excerpt: note.text,
        keywords: `${note.text} hope hobbies tired finals`,
      });
    });

    entries.push({
      id: 'note-toc',
      chapterId: 'toc',
      chapterTitle: isAz ? 'Jurnal Qeydi' : 'Journal Note',
      excerpt: AUTHOR_HIDDEN_NOTES.toc,
      keywords: `${AUTHOR_HIDDEN_NOTES.toc} stickers bookmark stars`,
    });

    return entries;
  }, [isAz]);

  if (!open) return null;

  const clean = query.trim().toLowerCase();
  const isSecretCode =
    clean === 'moonlight' ||
    clean === 'observatory' ||
    clean === 'ulduz' ||
    clean === 'ay';

  const matches = clean
    ? index.filter(
        (hit) =>
          hit.excerpt.toLowerCase().includes(clean) ||
          hit.keywords.toLowerCase().includes(clean) ||
          hit.chapterTitle.toLowerCase().includes(clean)
      ).slice(0, 5)
    : index.slice(0, 3);

  const handleInputChange = (val: string) => {
    setQuery(val);
    setKeyPressCount((c) => c + 1);
    journalAudio.playPaperRustle();

    const lower = val.trim().toLowerCase();
    if (
      lower === 'moonlight' ||
      lower === 'observatory' ||
      lower === 'ulduz'
    ) {
      if (!secretUniverseUnlocked) {
        unlockSecretUniverse();
        setSecretUnlockedNotice(true);
      }
      pulseFormation('constellation', 4000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAz ? 'İnteraktiv Yazı Makinası' : 'The Interactive Typewriter'}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#23101b]/75 p-4"
    >
      <div className="paper-vellum relative w-full max-w-2xl overflow-hidden rounded-[20px] border-2 border-[#c89260] p-5 shadow-[0_32px_80px_rgba(24,8,16,0.6)] animate-letter-unfold sm:p-7">
        <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#cfa79e] pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6b2c2] bg-white text-[var(--rose-accent)]">
              <Keyboard className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
                {isAz ? 'Orijinal Jurnal Axtarışı' : 'Authentic Archive Index'}
              </span>
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-plum)] sm:text-3xl">
                {isAz ? 'İnteraktiv Yazı Makinası' : 'The Interactive Typewriter'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAz ? 'Yazı makinasını bağla' : 'Close typewriter'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d6b2c2] bg-white text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Paper Sheet Rolled Into Typewriter Platen */}
        <div className="paper-lined mt-4 border border-[#dfb8c8] p-4 shadow-inner">
          <label htmlFor="typewriter-query" className="font-mono-num block text-[11px] uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz
              ? 'Mövzu yazın — jurnaldan həqiqi qeydlər çıxsın (ipucu: ulduzlar haqqında "ulduz" və ya "moonlight" yoxla)'
              : 'Type a topic to surface Naila’s real entries (hint: try "moonlight")'}
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              id="typewriter-query"
              type="text"
              value={query}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder={isAz ? 'Məsələn: ADA, kitab, musiqi, xəyal...' : 'e.g. ADA, 656.6, books, hope, music...'}
              className="w-full border border-[#d6b2c2] bg-white px-3.5 py-2 font-mono-num text-sm text-[var(--ink-plum)] focus:border-[var(--rose-accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="border border-[#d6b2c2] bg-white px-3 py-2 text-xs font-medium text-[var(--ink-soft)] hover:border-[var(--rose-accent)] cursor-pointer"
              >
                {isAz ? 'Təmizlə' : 'Clear'}
              </button>
            )}
          </div>

          {/* Clickable Quick Topic Keys */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(isAz ? QUICK_TOPICS_AZ : QUICK_TOPICS_EN).map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => handleInputChange(topic)}
                className="border border-[#d8b4c4] bg-[#fffaf7] px-2.5 py-1 font-mono-num text-[11px] font-medium text-[var(--ink-plum)] shadow-2xs transition active:translate-y-0.5 hover:border-[var(--rose-accent)] cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {(isSecretCode || secretUnlockedNotice) && (
          <div className="mt-3 flex items-center gap-2 border border-[#e3be84] bg-[#2a183b] px-4 py-2.5 text-xs text-[#fde7be]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#f3cf98]" aria-hidden="true" />
            <span>
              {isAz
                ? 'Gizli Ay İşıqlı Rəsədxana Kainatı açıldı! Yuxarıdakı paneldən istənilən vaxt keçid edə bilərsiniz.'
                : 'Secret Moonlit Rose Observatory Universe unlocked! Switch anytime from the top journal bar.'}
            </span>
          </div>
        )}

        {/* Matched Real Entries */}
        <div className="mt-4 max-h-[260px] space-y-2.5 overflow-y-auto pr-1">
          {matches.length === 0 ? (
            <p className="py-6 text-center text-xs text-[var(--ink-soft)]">
              {isAz
                ? 'Bu sözə uyğun mövcud jurnal qeydi tapılmadı. Başqa bir açar söz yoxlayın.'
                : 'No matching journal entry found for that word yet. Try another keyword from Naila’s world.'}
            </p>
          ) : (
            matches.map((hit) => (
              <div
                key={hit.id}
                className="flex flex-col justify-between gap-2 border border-[#dfc0cd] bg-white/95 p-3.5 shadow-2xs sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="font-mono-num text-[10px] font-semibold uppercase tracking-wider text-[var(--rose-accent)]">
                    {hit.chapterTitle}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--ink-plum)]">
                    {hit.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    journalAudio.playPageTurn();
                    onNavigateChapter(hit.chapterId);
                    onClose();
                  }}
                  className="inline-flex shrink-0 items-center gap-1 self-start border border-[var(--rose-accent)] bg-[#fff5f8] px-3 py-1.5 text-[11px] font-semibold text-[var(--rose-accent)] transition hover:bg-[var(--rose-accent)] hover:text-white cursor-pointer sm:self-center"
                >
                  <span>{isAz ? 'Fəslə keç' : 'Open chapter'}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Visual Mechanical Keybar Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-dotted border-[#cfa79e] pt-2.5 font-mono-num text-[10px] text-[var(--ink-soft)]">
          <span>
            {isAz
              ? `Düymə səsi: ${keyPressCount} vuruş`
              : `Typewriter keys struck: ${keyPressCount}`}
          </span>
          <span>{isAz ? '100% Nailənin həqiqi qeydləri' : '100% existing journal entries'}</span>
        </div>
      </div>
    </div>
  );
};
