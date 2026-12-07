import React, { useState } from 'react';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';

interface AuthorNoteStickerProps {
  note: string;
  label?: string;
}

export const AuthorNoteSticker: React.FC<AuthorNoteStickerProps> = ({
  note,
  label,
}) => {
  const { isAz } = useLanguage();
  const [peeled, setPeeled] = useState(false);
  const resolvedLabel = label ?? (isAz ? 'Müəllifdən kiçik qeyd' : 'A little note from the author');

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => {
          journalAudio.playPaperRustle();
          setPeeled((prev) => !prev);
        }}
        aria-expanded={peeled}
        className={`group relative inline-flex items-center gap-2 border border-[#deb97a] bg-gradient-to-br from-[#fff9dc] to-[#fdeec4] px-4 py-1.5 text-left text-xs font-medium text-[#5c3a19] shadow-md transition-all duration-200 active:scale-[0.98] cursor-pointer ${
          peeled
            ? '-rotate-1 scale-[1.02] shadow-lg'
            : 'rotate-1 hover:-rotate-1 hover:-translate-y-0.5 hover:shadow-lg'
        }`}
      >
        <span
          aria-hidden="true"
          className="washi-tape washi-rose pointer-events-none absolute -top-2 left-1/2 h-3 w-10 -translate-x-1/2 -rotate-2"
        />
        <span aria-hidden="true" className="text-amber-700 transition-transform group-hover:rotate-12">
          ✦
        </span>
        <span className="font-hand text-lg leading-none">{resolvedLabel}</span>
        <span className="font-mono-num text-[10px] opacity-75">
          {isAz ? (peeled ? '(gizlət)' : '(aç)') : peeled ? '(hide)' : '(peel)'}
        </span>
      </button>

      {peeled && (
        <div className="torn-paper-edge paper-vellum relative mt-2.5 max-w-sm border border-[#e3c79e] p-4 shadow-lg animate-letter-unfold">
          <p className="font-hand text-xl leading-snug text-[#462734]">{note}</p>
        </div>
      )}
    </div>
  );
};
