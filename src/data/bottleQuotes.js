/**
 * =============================================================================
 * THE OCEAN REMEMBERS — EDITABLE QUOTATIONS & PERSONAL THOUGHTS (JavaScript)
 * =============================================================================
 * How to customize this file:
 * 1. LITERARY QUOTATIONS (`BOTTLE_QUOTES`):
 *    - id: unique string (e.g. 'q-01')
 *    - text: exact quotation wording (preserved verbatim)
 *    - author: verified author name, 'Anonymous', or 'Attribution unverified'
 *    - attributionStatus: 'verified' | 'anonymous' | 'unverified'
 *    - sourceNote: optional reference note for your personal editing only (never displayed)
 *    - theme: internal organization tag ONLY (never shown to visitors):
 *        'individuality' | 'ambition' | 'knowledge' | 'literature' |
 *        'hope' | 'creativity' | 'human-nature' | 'mystery'
 *
 * 2. PERSONAL THOUGHTS (`NAILA_PERSONAL_THOUGHTS`):
 *    - Displayed with the warm header "A little thought from Naila ♡".
 *    - Edit or add your own genuine thoughts below whenever you wish!
 * =============================================================================
 */

/** @type {Array<{ id: string, text: string, author: string, attributionStatus: 'verified' | 'anonymous' | 'unverified', sourceNote?: string, theme: 'individuality' | 'ambition' | 'knowledge' | 'literature' | 'hope' | 'creativity' | 'human-nature' | 'mystery' }>} */
export const BOTTLE_QUOTES = [
  {
    id: 'q-01',
    text: 'No artist tolerates reality.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Friedrich Nietzsche (attribution uncertain)',
    theme: 'creativity',
  },
  {
    id: 'q-02',
    text: 'To live is the rarest thing in the world. Most people exist, that is all.',
    author: 'Oscar Wilde',
    attributionStatus: 'verified',
    theme: 'individuality',
  },
  {
    id: 'q-03',
    text: 'Everything that is real was imagined first.',
    author: 'Anonymous',
    attributionStatus: 'anonymous',
    theme: 'creativity',
  },
  {
    id: 'q-04',
    text: "I didn't come this far to only come this far.",
    author: 'Anonymous',
    attributionStatus: 'anonymous',
    theme: 'ambition',
  },
  {
    id: 'q-05',
    text: 'Being hated by idiots is the price you pay for not being one of them.',
    author: 'Anonymous',
    attributionStatus: 'anonymous',
    theme: 'individuality',
  },
  {
    id: 'q-06',
    text: 'Some men improve the world only by leaving it.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    theme: 'human-nature',
  },
  {
    id: 'q-07',
    text: 'No great mind has ever existed without a touch of madness.',
    author: 'Seneca (attributed to Aristotle)',
    attributionStatus: 'verified',
    theme: 'creativity',
  },
  {
    id: 'q-08',
    text: 'I never wish to be easily defined.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Franz Kafka; unverified',
    theme: 'mystery',
  },
  {
    id: 'q-09',
    text: 'He who dares not offend cannot be honest.',
    author: 'Thomas Paine',
    attributionStatus: 'verified',
    theme: 'individuality',
  },
  {
    id: 'q-10',
    text: 'A burnt child loves the fire.',
    author: 'Traditional proverb',
    attributionStatus: 'verified',
    theme: 'human-nature',
  },
  {
    id: 'q-12',
    text: 'Books are for people who wish they were somewhere else.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Mark Twain; unverified',
    theme: 'literature',
  },
  {
    id: 'q-13',
    text: 'And those who were seen dancing were thought to be insane by those who could not hear the music.',
    author: 'Anonymous',
    attributionStatus: 'anonymous',
    theme: 'individuality',
  },
  {
    id: 'q-14',
    text: "You can't go back and change the beginning, but you can start where you are and change the ending.",
    author: 'Adapted from James R. Sherman',
    attributionStatus: 'verified',
    theme: 'ambition',
  },
  {
    id: 'q-15',
    text: "Are you becoming what you've always hated?",
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Charles Bukowski',
    theme: 'human-nature',
  },
  {
    id: 'q-16',
    text: "The more you know, the more you know you don't know.",
    author: 'Anonymous',
    attributionStatus: 'anonymous',
    theme: 'knowledge',
  },
  {
    id: 'q-17',
    text: 'They insulted me in seventy lines, and only the spelling mistakes bothered me.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Fyodor Dostoevsky; unverified',
    theme: 'literature',
  },
  {
    id: 'q-18',
    text: 'The more intelligent, the less sane.',
    author: "Adapted from George Orwell's 1984",
    attributionStatus: 'verified',
    theme: 'knowledge',
  },
  {
    id: 'q-19',
    text: 'We suffer from an incurable malady: hope.',
    author: 'Mahmoud Darwish',
    attributionStatus: 'verified',
    theme: 'hope',
  },
  {
    id: 'q-20',
    text: 'People are afraid of what they do not understand.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Michael J. Sullivan; unverified',
    theme: 'mystery',
  },
  {
    id: 'q-21',
    text: 'Vision is the art of seeing what is invisible to others.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Commonly attributed to Jonathan Swift; unverified',
    theme: 'mystery',
  },
  {
    id: 'q-22',
    text: 'Order is for idiots; genius can handle chaos.',
    author: 'Anonymous',
    attributionStatus: 'anonymous',
    theme: 'creativity',
  },
  {
    id: 'q-23',
    text: 'Do you understand, sir, what it means when you have absolutely nowhere to turn?',
    author: 'Fyodor Dostoevsky, Crime and Punishment (wording may vary by translation)',
    attributionStatus: 'verified',
    theme: 'literature',
  },
  {
    id: 'q-24',
    text: 'Is there no way out of the mind?',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Sylvia Plath; unverified',
    theme: 'mystery',
  },
  {
    id: 'q-25',
    text: 'The urge to destroy is also a creative urge.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Pablo Picasso; unverified',
    theme: 'creativity',
  },
  {
    id: 'q-26',
    text: 'The finest souls are those who gulped pain and avoided making others taste it.',
    author: 'Brent Shavnore',
    attributionStatus: 'verified',
    theme: 'human-nature',
  },
  {
    id: 'q-27',
    text: 'The purpose of literature is to turn blood into ink.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    theme: 'literature',
  },
  {
    id: 'q-28',
    text: 'To live is to suffer, to survive is to find some meaning in the suffering.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Commonly attributed to Nietzsche; unverified',
    theme: 'hope',
  },
  {
    id: 'q-29',
    text: 'And sometimes, against all odds, against all logic, we hope.',
    author: 'Anonymous',
    attributionStatus: 'anonymous',
    theme: 'hope',
  },
  {
    id: 'q-30',
    text: 'Almost dead yesterday, maybe dead tomorrow, but alive, gloriously alive today.',
    author: 'Robert Jordan',
    attributionStatus: 'verified',
    theme: 'hope',
  },
  {
    id: 'q-31',
    text: 'But we cannot simply sit and stare at our wounds forever.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Haruki Murakami; wording unverified',
    theme: 'hope',
  },
  {
    id: 'q-32',
    text: 'Fear goes where it is invited.',
    author: 'Tad Williams',
    attributionStatus: 'verified',
    theme: 'human-nature',
  },
  {
    id: 'q-33',
    text: 'People have beautiful things to say about you, but you must die first.',
    author: 'Attribution unverified',
    attributionStatus: 'unverified',
    sourceNote: 'Attributed to Fyodor Dostoevsky; unverified',
    theme: 'human-nature',
  },
];

