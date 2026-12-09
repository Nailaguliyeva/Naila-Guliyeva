import React, { useState } from 'react';
import type { JournalChapterId } from '../../data/journalData';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';
import { AZ_WINDOW_SCENES } from '../../i18n/azData';
import { useUniverse } from './universe/UniverseContext';

export type WindowWeatherScene =
  | 'night-stars'
  | 'sunny-morning'
  | 'soft-afternoon'
  | 'rainy-afternoon'
  | 'colorful-hobbies'
  | 'golden-sunrise';

interface StoryWindowProps {
  chapterId: JournalChapterId;
  inBookshelfSubtab?: boolean;
  isClosingEnding?: boolean;
}

const SCENE_META: Record<
  WindowWeatherScene,
  {
    title: string;
    caption: string;
    skyClass: string;
  }
> = {
  'night-stars': {
    title: 'Starry Night',
    caption: 'Quiet stars and moonlight drifting over open water outside the journal.',
    skyClass: 'from-[#0d152e] via-[#1c284e] to-[#2e3b64]',
  },
  'sunny-morning': {
    title: 'Sunny Morning',
    caption: 'Warm morning sunlight resting softly across the windowsill.',
    skyClass: 'from-[#8fc8eb] via-[#cde8f6] to-[#fce7d2]',
  },
  'soft-afternoon': {
    title: 'Gentle Afternoon',
    caption: 'Calm daylight and drifting cirrus clouds above campus desks.',
    skyClass: 'from-[#9ac3e8] via-[#d2e4f4] to-[#f4e4dc]',
  },
  'rainy-afternoon': {
    title: 'Rainy Afternoon',
    caption: 'Soft rain tapping against the glass—perfect weather for reading books.',
    skyClass: 'from-[#5f728f] via-[#8396ad] to-[#b6c0ce]',
  },
  'colorful-hobbies': {
    title: 'Bright Daydream',
    caption: 'Warm pastel clouds glowing in rose, apricot, and soft sky tones.',
    skyClass: 'from-[#d99ec2] via-[#f7c8b8] to-[#b8dff2]',
  },
  'golden-sunrise': {
    title: 'Golden Sunrise',
    caption: 'First golden dawn light rising softly above blush morning clouds.',
    skyClass: 'from-[#d9849e] via-[#f4b98f] to-[#ffecc6]',
  },
};

export function resolveWindowScene(
  chapterId: JournalChapterId,
  inBookshelfSubtab?: boolean,
  isClosingEnding?: boolean
): WindowWeatherScene {
  if (isClosingEnding || chapterId === 'secret-message') return 'golden-sunrise';
  if (chapterId === 'ocean-game') return 'night-stars';
  if (chapterId === 'hobbies') {
    return inBookshelfSubtab ? 'rainy-afternoon' : 'colorful-hobbies';
  }
  if (chapterId === 'projects') return 'soft-afternoon';
  return 'sunny-morning';
}

const RAINDROPS = [
  { left: '14%', delay: '0s' },
  { left: '29%', delay: '0.45s' },
  { left: '46%', delay: '0.18s' },
  { left: '63%', delay: '0.72s' },
  { left: '78%', delay: '0.33s' },
  { left: '89%', delay: '0.9s' },
];

/**
 * Decorative arched wooden window embedded in the journal's desk header,
 * reflecting the storytelling atmosphere of the visitor's current chapter.
 */
