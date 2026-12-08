import React, { useState } from 'react';
import { OCEAN_WHEEL_THEMES, type OceanBottleTheme } from '../../data/journalData';
import { useLanguage } from '../../i18n/LanguageContext';
import { AZ_BOTTLE_QUOTES, AZ_NAILA_THOUGHTS, AZ_WHEEL_THEMES } from '../../i18n/azData';

export interface CollectedBottleEntry {
  id: string;
  kind: 'quote' | 'naila';
  text: string;
  authorLine: string | null;
  labelHeader: string;
  bottleId: string;
  bottleName: string;
  bottleColorLabel: string;
  glassHex: string;
  savedAt: string;
}

interface KeepsakeBottleShelfProps {
  collection: CollectedBottleEntry[];
  totalAvailableCount: number;
  onBackToWheel: () => void;
  onClearCollection: () => void;
}

const getThemeForEntry = (bottleId: string): OceanBottleTheme =>
  OCEAN_WHEEL_THEMES.find((t) => t.id === bottleId) || OCEAN_WHEEL_THEMES[0];

const getMiniBottlePath = (silhouette: OceanBottleTheme['silhouette']) => {
  switch (silhouette) {
    case 'midnight':
      return 'M23 20 L23 32 C17 36, 17 44, 17 72 C17 78, 21 81, 30 81 C39 81, 43 78, 43 72 C43 44, 43 36, 37 32 L37 20 Z';
    case 'dream':
      return 'M24 22 L24 34 C15 44, 13 56, 15 72 C17 79, 22 81, 30 81 C38 81, 43 79, 45 72 C47 56, 45 44, 36 34 L36 22 Z';
    case 'emerald':
      return 'M24 21 L24 32 L15 39 L15 76 C15 79, 19 81, 30 81 C41 81, 45 79, 45 76 L45 39 L36 32 L36 21 Z';
    case 'lantern':
      return 'M24 22 L24 33 C16 40, 15 48, 17 55 C14 63, 15 77, 30 81 C45 77, 46 63, 43 55 C45 48, 44 40, 36 33 L36 22 Z';
    case 'rose':
    case 'flacon':
    default:
      return 'M24 22 L24 34 C15 40, 14 49, 14 70 C14 78, 20 81, 30 81 C40 81, 46 78, 46 70 C46 49, 45 40, 36 34 L36 22 Z';
  }
};