/**
 * =============================================================================
 * PERSONAL SECTION — A LITTLE THOUGHT FROM NAILA ♡
 * =============================================================================
 */
/** @type {Array<{ id: string, text: string, isPlaceholder: boolean }>} */
export const NAILA_PERSONAL_THOUGHTS = [
  {
    id: 'naila-01',
    text: 'So many hobbies to chase, movies to watch, songs to listen to, books to read and infinite activities, but human beings still are not satisfied yet, they complain about boredom.',
    isPlaceholder: false,
  },
  {
    id: 'naila-02',
    text: "If you haven't gone through what I went through then you have no right to tell me that I'm overreacting.",
    isPlaceholder: false,
  },
  {
    id: 'naila-03',
    text: 'I feel exhausted as if I have left no tears to shed, no power to get up but who cares I have finals.',
    isPlaceholder: false,
  },
  {
    id: 'naila-04',
    text: 'Maybe someday everything will be alright.',
    isPlaceholder: false,
  },
  {
    id: 'naila-05',
    text: 'My exhaustion cannot be my excuse to give up.',
    isPlaceholder: false,
  },
];

/**
 * Internal color-to-theme gentle affinity map (hidden from visitors;
 * used probabilistically so spins stay surprising and varied).
 */
const COLOR_THEME_AFFINITIES = {
  pink: ['hope', 'individuality'],
  'baby-blue': ['hope', 'mystery'],
  purple: ['creativity', 'mystery'],
  yellow: ['ambition', 'hope'],
  emerald: ['knowledge', 'human-nature'],
  orange: ['ambition', 'creativity'],
  red: ['human-nature', 'literature'],
  turquoise: ['knowledge', 'mystery'],
  lavender: ['mystery', 'literature'],
  peach: ['hope', 'human-nature'],
  mint: ['individuality', 'knowledge'],
  gold: ['ambition', 'literature'],
};

