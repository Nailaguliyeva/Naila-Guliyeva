import React, { useState } from 'react';
import { Play, ExternalLink, Pencil, Check, X } from 'lucide-react';
import { MY_YOUTUBE_CORNER, type YouTubeCornerItem } from '../../data/journalData';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';

const TAPE_VARIANTS = ['washi-rose', 'washi-gold', 'washi-sage', 'washi-polka', 'washi-rose'];
const CARD_TILTS = ['-rotate-1', 'rotate-1', '-rotate-2', 'rotate-1', '-rotate-1'];

const DEFAULT_NOTE_AZ =
  '[Redaktə edilə bilən qeyd: Bu videoda maraqlı tapdığınız və ya öyrəndiyiniz fikri src/data/journalData.ts faylında və ya burada yaza bilərsiniz.]';

export const YouTubeCornerSection: React.FC = () => {
  const { isAz } = useLanguage();
  const [activeVideo, setActiveVideo] = useState<YouTubeCornerItem | null>(null);
  const [customNotes, setCustomNotes] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

  const getDisplayNote = (video: YouTubeCornerItem) => {
    if (customNotes[video.id]) return customNotes[video.id];
    return isAz ? DEFAULT_NOTE_AZ : video.editableNote;
  };

  const handleOpenVideo = (video: YouTubeCornerItem, idx: number) => {
    journalAudio.playSparkle(idx);
    setActiveVideo(video);
  };

  const startEditing = (video: YouTubeCornerItem) => {
    setEditingId(video.id);
    setDraftNote(getDisplayNote(video));
  };

  const saveEdit = (id: string) => {
    journalAudio.playSparkle(2);
    const trimmed = draftNote.trim();
    if (trimmed) {
      setCustomNotes((prev) => ({
        ...prev,
        [id]: trimmed,
      }));
    } else {
      setCustomNotes((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
    setEditingId(null);
  };

  return (
    <section
      aria-labelledby="youtube-corner-heading"
      className="paper-vellum relative mt-10 border border-[#dec1a3] p-5 shadow-md sm:p-7"
    >
      {/* Decorative Corner Washi Strip */}
      <div
        aria-hidden="true"
        className="washi-tape washi-sage pointer-events-none absolute -top-2.5 right-8 h-4 w-24 rotate-2"
      />

      {/* Subsection Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-dashed border-[#d7b29c] pb-4">
        <div>
          <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz
              ? 'Mənim YouTube Gücəm · Universitet Dərslərindən Kənar'
              : 'My YouTube Corner · Beyond University Classes'}
          </span>
          <h3
            id="youtube-corner-heading"
            className="font-display mt-1 text-3xl font-semibold italic text-[var(--ink-plum)] sm:text-4xl"
          >
            {isAz
              ? '“Maraq dərslər bitəndə sona çatmır.”'
              : '“Curiosity doesn’t end when classes do.”'}
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-soft)]">
            {isAz
              ? 'Yeni mövzular kəşf etmək, daha dərindən düşünmək və mühazirələrdən kənarda öyrənməyə davam etmək üçün sərbəst vaxtlarımda izlədiyim YouTube videoları toplusu.'
              : 'A pinned collection of YouTube videos I watch on my own time to explore new subjects, think deeper, and keep learning beyond lectures.'}
          </p>
        </div>
        <span className="font-hand text-xl text-[var(--rose-accent)]">
          {isAz ? 'İzləmək üçün istənilən karta kliklə' : 'Click any clipping to watch'}
        </span>
      </div>

      {/* Inline Embedded Video Theater Clipping (Opens when a visitor clicks a video) */}
      {activeVideo && (
        <div className="mb-8 border-2 border-[#cfa2b4] bg-[#fffdf8] p-4 shadow-lg sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-dotted border-[#d9b3c3] pb-2">
            <div>
              <div className="text-xs font-medium text-[var(--rose-accent)]">
                {activeVideo.channelName} · YouTube
              </div>
              <h4 className="font-display text-2xl font-semibold text-[var(--ink-plum)]">
                {activeVideo.title}
              </h4>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--rose-accent)] underline underline-offset-4 hover:text-[var(--cover-burgundy)]"
              >
                <span>{isAz ? 'YouTube-da aç' : 'Open on YouTube'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={isAz ? 'Video pleyeri bağla' : 'Close embedded video player'}
                className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white px-2.5 py-1 text-xs font-medium text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isAz ? 'Bağla' : 'Close'}</span>
              </button>
            </div>
          </div>

          <div className="aspect-video w-full overflow-hidden border border-[#e3c7d1] bg-[#1e1017]">
            <iframe
              key={activeVideo.id}
              src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&autoplay=1`}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}

      {/* 5 Pinned Scrapbook Photo-Style Video Clippings */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {MY_YOUTUBE_CORNER.map((video, idx) => {
          const isActive = activeVideo?.id === video.id;
          const isEditing = editingId === video.id;
          const thumbBroken = failedThumbIds[video.id];

          return (
            <article
              key={video.id}
              className={`relative flex flex-col justify-between border border-[#dfbeca] bg-[#fffdf9] p-3.5 pb-4 shadow-[0_14px_26px_-14px_rgba(68,22,40,0.34)] transition-transform duration-300 hover:rotate-0 ${CARD_TILTS[idx % CARD_TILTS.length]} ${
                isActive ? 'ring-2 ring-[var(--rose-accent)]' : ''
              }`}
            >
              {/* Washi Tape + Brass Pin Holding Clipping */}
              <div
                aria-hidden="true"
                className={`washi-tape ${TAPE_VARIANTS[idx % TAPE_VARIANTS.length]} pointer-events-none absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 rotate-1`}
              />

              <div>
                {/* Clickable Photograph Thumbnail Clipping */}
                <button
                  type="button"
                  onClick={() => handleOpenVideo(video, idx)}
                  aria-label={`Watch YouTube video: ${video.title}`}
                  className="group relative block w-full overflow-hidden border border-[#ebd4dd] bg-[#2a1620] cursor-pointer"
                >
                  {thumbBroken ? (
                    <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#321b26] p-4 text-center text-rose-100">
                      <Play className="h-7 w-7 text-amber-200" aria-hidden="true" />
                      <span className="font-display mt-2 text-base">{video.title}</span>
                    </div>
                  ) : (
                    <img
                      src={video.thumbnail}
                      alt={`${video.title} thumbnail`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== video.thumbnailFallback && !img.dataset.triedFallback) {
                          img.dataset.triedFallback = '1';
                          img.src = video.thumbnailFallback;
                        } else {
                          setFailedThumbIds((prev) => ({ ...prev, [video.id]: true }));
                        }
                      }}
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}

                  {/* Subtle Play Affordance Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/35">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fffaf7]/92 px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-plum)] shadow-md transition-transform group-hover:scale-105">
                      <Play className="h-3.5 w-3.5 text-[var(--rose-accent)]" aria-hidden="true" />
                      <span>
                        {isAz
                          ? isActive
                            ? 'Yuxarıda oynadılır'
                            : 'Videonu izlə'
                          : isActive
                            ? 'Playing above'
                            : 'Watch video'}
                      </span>
                    </span>
                  </div>
                </button>

                {/* Unboxed Video Metadata + Retrieved Title */}
                <div className="mt-3 px-0.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--ink-soft)]">
                    <span>
                      {video.channelName} · {isAz ? 'Klip' : 'Clipping'} 0{idx + 1}
                    </span>
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-medium text-[var(--rose-accent)] hover:underline"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <h4 className="font-display mt-1 text-xl font-semibold leading-snug text-[var(--ink-plum)]">
                    {video.title}
                  </h4>
                </div>
              </div>

              {/* Short Editable Note Underneath Each Video */}
              <div className="paper-lined mt-3 border border-dashed border-[#d9b8c6] p-3">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[10px] font-semibold uppercase tracking-wider text-[var(--rose-accent)]">
                    {isAz ? 'Nəyi maraqlı tapdım' : 'What I found interesting'}
                  </span>
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() => startEditing(video)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ink-soft)] hover:text-[var(--rose-accent)] cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" aria-hidden="true" />
                      <span>{isAz ? 'Qeydi redaktə et' : 'Edit note'}</span>
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      rows={2}
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      placeholder={
                        isAz
                          ? 'Maraqlı tapdığınız və ya öyrəndiyiniz fikri yazın...'
                          : 'Write what you found interesting or learned...'
                      }
                      className="w-full border border-[#d6b2c2] bg-white p-2 text-xs text-[var(--ink-plum)] focus:border-[var(--rose-accent)] focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-2 py-1 text-[11px] text-[var(--ink-soft)] hover:underline cursor-pointer"
                      >
                        {isAz ? 'Ləğv et' : 'Cancel'}
                      </button>
                      <button
                        type="button"
                        onClick={() => saveEdit(video.id)}
                        className="inline-flex items-center gap-1 bg-[var(--rose-accent)] px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>{isAz ? 'Yadda saxla' : 'Save note'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="font-hand text-lg leading-snug text-[#462734]">
                    {getDisplayNote(video)}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