export const MiniatureBottleSvg: React.FC<{ theme: OceanBottleTheme; className?: string }> = ({
  theme,
  className = 'h-24 w-16',
}) => {
  const gradId = `mini-glass-${theme.id}`;
  return (
    <svg viewBox="0 0 60 92" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="38%" stopColor={theme.bottleGlassHex} stopOpacity="0.7" />
          <stop offset="100%" stopColor={theme.bottleGlassHex} stopOpacity="0.94" />
        </linearGradient>
      </defs>
      {/* Cork */}
      <rect x="25" y="10" width="10" height="10" rx="2" fill="#c38e56" stroke="#784f22" strokeWidth="1" />
      {/* Neck Lip */}
      <rect x="22" y="18" width="16" height="4" rx="2" fill={`url(#${gradId})`} stroke="#ffffff" strokeWidth="1" />
      {/* Sculpted Glass Body */}
      <path
        d={getMiniBottlePath(theme.silhouette)}
        fill={`url(#${gradId})`}
        stroke="#fff9f5"
        strokeOpacity="0.88"
        strokeWidth="1.6"
      />
      {/* Rolled Scroll Visible Through Glass */}
      <rect
        x="26"
        y="46"
        width="8"
        height="26"
        rx="3"
        fill="#fff7e4"
        fillOpacity="0.85"
        transform="rotate(-8 30 59)"
      />
      <line x1="25" y1="59" x2="35" y2="60" stroke="#a63460" strokeWidth="1.5" />
      {/* Glass Highlight */}
      <path
        d="M19 46 C18 55, 18 65, 20 73"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const KeepsakeBottleShelf: React.FC<KeepsakeBottleShelfProps> = ({
  collection,
  totalAvailableCount,
  onBackToWheel,
  onClearCollection,
}) => {
  const { isAz } = useLanguage();
  const [selectedEntry, setSelectedEntry] = useState<CollectedBottleEntry | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const resolveEntry = (item: CollectedBottleEntry) => {
    const azTheme = AZ_WHEEL_THEMES[item.bottleId];
    const bottleName = isAz && azTheme ? azTheme.bottleName : item.bottleName;
    if (!isAz) {
      return {
        bottleName,
        text: item.text,
        authorLine: item.authorLine,
      };
    }
    if (item.kind === 'naila') {
      return {
        bottleName,
        text: AZ_NAILA_THOUGHTS[item.id] ?? item.text,
        authorLine: null,
      };
    }
    const azQ = AZ_BOTTLE_QUOTES[item.id];
    return {
      bottleName,
      text: azQ ? azQ.text : item.text,
      authorLine: azQ ? azQ.author : item.authorLine,
    };
  };

  if (selectedEntry) {
    const theme = getThemeForEntry(selectedEntry.bottleId);
    const resolved = resolveEntry(selectedEntry);
    return (
      <div className="paper-vellum relative border border-[#dec09f] p-6 shadow-md sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#d8b89b] pb-3">
          <div className="flex items-center gap-3">
            <MiniatureBottleSvg theme={theme} className="h-14 w-10 shrink-0" />
            <div>
              <div
                className="font-mono-num text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: theme.bottleGlassHex }}
              >
                {resolved.bottleName} · {isAz ? 'Qorunmuş Xatirə' : 'Preserved Keepsake'}
              </div>
              <div className="font-hand text-xl text-[var(--ink-soft)]">
                {isAz ? 'Okean rəfindən yenidən açıldı' : 'Reopened from your ocean shelf'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedEntry(null)}
            className="border border-[#d5aebf] bg-[#fffaf7] px-4 py-1.5 text-xs font-semibold text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] cursor-pointer"
          >
            {isAz ? '← Rəfə qayıt' : '← Back to shelf'}
          </button>
        </div>

        <div className="torn-paper-edge mx-auto max-w-xl border border-[#e3c79f] bg-[#fff9ef] p-6 text-center shadow-lg animate-letter-unfold sm:p-8">
          <p className="font-hand text-2xl text-[var(--rose-accent)]">
            {isAz
              ? selectedEntry.kind === 'naila'
                ? 'Nailədən kiçik bir düşüncə ♡'
                : 'Bəlkə bu məktub elə sənə ünvanlanıb...'
              : selectedEntry.kind === 'naila'
                ? 'A little thought from Naila ♡'
                : 'Perhaps this was meant for you...'}
          </p>

          <blockquote className="mt-4">
            <p className="font-display text-xl italic leading-relaxed text-[#2d1722] sm:text-2xl">
              &ldquo;{resolved.text}&rdquo;
            </p>
          </blockquote>

          {resolved.authorLine && (
            <p className="font-hand mt-4 text-xl text-[var(--rose-accent)] sm:text-2xl">
              — {resolved.authorLine}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedEntry(null)}
            className="border border-[#d5aebf] bg-[#fffaf7] px-5 py-2 text-xs font-semibold text-[var(--ink-plum)] transition hover:border-[var(--rose-accent)] cursor-pointer"
          >
            {isAz ? 'Rəfdəki şüşələrə bax' : 'Browse shelf bottles'}
          </button>
          <button
            type="button"
            onClick={onBackToWheel}
            className="bg-[var(--rose-accent)] px-5 py-2 text-xs font-semibold text-white shadow transition hover:bg-[var(--cover-burgundy)] cursor-pointer"
          >
            {isAz ? 'Çarxa qayıt' : 'Return to wheel'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden border border-[#d6b2c2] bg-gradient-to-b from-[#fbf2ee] via-[#f7e9e4] to-[#eedad6] p-6 shadow-md sm:p-8">
      {/* Shelf Title Header & Subtle Discovery Count */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-dashed border-[#cfa9b8] pb-3.5">
        <div>
          <span className="font-mono-num text-[11px] uppercase tracking-widest text-[var(--rose-accent)]">
            {isAz ? 'Qayğı ilə Qorunan Xatirə Rəfi' : 'Keepsake Curio Shelf'}
          </span>
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-plum)] sm:text-3xl">
            {isAz ? 'Okean Xatırlayır' : 'The Ocean Remembers'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-hand text-xl text-[var(--ink-soft)]">
            {isAz
              ? `${collection.length} mesaj kəşf edildi${
                  totalAvailableCount > 0 ? ` · Dənizdə ${totalAvailableCount} mesaj gözləyir` : ''
                }`
              : `${collection.length} ${collection.length === 1 ? 'message' : 'messages'} discovered${
                  totalAvailableCount > 0 ? ` · ${totalAvailableCount} waiting in the sea` : ''
                }`}
          </span>
          <button
            type="button"
            onClick={onBackToWheel}
            className="bg-[var(--rose-accent)] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[var(--cover-burgundy)] cursor-pointer"
          >
            {isAz ? 'Çarxı fırlat' : 'Spin the wheel'}
          </button>
        </div>
      </div>

      {/* Empty Shelf Invitation */}
      {collection.length === 0 ? (
        <div className="my-8 border border-dashed border-[#cfa9b8] bg-[#fffaf7]/85 p-8 text-center">
          <p className="font-display text-2xl italic text-[var(--ink-plum)]">
            {isAz
              ? 'Xatirə rəfin ilk şüşə qabını gözləyir.'
              : 'Your keepsake shelf is waiting for its first bottle.'}
          </p>
          <p className="font-hand mt-2 text-xl text-[var(--ink-soft)]">
            {isAz
              ? 'On iki rəngli çarxı fırlat, dalğalardan gələn şüşəni aç və sevdiyin sözləri saxlamaq üçün «Kolleksiyama yadda saxla» düyməsinə kliklə.'
              : 'Spin the twelve-color wheel, open a bottle from the tide, and click “Save to my collection” to keep the words you loved.'}
          </p>
          <button
            type="button"
            onClick={onBackToWheel}
            className="mt-5 border border-[var(--rose-accent)] bg-[#fff2f6] px-6 py-2 text-xs font-semibold text-[var(--rose-accent)] transition hover:bg-[var(--rose-accent)] hover:text-white cursor-pointer"
          >
            {isAz ? 'Okean çarxına qayıt' : 'Return to the ocean wheel'}
          </button>
        </div>
      ) : (
        <>
          {/* Wooden Display Shelf Rows */}
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-7 px-2 pt-2 sm:grid-cols-3 md:grid-cols-4">
              {collection.map((item) => {
                const theme = getThemeForEntry(item.bottleId);
                const resolved = resolveEntry(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedEntry(item)}
                    className="group relative flex flex-col items-center border-b-[10px] border-[#8c5d47] pb-3 pt-2 text-center shadow-[0_6px_0_-2px_rgba(70,35,24,0.22)] transition-transform hover:-translate-y-1.5 cursor-pointer"
                    aria-label={`${resolved.bottleName}: ${resolved.text.slice(0, 48)}`}
                  >
                    <MiniatureBottleSvg
                      theme={theme}
                      className="h-24 w-16 drop-shadow-[0_8px_10px_rgba(40,20,30,0.22)] transition-transform group-hover:scale-105"
                    />
                    {/* Handwritten Vellum Tag Tied Beneath Bottle */}
                    <div className="mt-1.5 w-full max-w-[140px] border border-[#e3c8a4] bg-[#fff9ed] px-2 py-1 shadow-xs">
                      <div
                        className="font-mono-num truncate text-[9px] font-semibold uppercase tracking-wider"
                        style={{ color: theme.bottleGlassHex }}
                      >
                        {resolved.bottleName}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[11px] italic leading-tight text-[var(--ink-plum)]">
                        &ldquo;{resolved.text}&rdquo;
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gentle Two-Step Collection Clear */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#d4aebf] pt-4 text-xs text-[var(--ink-soft)]">
            <span>
              {isAz
                ? 'Kəşf etdiyin şüşələrin sonrakı ziyarətlərdə də qalması üçün brauzerində yadda saxlanılır.'
                : 'Saved locally in your browser so your discovered bottles stay across visits.'}
            </span>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="border border-[#d5aebf] bg-white/80 px-3.5 py-1.5 font-medium text-[var(--ink-soft)] transition hover:border-[var(--rose-accent)] hover:text-[var(--rose-accent)] cursor-pointer"
              >
                {isAz ? 'Kolleksiyanı təmizlə' : 'Clear collection'}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="font-hand text-base text-[var(--rose-accent)]">
                  {isAz ? 'Bütün şüşələri dənizə qaytaraq?' : 'Return all bottles to the sea?'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearCollection();
                    setConfirmClear(false);
                  }}
                  className="bg-[var(--rose-accent)] px-3 py-1 font-semibold text-white cursor-pointer"
                >
                  {isAz ? 'Bəli, təmizlə' : 'Yes, clear'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="border border-[#d5aebf] bg-white px-3 py-1 text-[var(--ink-plum)] cursor-pointer"
                >
                  {isAz ? 'Saxla' : 'Keep'}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
