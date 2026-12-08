import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface ScrapbookLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export const ScrapbookLightbox: React.FC<ScrapbookLightboxProps> = ({
  src,
  alt,
  caption,
  onClose,
}) => {
  const { isAz } = useLanguage();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e0d15]/80 p-4 backdrop-blur-sm transition-opacity duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-polaroid-expand relative w-full max-w-2xl border border-[#e5c7d3] bg-[#fffdf9] p-4 pb-6 shadow-2xl"
      >
        <div
          aria-hidden="true"
          className="washi-tape washi-polka pointer-events-none absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 rotate-2"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label={isAz ? 'Şəkil baxışını bağla' : 'Close photo viewer'}
          className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d9b3c3] bg-white text-[var(--ink-plum)] shadow transition hover:border-[var(--rose-accent)] active:scale-95 cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="overflow-hidden border border-[#f0dce4] bg-[#fdf2f6]">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-full object-contain"
          />
        </div>

        {caption && (
          <p className="font-hand mt-3 text-center text-2xl text-[var(--ink-plum)]">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
};