/**
 * Picks what washes ashore inside the bottle:
 * - Occasionally a mysterious blank letter connecting to Chapter 06 (~11% after first spin)
 * - Occasionally "A little thought from Naila ♡" (~14%)
 * - Otherwise a non-repeating literary quotation from `BOTTLE_QUOTES`
 *
 * @param {{ bottleId: string, recentQuoteIds?: string[], recentNailaIds?: string[], spinCount?: number, lastWasBlank?: boolean }} params
 */
export function pickOceanBottleDiscovery({
  bottleId,
  recentQuoteIds = [],
  recentNailaIds = [],
  spinCount = 1,
  lastWasBlank = false,
}) {
  const roll = Math.random();

  // Rare blank letter (after the first discovery so the first impression showcases a message, and never back-to-back)
  if (spinCount >= 2 && !lastWasBlank && roll < 0.11) {
    return {
      kind: /** @type {const} */ ('blank'),
      id: 'special-blank-letter',
      text: 'Not every message has been written yet. Perhaps this one is yours.',
      authorLine: null,
      labelHeader: 'An Unwritten Page',
      isPlaceholderNote: false,
      nextRecentQuoteIds: recentQuoteIds,
      nextRecentNailaIds: recentNailaIds,
    };
  }

  // Occasional personal thought from Naila (~14% window: 0.11..0.25)
  if (NAILA_PERSONAL_THOUGHTS.length > 0 && roll >= 0.11 && roll < 0.25) {
    let unseenNaila = NAILA_PERSONAL_THOUGHTS.filter((n) => !recentNailaIds.includes(n.id));
    let history = recentNailaIds;
    if (unseenNaila.length === 0) {
      const prev = recentNailaIds[recentNailaIds.length - 1];
      unseenNaila =
        NAILA_PERSONAL_THOUGHTS.length > 1
          ? NAILA_PERSONAL_THOUGHTS.filter((n) => n.id !== prev)
          : [...NAILA_PERSONAL_THOUGHTS];
      history = [];
    }
    const pickedNote = unseenNaila[Math.floor(Math.random() * unseenNaila.length)];
    return {
      kind: /** @type {const} */ ('naila'),
      id: pickedNote.id,
      text: pickedNote.text,
      authorLine: 'Naila Guliyeva',
      labelHeader: 'A little thought from Naila ♡',
      isPlaceholderNote: Boolean(pickedNote.isPlaceholder),
      nextRecentQuoteIds: recentQuoteIds,
      nextRecentNailaIds: [...history, pickedNote.id],
    };
  }

  // Literary quotation from the full 32-quote collection (avoiding consecutive repeats)
  let unseen = BOTTLE_QUOTES.filter((q) => !recentQuoteIds.includes(q.id));
  let updatedHistory = recentQuoteIds;

  if (unseen.length === 0) {
    const lastId = recentQuoteIds[recentQuoteIds.length - 1];
    unseen =
      BOTTLE_QUOTES.length > 1
        ? BOTTLE_QUOTES.filter((q) => q.id !== lastId)
        : [...BOTTLE_QUOTES];
    updatedHistory = [];
  }

  // Subtle thematic influence (~55% weight) without making outcomes predictable
  const affinities = COLOR_THEME_AFFINITIES[bottleId] || [];
  const themedPool = unseen.filter((q) => affinities.includes(q.theme));
  const pool =
    themedPool.length > 0 && Math.random() < 0.55
      ? themedPool
      : unseen;

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const authorLine =
    chosen.attributionStatus === 'anonymous'
      ? 'Anonymous'
      : chosen.attributionStatus === 'unverified'
      ? 'Attribution unverified'
      : chosen.author || 'Attribution unverified';

  return {
    kind: /** @type {const} */ ('quote'),
    id: chosen.id,
    text: chosen.text,
    authorLine,
    labelHeader: 'Perhaps this was meant for you...',
    isPlaceholderNote: false,
    nextRecentQuoteIds: [...updatedHistory, chosen.id],
    nextRecentNailaIds: recentNailaIds,
  };
}