export const StoryWindow: React.FC<StoryWindowProps> = ({
  chapterId,
  inBookshelfSubtab = false,
  isClosingEnding = false,
}) => {
  const { isAz } = useLanguage();
  const { alternateUniverseActive } = useUniverse();
  const [captionOpen, setCaptionOpen] = useState(false);
  const scene = alternateUniverseActive
    ? 'night-stars'
    : resolveWindowScene(chapterId, inBookshelfSubtab, isClosingEnding);
  const meta = SCENE_META[scene];
  const displayTitle = isAz ? AZ_WINDOW_SCENES[scene].title : meta.title;
  const displayCaption = isAz ? AZ_WINDOW_SCENES[scene].caption : meta.caption;

  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        onClick={() => {
          journalAudio.playPaperRustle();
          setCaptionOpen((prev) => !prev);
        }}
        aria-expanded={captionOpen}
        aria-label={
          isAz
            ? `Jurnaldan kənardakı pəncərə: ${displayTitle}. ${displayCaption}`
            : `Window outside the journal: ${displayTitle}. ${displayCaption}`
        }
        title={
          isAz
            ? `${displayTitle} — pəncərə qeydini oxumaq üçün kliklə`
            : `${displayTitle} — click to read window note`
        }
        className="group relative h-[76px] w-[124px] overflow-hidden rounded-t-full border-[3px] border-[#8b5d47] bg-[#2a1c24] shadow-[inset_0_2px_10px_rgba(0,0,0,0.28),0_6px_14px_rgba(68,26,40,0.2)] transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
      >
        {/* Dynamic Sky Layer with Smooth Crossfade Transition */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${meta.skyClass} transition-all duration-1000`}
        />

        {/* Moon & Stars (Night / Ocean Game) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
            scene === 'night-stars' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="absolute top-3 right-5 h-4 w-4 rounded-full bg-[#fff5dc] shadow-[0_0_12px_#fff5dc]" />
          <span className="absolute top-4 left-5 h-1 w-1 rounded-full bg-white" />
          <span className="absolute top-7 left-10 h-1.5 w-1.5 rounded-full bg-amber-100" />
          <span className="absolute top-5 left-16 h-1 w-1 rounded-full bg-white" />
        </div>

        {/* Warm Sun & Dawn Rays (Sunny Morning / Golden Sunrise) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
            scene === 'sunny-morning' || scene === 'golden-sunrise' || scene === 'colorful-hobbies'
              ? 'opacity-100'
              : 'opacity-0'
          }`}
        >
          <span
            className={`absolute rounded-full transition-all duration-1000 ${
              scene === 'golden-sunrise'
                ? 'bottom-1 left-1/2 h-8 w-8 -translate-x-1/2 bg-[#ffeaaf] shadow-[0_0_22px_#ffd382]'
                : 'top-3 right-5 h-6 w-6 bg-[#fff3c4] shadow-[0_0_18px_#ffe29a]'
            }`}
          />
        </div>

        {/* Soft Drifting Clouds */}
        <div
          aria-hidden="true"
          className={`animate-window-cloud pointer-events-none absolute inset-x-0 bottom-3 flex justify-around transition-opacity duration-1000 ${
            scene === 'night-stars' ? 'opacity-20' : 'opacity-80'
          }`}
        >
          <span className="h-3.5 w-11 rounded-full bg-white/75 blur-[0.5px]" />
          <span className="mt-1.5 h-3 w-9 rounded-full bg-white/65 blur-[0.5px]" />
        </div>

        {/* Falling Raindrops on Windowpane (Bookshelf Rainy Afternoon) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            scene === 'rainy-afternoon' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {RAINDROPS.map((drop, i) => (
            <span
              key={i}
              className="animate-window-rain absolute top-0 h-3.5 w-[1.5px] rounded-full bg-white/75"
              style={{ left: drop.left, animationDelay: drop.delay }}
            />
          ))}
        </div>

        {/* Realistic Wooden Window Mullions + Cursor-Shifting Specular Glass Reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[2.5px] -translate-x-1/2 bg-[#8b5d47]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[54%] h-[2.5px] bg-[#8b5d47]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-black/10 transition-transform duration-150"
          style={{
            transform: 'translate3d(calc(var(--universe-mx, 0) * 10px), calc(var(--universe-my, 0) * 6px), 0)',
          }}
        />
      </button>

      {/* Painted Wooden Sill Label */}
      <span className="font-hand -mt-0.5 border border-[#cfa792] bg-[#fffaf5] px-2.5 py-0.5 text-sm leading-none text-[var(--ink-soft)] shadow-xs">
        {displayTitle}
      </span>

      {captionOpen && (
        <div className="torn-paper-edge paper-vellum animate-letter-unfold absolute top-full z-40 mt-2 w-56 border border-[#dfc19b] p-3 text-center shadow-xl">
          <div className="font-mono-num text-[10px] font-semibold uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz ? `Pəncərədən Kənar · ${displayTitle}` : `Outside Window · ${displayTitle}`}
          </div>
          <p className="font-hand mt-1 text-lg leading-snug text-[#462734]">{displayCaption}</p>
        </div>
      )}
    </div>
  );
};
