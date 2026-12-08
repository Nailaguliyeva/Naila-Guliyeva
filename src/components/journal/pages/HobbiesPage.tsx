import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Disc3, ExternalLink } from 'lucide-react';
import {
  AUTHOR_HIDDEN_NOTES,
  MIND_PUZZLE_PIECES,
  MUSIC_PLAYLIST,
  YOUTUBE_LEARNING_LIBRARY,
} from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_AUTHOR_NOTES, AZ_LEARNING_SLOTS, AZ_PUZZLES } from '../../../i18n/azData';
import { Bookshelf3D } from '../Bookshelf3D';
import { AuthorNoteSticker } from '../AuthorNoteSticker';
import { YouTubeCornerSection } from '../YouTubeCornerSection';
import { RevealOnScroll } from '../RevealOnScroll';
import { SignatureButterfly } from '../SignatureButterfly';

type HobbyChapterTab = 'youtube' | 'mind' | 'bookshelf' | 'music';

interface HobbiesPageProps {
  onBookshelfActiveChange?: (isBookshelf: boolean) => void;
  onBeforeEnterBookshelf?: (commitSwap: () => void) => void;
}

export const HobbiesPage: React.FC<HobbiesPageProps> = ({
  onBookshelfActiveChange,
  onBeforeEnterBookshelf,
}) => {
  const { isAz } = useLanguage();
  const [activeChapter, setActiveChapter] = useState<HobbyChapterTab>('bookshelf');

  useEffect(() => {
    onBookshelfActiveChange?.(activeChapter === 'bookshelf');
    return () => onBookshelfActiveChange?.(false);
  }, [activeChapter, onBookshelfActiveChange]);
  const [selectedVideoId, setSelectedVideoId] = useState(YOUTUBE_LEARNING_LIBRARY[0].id);
  const [selectedPuzzleId, setSelectedPuzzleId] = useState(MIND_PUZZLE_PIECES[0].id);

  // Vintage Pink Vinyl Player State (strictly manual play; zero fake audio)
  const [songIndex, setSongIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [playerNotice, setPlayerNotice] = useState<string>('');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const embedIframeRef = useRef<HTMLIFrameElement | null>(null);

  const currentSong = MUSIC_PLAYLIST[songIndex];
  const selectedVideo =
    YOUTUBE_LEARNING_LIBRARY.find((v) => v.id === selectedVideoId) ||
    YOUTUBE_LEARNING_LIBRARY[0];
  const selectedVideoAz = AZ_LEARNING_SLOTS[selectedVideo.id];
  const selectedPuzzle =
    MIND_PUZZLE_PIECES.find((p) => p.id === selectedPuzzleId) || MIND_PUZZLE_PIECES[0];
  const selectedPuzzleAz = AZ_PUZZLES[selectedPuzzle.id];

  useEffect(() => {
    setIsPlayingAudio(false);
    setAudioProgress(0);
    setPlayerNotice('');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [songIndex]);

  const handleTogglePlay = () => {
    const song = MUSIC_PLAYLIST[songIndex];
    if (song.audioSrc && audioRef.current) {
      if (isPlayingAudio) {
        audioRef.current.pause();
        setIsPlayingAudio(false);
      } else {
        audioRef.current
          .play()
          .then(() => {
            setIsPlayingAudio(true);
            setPlayerNotice('');
          })
          .catch(() => {
            setPlayerNotice(
              isAz
                ? 'Bu audio keçidini oynatmaq mümkün olmadı.'
                : 'Unable to start playback for this audio link.'
            );
          });
      }
      return;
    }

    if (song.embedUrl) {
      const nextPlaying = !isPlayingAudio;
      setIsPlayingAudio(nextPlaying);
      if (embedIframeRef.current?.contentWindow) {
        embedIframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: nextPlaying ? 'playVideo' : 'pauseVideo',
            args: [],
          }),
          '*'
        );
      }
      setPlayerNotice(
        nextPlaying
          ? isAz
            ? 'Aşağıdakı YouTube pleyerində oynatma başladıldı (bəzi musiqi leyblları xarici yerləşdirməni məhdudlaşdırır — lazım gələrsə «YouTube-da aç» düyməsindən istifadə edin).'
            : 'Requested playback in the embedded YouTube player below (some music labels restrict external embeds—use "Open on YouTube" if needed).'
          : ''
      );
      return;
    }

    journalAudio.playSparkle(1);
    setIsPlayingAudio(false);
    setPlayerNotice(
      isAz
        ? `Hələ «${song.artist} — ${song.title}» üçün audio fayl və ya rəsmi yerləşdirmə qoşulmayıb.`
        : `No audio file or official embed is connected for "${song.artist} — ${song.title}" yet. Add an authorized audioSrc or embedUrl in src/data/journalData.ts to enable playback.`
    );
  };

  const chapters: { id: HobbyChapterTab; label: string; medium: string }[] = isAz
    ? [
        { id: 'youtube', label: 'A. Dərslərdən Kənar', medium: 'İngiliscə Video Rəfi' },
        { id: 'mind', label: 'B. Analitik Düşüncə', medium: 'İnteraktiv Pazl' },
        { id: 'bookshelf', label: 'C. 3D Kitab Rəfi', medium: 'Three.js Kitabxana' },
        { id: 'music', label: 'D. Musiqi Siyahısı', medium: '7 Mahnılıq Vinil Pleyer' },
      ]
    : [
        { id: 'youtube', label: 'A. Beyond the Classroom', medium: 'English Video Shelf' },
        { id: 'mind', label: 'B. Analytical Mind', medium: 'Interactive Puzzle' },
        { id: 'bookshelf', label: 'C. The 3D Bookshelf', medium: 'Three.js Library' },
        { id: 'music', label: 'D. Music Playlist', medium: '7-Track Vinyl Deck' },
      ];

  return (
    <div className="journal-chapter-page space-y-8">
      <div className="journal-chapter-header flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#d9b3c3] pb-3">
        <div>
          <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz ? 'Fəsil 04 · Hobbilər və Maraqlar' : 'Chapter 04 · Hobbies & Interests'}
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)] sm:text-4xl">
            {isAz ? 'Dünyamın Dörd Fərqli Güşəsi' : 'Four Distinct Corners of My World'}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <img
            src="/assets/aistudio/download_41ac2b45.jpg"
            alt="If it makes you happy it doesn't have to make sense to others sticker"
            loading="lazy"
            className="pointer-events-none hidden h-16 w-20 rotate-2 object-contain mix-blend-multiply drop-shadow-xs sm:block"
          />
          <span className="font-hand text-xl text-[var(--rose-accent)]">
            {isAz ? 'aşağıdan bölmə seç' : 'pick a chapter tab below'}
          </span>
        </div>
      </div>

      {/* Scrapbook Divider Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#e5c5d2] pb-3">
        {chapters.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              if (
                ch.id === 'bookshelf' &&
                activeChapter !== 'bookshelf' &&
                onBeforeEnterBookshelf
              ) {
                onBeforeEnterBookshelf(() => setActiveChapter('bookshelf'));
                return;
              }
              journalAudio.playSparkle(idx);
              setActiveChapter(ch.id);
            }}
            className={`border px-4 py-2 text-left text-xs transition cursor-pointer ${
              activeChapter === ch.id
                ? 'border-[var(--rose-accent)] bg-[var(--rose-accent)] text-white shadow-sm'
                : 'border-[#dfb8c8] bg-[#fffaf7] text-[var(--ink-plum)] hover:border-[var(--rose-accent)]'
            }`}
          >
            <div className="font-semibold">{ch.label}</div>
            <div className="text-[10px] opacity-80">{ch.medium}</div>
          </button>
        ))}
      </div>

      {/* A. LEARNING BEYOND THE CLASSROOM */}
      {activeChapter === 'youtube' && (
        <div className="space-y-5 animate-chapter-soft">
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-plum)]">
            {isAz
              ? 'İngilis dilində YouTube videoları izləməkdən həqiqətən zövq alıram — bu, həm dinləmə bacarığımı gücləndirir, həm də adi mühazirələrdən kənarda tədris videolarını, texnologiya və elmi, eləcə də maraqlı faktları araşdırmağa imkan verir.'
              : 'I genuinely enjoy watching YouTube videos in English—it strengthens my listening skills while letting me explore educational videos, technology and science, and surprising facts well beyond regular lectures.'}
          </p>

          <div className="mx-auto max-w-4xl">
            <div className="rounded-t-2xl border-4 border-[#573947] bg-[#fffaf7] p-5 shadow-lg">
              <div className="mb-4 flex items-center justify-between border-b border-[#e5c5d2] pb-2">
                <span className="font-display text-lg font-semibold italic text-[var(--rose-accent)]">
                  {isAz ? 'İngiliscə Maraq Video Rəfi' : 'English Curiosity Video Shelf'}
                </span>
                <span className="font-mono-num text-[11px] text-[var(--ink-soft)]">
                  {isAz ? '3 Seçilmiş Kateqoriya' : '3 Curated Categories'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                <div className="space-y-2.5 md:col-span-6">
                  {YOUTUBE_LEARNING_LIBRARY.map((vid, idx) => {
                    const azVid = AZ_LEARNING_SLOTS[vid.id];
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => {
                          journalAudio.playSparkle(idx);
                          setSelectedVideoId(vid.id);
                        }}
                        className={`w-full border p-3.5 text-left transition cursor-pointer ${
                          selectedVideo.id === vid.id
                            ? 'border-[var(--rose-accent)] bg-[#fff1f6] shadow-xs'
                            : 'border-[#e4c4d0] bg-white hover:border-[var(--rose-accent)]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] text-[var(--rose-accent)]">
                          <span className="font-semibold">
                            {isAz && azVid ? azVid.category : vid.category}
                          </span>
                          <span className="font-mono-num">{vid.duration}</span>
                        </div>
                        <div className="font-display mt-1 text-xl font-semibold text-[var(--ink-plum)]">
                          {isAz && azVid ? azVid.title : vid.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="paper-vellum flex flex-col justify-between border border-[#e3c79e] p-4 md:col-span-6">
                  <div className="flex aspect-video flex-col items-center justify-center bg-[#2c1922] p-5 text-center text-rose-100">
                    <span className="text-xs font-medium uppercase tracking-widest text-amber-200">
                      {isAz && selectedVideoAz ? selectedVideoAz.category : selectedVideo.category}
                    </span>
                    <div className="font-display mt-2 text-2xl font-semibold text-white">
                      {isAz && selectedVideoAz ? selectedVideoAz.title : selectedVideo.title}
                    </div>
                    <span className="font-mono-num mt-2 text-xs text-rose-200/80">
                      {isAz ? `Konsept önizləmə · ${selectedVideo.duration}` : `Concept preview · ${selectedVideo.duration}`}
                    </span>
                  </div>
                  <p className="font-hand mt-3 text-xl leading-snug text-[#462734]">
                    {isAz && selectedVideoAz ? selectedVideoAz.whyIWatch : selectedVideo.whyIWatch}
                  </p>
                </div>
              </div>
            </div>
            <div className="mx-auto h-3.5 w-[103%] -ml-[1.5%] rounded-b-xl bg-[#6f4c5c] shadow" />
          </div>
        </div>
      )}

      {/* B. ANALYTICAL MIND */}
      {activeChapter === 'mind' && (
        <div className="paper-grid relative border border-[#dec0ad] p-6 shadow-sm animate-chapter-soft sm:p-8">
          <div
            aria-hidden="true"
            className="washi-tape washi-gold pointer-events-none absolute -top-2.5 left-8 h-4 w-24 -rotate-2"
          />

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl font-semibold italic text-[var(--rose-accent)] sm:text-4xl">
                {isAz
                  ? '“Əzbərləməkdənsə, özüm anlamağı üstün tuturam.”'
                  : '“I’d rather figure it out than memorize it.”'}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-plum)]">
                {isAz
                  ? 'Tərifləri səbəbini anlamadan sadəcə əzbərləməkdənsə, analitik düşüncə, məntiqi mühakimə və sistemlərin necə işlədiyini dərindən başa düşməklə inkişaf edirəm.'
                  : 'I thrive on analytical thinking, reasoning, and figuring out how systems work—not simply memorizing definitions without understanding why they click.'}
              </p>
            </div>

            <div className="h-20 w-28 overflow-hidden rotate-2 shrink-0">
              <img
                src="/assets/aistudio/download__1__05e60b68.jpg"
                alt="If Plan A didn't work. The alphabet has 25 more letters sticker"
                loading="lazy"
                className="pointer-events-none h-full w-full scale-110 object-cover object-center mix-blend-multiply"
              />
            </div>
          </div>

          {/* Interactive SVG-Shaped Jigsaw Puzzle Pieces */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {MIND_PUZZLE_PIECES.map((piece, idx) => {
              const active = piece.id === selectedPuzzle.id;
              const azPiece = AZ_PUZZLES[piece.id];
              return (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => {
                    journalAudio.playSparkle(idx);
                    setSelectedPuzzleId(piece.id);
                  }}
                  className={`relative flex h-24 w-44 flex-col items-center justify-center border-2 px-4 text-center transition-all cursor-pointer ${
                    active
                      ? 'border-[var(--rose-accent)] bg-[var(--rose-accent)] text-white shadow-lg -translate-y-1'
                      : 'border-[#d6aebf] bg-[#fffdf9] text-[var(--ink-plum)] hover:border-[var(--rose-accent)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 ${
                      active
                        ? 'border-[var(--rose-accent)] bg-[var(--rose-accent)]'
                        : 'border-[#d6aebf] bg-[#fffdf9]'
                    }`}
                  />
                  <span className="font-display text-xl font-semibold">
                    {isAz && azPiece ? azPiece.label : piece.label}
                  </span>
                  <span className="font-hand text-sm opacity-80">
                    {isAz ? 'parçaya kliklə' : 'click piece'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Unlocked Handwritten Insight Slip */}
          <div className="torn-bottom-edge paper-lined mt-6 border border-dashed border-[var(--rose-accent)] p-5 shadow-sm">
            <div className="font-mono-num text-xs font-semibold uppercase text-[var(--rose-accent)]">
              {isAz ? 'Parça yerləşdirildi' : 'Piece Placed'} ·{' '}
              {isAz && selectedPuzzleAz ? selectedPuzzleAz.label : selectedPuzzle.label}
            </div>
            <p className="font-hand mt-1 text-2xl leading-relaxed text-[#462734]">
              {isAz && selectedPuzzleAz ? selectedPuzzleAz.note : selectedPuzzle.note}
            </p>
          </div>
        </div>
      )}

      {/* C. THE 3D BOOKSHELF */}
      {activeChapter === 'bookshelf' && (
        <RevealOnScroll variant="scale" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-plum)]">
                {isAz ? 'Nailənin Kitab Rəfi ♡' : "Naila's Bookshelf ♡"}
              </h3>
              <p className="text-xs text-[var(--ink-soft)]">
                {isAz
                  ? 'Beyza Alkoç, Maral Atmaca, Franz Kafka, Dilara Keskin və Paulo Koelyo — qiymətimi və qeydlərimi oxumaq üçün 3D rəfdə istənilən kitaba kliklə.'
                  : 'Beyza Alkoç, Maral Atmaca, Franz Kafka, Dilara Keskin & Paulo Coelho — click any book on the 3D shelf to read my rating and notes.'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <SignatureButterfly
                size="sm"
                hiddenThought={
                  isAz
                    ? 'Səhifələr arasında zaman başqa bir dünyaya yavaşlayır ♡'
                    : 'Between pages, time slows down into another world ♡'
                }
              />
              <AuthorNoteSticker
                note={isAz ? AZ_AUTHOR_NOTES.bookshelf : AUTHOR_HIDDEN_NOTES.bookshelf}
              />
            </div>
          </div>

          <Bookshelf3D />
        </RevealOnScroll>
      )}

      {/* D. MUSIC PLAYLIST */}
      {activeChapter === 'music' && (
        <div className="space-y-5 animate-chapter-soft">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-plum)]">
                {isAz ? 'Vintaj Çəhrayı Vinil Pleyerim' : 'My Vintage Pink Turntable'}
              </h3>
              <p className="text-xs text-[var(--ink-soft)]">
                {isAz
                  ? 'Yalnız əl ilə idarə (heç vaxt avtomatik başlamır). Seçdiyin 7 YouTube trekinə qoşulub.'
                  : 'Manual play only (never autoplays). Connected to your 7 selected YouTube tracks.'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/831336412509853239_e546d1a7.jpg"
                alt="Music is therapy sticker"
                loading="lazy"
                className="pointer-events-none h-11 w-32 -rotate-2 object-contain mix-blend-multiply drop-shadow-xs"
              />
              <AuthorNoteSticker
                note={isAz ? AZ_AUTHOR_NOTES.music : AUTHOR_HIDDEN_NOTES.music}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Vintage Pink Turntable Deck */}
            <div className="paper-vellum relative flex flex-col justify-between border border-[#d6b2c2] p-6 shadow-md lg:col-span-6">
              <div
                aria-hidden="true"
                className="washi-tape washi-polka pointer-events-none absolute -top-2.5 left-10 h-4 w-20 -rotate-2"
              />

              <div className="flex flex-wrap items-center gap-5">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-[#24121b] shadow-lg border-4 border-[#3a1f2d]">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#fff4f7] ${
                      isPlayingAudio ? 'animate-vinyl-spin' : ''
                    }`}
                    style={{ backgroundColor: currentSong.coverPlaceholderColor }}
                  >
                    {currentSong.coverImage ? (
                      <img
                        src={currentSong.coverImage}
                        alt={`${currentSong.title} artwork`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      <Disc3 className="h-6 w-6 text-[#28141e]" aria-hidden="true" />
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--rose-accent)]">
                    {isAz ? 'Trek' : 'Track'} 0{songIndex + 1} / 0{MUSIC_PLAYLIST.length}
                  </div>
                  <h4 className="font-display truncate text-3xl font-semibold text-[var(--ink-plum)]">
                    {currentSong.title}
                  </h4>
                  <p className="text-sm font-medium text-[var(--ink-soft)]">{currentSong.artist}</p>

                  <div className="mt-3 flex h-5 items-end gap-1" aria-hidden="true">
                    {[0.12, 0.28, 0.42, 0.16, 0.34, 0.22].map((delay, i) => (
                      <span
                        key={i}
                        className={`w-1.5 bg-[var(--rose-accent)] ${
                          isPlayingAudio ? 'eq-bar h-5' : 'h-1.5 opacity-40'
                        }`}
                        style={isPlayingAudio ? { animationDelay: `${delay}s` } : undefined}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {currentSong.audioSrc ? (
                <audio
                  ref={audioRef}
                  src={currentSong.audioSrc}
                  onTimeUpdate={(e) => {
                    const el = e.currentTarget;
                    if (el.duration) setAudioProgress((el.currentTime / el.duration) * 100);
                  }}
                  onEnded={() => setIsPlayingAudio(false)}
                />
              ) : null}

              {currentSong.embedUrl && (
                <div className="mt-4 space-y-2">
                  <div className="aspect-video w-full overflow-hidden border border-[#dfc0cd] bg-[#24121b]">
                    <iframe
                      key={currentSong.id}
                      ref={embedIframeRef}
                      src={currentSong.embedUrl}
                      title={`${currentSong.artist} — ${currentSong.title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                  {currentSong.youtubeUrl && (
                    <div className="flex justify-end">
                      <a
                        href={currentSong.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--rose-accent)] underline underline-offset-4 hover:text-[var(--cover-burgundy)]"
                      >
                        <span>{isAz ? 'YouTube-da aç' : 'Open on YouTube'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Progress Bar */}
              <div className="mt-5">
                <div className="h-2 w-full overflow-hidden bg-[#e6c5d1]">
                  <div
                    className="h-full bg-[var(--rose-accent)] transition-all"
                    style={{ width: `${audioProgress}%` }}
                  />
                </div>
              </div>

              {/* Tactile Controls */}
              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  type="button"
                  aria-label={isAz ? 'Əvvəlki trek' : 'Previous track'}
                  onClick={() =>
                    setSongIndex((prev) => (prev - 1 + MUSIC_PLAYLIST.length) % MUSIC_PLAYLIST.length)
                  }
                  className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
                >
                  <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAz ? 'Əvvəlki' : 'Prev'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-1.5 bg-[var(--rose-accent)] px-6 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[var(--cover-burgundy)] cursor-pointer"
                >
                  {isPlayingAudio ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{isAz ? (isPlayingAudio ? 'Fasilə' : 'Oxut') : isPlayingAudio ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  type="button"
                  aria-label={isAz ? 'Növbəti trek' : 'Next track'}
                  onClick={() => setSongIndex((prev) => (prev + 1) % MUSIC_PLAYLIST.length)}
                  className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
                >
                  <span>{isAz ? 'Növbəti' : 'Next'}</span>
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {playerNotice && (
                <p className="mt-3 border border-dashed border-[#cfa3b6] bg-white/85 p-3 text-xs leading-relaxed text-[var(--ink-soft)]">
                  {playerNotice}
                </p>
              )}
            </div>

            {/* Lined Tracklist Sheet */}
            <div className="paper-lined border border-[#dfb8c8] p-5 shadow-sm lg:col-span-6">
              <div className="mb-3 font-mono-num text-xs font-semibold uppercase text-[var(--rose-accent)]">
                {isAz ? 'Mahnı Siyahısı (7 Mahnı)' : 'Playlist Ledger (7 Songs)'}
              </div>
              <ul className="space-y-1.5">
                {MUSIC_PLAYLIST.map((song, idx) => {
                  const selected = idx === songIndex;
                  return (
                    <li key={song.id}>
                      <button
                        type="button"
                        onClick={() => {
                          journalAudio.playSparkle(idx);
                          setSongIndex(idx);
                        }}
                        className={`flex w-full items-center justify-between border-b border-dotted border-[#d9b3c3] px-3 py-2 text-left text-xs transition cursor-pointer ${
                          selected
                            ? 'bg-[#fff0f6] font-semibold text-[var(--ink-plum)]'
                            : 'text-[var(--ink-soft)] hover:bg-white/60'
                        }`}
                      >
                        <span>
                          <span className="font-mono-num mr-2 text-[var(--rose-accent)]">
                            0{idx + 1}.
                          </span>
                          {song.artist} — {song.title}
                        </span>
                        <span className="font-mono-num text-[10px]">
                          {isAz
                            ? song.audioSrc
                              ? 'Audio hazır'
                              : song.embedUrl
                                ? 'YouTube hazır'
                                : 'Mənbə yeri'
                            : song.audioSrc
                              ? 'Audio ready'
                              : song.embedUrl
                                ? 'YouTube ready'
                                : 'Source slot'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ADDITIONAL SUBSECTION — MY YOUTUBE CORNER */}
      <RevealOnScroll>
        <YouTubeCornerSection />
      </RevealOnScroll>
    </div>
  );
};
