import type { JournalChapterId } from '../../../data/journalData';
import type { Language } from '../../../i18n/LanguageContext';
import { AZ_TRANSITION_TITLES } from '../../../i18n/azData';

export type TransitionKind =
  | 'journal-alive'
  | 'butterfly-journey'
  | 'polaroid-journey'
  | 'cloud-fall'
  | 'giant-book'
  | 'ink-bloom'
  | 'underwater-passage'
  | 'liquid-glass'
  | 'stardust-explosion'
  | 'window-world'
  | 'golden-hour'
  | 'detail-zoom'
  | 'magical-clock';

export interface ActiveTransitionPlan {
  id: number;
  kind: TransitionKind;
  fromId: JournalChapterId;
  toId: JournalChapterId;
  targetTitle: string;
  targetSubtitle: string;
  durationMs: number;
  swapAtMs: number;
  direction: 'next' | 'prev';
}

const CHAPTER_TITLES: Record<JournalChapterId, { title: string; subtitle: string }> = {
  toc: { title: 'Table of Contents', subtitle: 'The Journal Index' },
  home: { title: 'Home', subtitle: 'Chapter 01 · Warm Lamp & Polaroid' },
  about: { title: 'About Me', subtitle: 'Chapter 02 · Past, Present & Dreams' },
  projects: { title: 'University Projects', subtitle: 'Chapter 03 · ADA Case Files' },
  hobbies: { title: 'Hobbies & Interests', subtitle: 'Chapter 04 · Bookshelf & Vinyl' },
  'ocean-game': { title: 'The Ocean Remembers', subtitle: 'Chapter 05 · Messages in Bottles' },
  'secret-message': { title: 'Secret Message', subtitle: 'Chapter 06 · Sealed Blush Envelope' },
};

const NON_ADJACENT_POOL: TransitionKind[] = [
  'journal-alive',
  'stardust-explosion',
  'liquid-glass',
  'window-world',
  'golden-hour',
  'detail-zoom',
  'magical-clock',
];

/**
 * Selects a distinct, story-aware cinematic transition for every chapter pair
 * while preserving the named signature chapter transitions and avoiding repetition.
 */
export function resolveChapterTransition(
  fromId: JournalChapterId,
  toId: JournalChapterId,
  direction: 'next' | 'prev',
  jumpSequenceCount: number,
  lang: Language = 'en'
): Omit<ActiveTransitionPlan, 'id'> {
  const meta = lang === 'az' ? AZ_TRANSITION_TITLES[toId] : CHAPTER_TITLES[toId];
  let kind: TransitionKind = 'journal-alive';

  // Canonical directed chapter-to-chapter journeys
  if (fromId === 'home' && toId === 'about') {
    kind = 'butterfly-journey';
  } else if (fromId === 'about' && toId === 'projects') {
    kind = 'polaroid-journey';
  } else if (fromId === 'projects' && toId === 'hobbies') {
    kind = 'cloud-fall';
  } else if (fromId === 'hobbies' && toId === 'ocean-game') {
    kind = 'ink-bloom';
  } else if (fromId === 'ocean-game' && toId === 'secret-message') {
    kind = 'underwater-passage';
  } else if (fromId === 'toc' && toId === 'home') {
    kind = 'journal-alive';
  } else if (fromId === 'toc' && toId === 'about') {
    kind = 'stardust-explosion';
  } else if (fromId === 'toc' && toId === 'projects') {
    kind = 'window-world';
  } else if (fromId === 'toc' && toId === 'hobbies') {
    kind = 'giant-book';
  } else if (fromId === 'toc' && toId === 'ocean-game') {
    kind = 'liquid-glass';
  } else if (fromId === 'toc' && toId === 'secret-message') {
    kind = 'detail-zoom';
  } else if (toId === 'toc') {
    kind = jumpSequenceCount % 2 === 0 ? 'journal-alive' : 'magical-clock';
  } else if (toId === 'ocean-game') {
    kind = 'ink-bloom';
  } else if (toId === 'secret-message') {
    kind = 'golden-hour';
  } else if (direction === 'prev') {
    kind = jumpSequenceCount % 2 === 0 ? 'magical-clock' : 'golden-hour';
  } else {
    kind = NON_ADJACENT_POOL[jumpSequenceCount % NON_ADJACENT_POOL.length];
  }

  const timings: Record<TransitionKind, { durationMs: number; swapAtMs: number }> = {
    'journal-alive': { durationMs: 1450, swapAtMs: 740 },
    'butterfly-journey': { durationMs: 1480, swapAtMs: 760 },
    'polaroid-journey': { durationMs: 1380, swapAtMs: 710 },
    'cloud-fall': { durationMs: 1420, swapAtMs: 720 },
    'giant-book': { durationMs: 1480, swapAtMs: 760 },
    'ink-bloom': { durationMs: 1440, swapAtMs: 740 },
    'underwater-passage': { durationMs: 1520, swapAtMs: 780 },
    'liquid-glass': { durationMs: 1360, swapAtMs: 690 },
    'stardust-explosion': { durationMs: 1500, swapAtMs: 780 },
    'window-world': { durationMs: 1460, swapAtMs: 760 },
    'golden-hour': { durationMs: 1450, swapAtMs: 740 },
    'detail-zoom': { durationMs: 1420, swapAtMs: 740 },
    'magical-clock': { durationMs: 1460, swapAtMs: 750 },
  };

  return {
    kind,
    fromId,
    toId,
    targetTitle: meta.title,
    targetSubtitle: meta.subtitle,
    direction,
    ...timings[kind],
  };
}
