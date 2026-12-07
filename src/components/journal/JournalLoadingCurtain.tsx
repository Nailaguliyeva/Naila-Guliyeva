import React from 'react';
import { SignatureButterfly } from './SignatureButterfly';
import { useLanguage } from '../../i18n/LanguageContext';

interface JournalLoadingCurtainProps {
  onDismiss: () => void;
}

/**
 * Short, aesthetic journal-themed entrance curtain rendered ONLY while initial fonts
 * and hero imagery finish decoding—never blocking visitors unnecessarily.
 */
export const JournalLoadingCurtain: React.FC<JournalLoadingCurtainProps> = ({ onDismiss }) => {
  const { isAz } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-gradient-to-br from-[#f8e6ec] via-[#f2d6e0] to-[#e9c5d3] px-6 text-center transition-opacity duration-500"
    >
      {/* Subtle Paper Grain Overlay */}
      <div
        aria-hidden="true"
        className="journal-paper pointer-events-none absolute inset-0 opacity-75"
      />

      <div className="relative z-10 flex max-w-md flex-col items-center">
        {/* Resting Signature Butterfly */}
        <SignatureButterfly size="lg" className="mb-2" />

        {/* Closed Wax-Sealed Blush Envelope Emblem */}
        <div className="torn-paper-edge paper-vellum relative border-2 border-[#dfc0a2] px-8 py-6 shadow-[0_20px_50px_-14px_rgba(78,24,45,0.34)]">
          <div
            aria-hidden="true"
            className="washi-tape washi-rose pointer-events-none absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 rotate-1"
          />
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--rose-accent)] text-sm text-white shadow">
            ♡
          </div>
          <p className="font-hand text-3xl leading-snug text-[var(--ink-plum)] sm:text-4xl">
            {isAz
              ? 'Bir saniyə... səhifələrimi səliqəyə salıram ♡'
              : "Just a second... I'm arranging my pages ♡"}
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="mt-5 text-xs font-medium text-[var(--ink-soft)] underline underline-offset-4 hover:text-[var(--rose-accent)] cursor-pointer"
        >
          {isAz ? 'Jurnala indi daxil ol →' : 'Enter journal now →'}
        </button>
      </div>
    </div>
  );
};
