import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { PROFILE, SCENE_ASSETS } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_PROFILE } from '../../../i18n/azData';
import { ScrapbookLightbox } from '../ScrapbookLightbox';
import { RevealOnScroll, useDecorativeParallax } from '../RevealOnScroll';
import { SignatureButterfly } from '../SignatureButterfly';
import { ShadowStoryReveal } from '../universe/ShadowStoryReveal';
import { ObservatoryStarToken } from '../universe/ObservatoryStarToken';
import { WordBecomesWorld } from '../universe/WordBecomesWorld';

export const HomePage: React.FC = () => {
  const { isAz } = useLanguage();
  const [lampOn, setLampOn] = useState(false);
  const [noteUnfolded, setNoteUnfolded] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<0 | 1>(0);
  const [primaryBroken, setPrimaryBroken] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const floralParallaxRef = useDecorativeParallax(12);

  const fullName = isAz ? AZ_PROFILE.fullName : PROFILE.fullName;
  const university = isAz ? AZ_PROFILE.university : PROFILE.university;
  const course = isAz ? AZ_PROFILE.course : PROFILE.course;
  const polaroidCaption = isAz ? AZ_PROFILE.polaroidCaption : PROFILE.polaroidCaption;
  const welcomeQuote = isAz ? AZ_PROFILE.welcomeQuote : PROFILE.welcomeQuote;
  const foldedWelcomeNote = isAz ? AZ_PROFILE.foldedWelcomeNote : PROFILE.foldedWelcomeNote;

  const activePhotoSrc =
    photoIndex === 0
      ? primaryBroken
        ? PROFILE.portraitFallback
        : PROFILE.portraitPrimary
      : PROFILE.portraitSecondary;

  const toggleLamp = () => {
    setLampOn((prev) => {
      const next = !prev;
      journalAudio.playLampClick(next);
      return next;
    });
  };

  return (
    <div
      className={`relative transition-all duration-700 ${
        lampOn ? 'bg-gradient-to-br from-[#fff5dc]/45 via-[#ffefd2]/25 to-transparent' : ''
      }`}
    >
      {/* Warm Edison Bulb Gradual Radial Spread Illumination */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-6 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,212,118,0.48)_0%,rgba(255,228,168,0.2)_45%,transparent_72%)] transition-opacity duration-700 ${
          lampOn ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Subtle Floating Hand-Drawn Stars, Hearts, Butterflies & Sparkles */}
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none transition-opacity duration-700 ${
          lampOn ? 'opacity-95' : 'opacity-45'
        }`}
      >
        {/* Drawn 4-point star */}
        <svg viewBox="0 0 24 24" className="absolute top-4 left-4 h-5 w-5 text-[#c85b83] animate-float-gentle">
          <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor" opacity="0.7" />
        </svg>
        {/* Drawn small butterfly */}
        <svg
          viewBox="0 0 32 32"
          className="absolute top-12 left-[47%] hidden h-6 w-6 text-[#b96787] animate-float-gentle lg:block"
          style={{ animationDelay: '1.1s' }}
        >
          <path
            d="M16 15 C11 7, 3 9, 5 16 C7 21, 13 19, 16 17 C19 19, 25 21, 27 16 C29 9, 21 7, 16 15 Z M16 10 L16 23"
            fill="currentColor"
            fillOpacity="0.32"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
        <span
          className="font-hand absolute bottom-4 left-6 text-2xl text-[#b78042] animate-float-gentle"
          style={{ animationDelay: '0.7s' }}
        >
          ♡
        </span>
        <span
          className="font-hand absolute right-4 bottom-6 text-2xl text-[#b78042] animate-float-gentle"
          style={{ animationDelay: '0.4s' }}
        >
          ✧
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT SPREAD: Taped Polaroid Portrait + Pressed Rose Cutout + Handwritten Signature */}
        <RevealOnScroll className="relative flex flex-col items-center lg:col-span-5" variant="scale">
          {/* Small Pressed Botanical Corner Scrap with gentle parallax */}
          <div
            ref={floralParallaxRef}
            className="pointer-events-none absolute -bottom-2 -left-1 hidden w-24 rotate-12 opacity-85 sm:block"
          >
            <img
              src={SCENE_ASSETS.pressedFlowers}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-square w-full border border-[#e3c7d1] bg-white object-cover p-1 shadow-sm"
            />
          </div>

          {/* Taped Polaroid Photograph (Lifts on hover, expands on click) */}
          <div className="relative w-full max-w-[285px] -rotate-2 border border-[#e5c7d3] bg-[#fffdf9] p-3.5 pb-6 shadow-[0_18px_36px_-12px_rgba(72,26,45,0.34)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_26px_44px_-12px_rgba(72,26,45,0.4)]">
            {/* Patterned Washi Tape Holding Polaroid */}
            <div
              aria-hidden="true"
              className="washi-tape washi-rose pointer-events-none absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 rotate-2"
            />

            {/* Metallic Brass Paperclip on Top Left */}
            <svg
              viewBox="0 0 28 56"
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 left-5 h-10 w-5 text-[#b78042] drop-shadow-sm"
            >
              <path
                d="M10 14 V42 C10 47, 18 47, 18 42 V10 C18 4, 6 4, 6 10 V36 C6 39, 14 39, 14 36 V16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            <button
              type="button"
              onClick={() => {
                journalAudio.playSparkle(2);
                setLightboxOpen(true);
              }}
              aria-label={isAz ? 'Portret şəklinə tam ölçüdə bax' : 'Inspect portrait photograph in full view'}
              className="group relative block w-full overflow-hidden border border-[#eed7e0] bg-[#fceef3] cursor-pointer"
            >
              <img
                src={activePhotoSrc}
                alt={fullName}
                referrerPolicy="no-referrer"
                onError={() => {
                  if (photoIndex === 0) setPrimaryBroken(true);
                }}
                className={`${
                  photoIndex === 0 ? 'aspect-[4/5] object-cover' : 'aspect-[16/9] object-cover object-center'
                } w-full transition-transform duration-500 group-hover:scale-[1.03]`}
              />
              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-[#28141e]/75 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" aria-hidden="true" />
                {isAz ? 'Bax' : 'View'}
              </span>
            </button>

            <div className="mt-3 flex items-center justify-between gap-2 px-1">
              <p className="font-hand text-2xl text-[var(--ink-plum)]">
                {polaroidCaption}
              </p>
              <button
                type="button"
                onClick={() => {
                  journalAudio.playPaperRustle();
                  setPhotoIndex((p) => (p === 0 ? 1 : 0));
                }}
                title={isAz ? 'Nailənin Polaroid şəkilləri arasında keçid et' : "Switch between Naila's Polaroid snapshots"}
                className="font-mono-num shrink-0 border border-[#dfc1cd] bg-[#fff6f9] px-2 py-0.5 text-[10px] font-semibold text-[var(--rose-accent)] transition hover:border-[var(--rose-accent)] cursor-pointer"
              >
                {photoIndex + 1}/2 ↺
              </button>
            </div>
          </div>

          {/* Handwritten Fountain-Pen SVG Signature + Signature Butterfly + Desk Sticker */}
          <div className="relative mt-6 text-center">
            <div className="absolute -top-3 -right-7 z-20">
              <SignatureButterfly
                size="sm"
                hiddenThought={
                  isAz
                    ? 'Hər böyük xəyal boş bir səhifədə sakit bir eskiz kimi başlayır ♡'
                    : 'Every big dream starts as a quiet sketch on a blank page ♡'
                }
              />
            </div>
            <svg
              viewBox="0 0 280 70"
              className="mx-auto h-14 w-60 text-[var(--rose-accent)]"
              aria-label={isAz ? 'Nailə Quliyevanın əl yazısı imzası' : 'Handwritten signature of Naila Guliyeva'}
            >
              <path
                d="M20 48 C24 18, 32 14, 36 44 C40 22, 50 20, 54 41 C60 30, 70 30, 74 43 C80 24, 84 14, 86 45 M96 35 C106 27, 116 35, 110 45 C104 49, 96 41, 106 35 M126 21 C124 37, 130 47, 142 37 C154 25, 156 45, 168 37 C178 29, 186 45, 200 35 C216 25, 228 45, 248 29"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="font-hand text-xl text-[var(--ink-soft)]">
              {fullName}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              <ShadowStoryReveal
                silhouette="butterfly"
                secretEn="Even a tiny paper butterfly casts the shadow of an entire universe when the desk lamp warms it ♡"
                secretAz="Masa lampası işıqlandırdıqda hətta kiçik kağız kəpənəyin belə bütöv bir kainat kölgəsi görünür ♡"
              />
              <ObservatoryStarToken
                starId="star-home"
                hintEn="Second Observatory Star tucked beside Naila's signature"
                hintAz="Nailənin imzası yanında gizlənmiş ikinci ulduz"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-5">
              <img
                src="./assets/aistudio/Pin_de_Tori_Machado_em_Instagram___Cita__es_positivas__Adesivos_sticker_1663_690e32a4.jpg"
                alt="Pretty girls study hard sticker"
                loading="lazy"
                className="pointer-events-none h-24 w-40 -rotate-3 object-contain mix-blend-multiply drop-shadow-xs sm:h-28 sm:w-44"
              />
              <img
                src="./assets/aistudio/laptop_sticker_aesthetic___sabrina_carpenter_busy_woman_93075f98.jpg"
                alt="Busy Woman sticker"
                loading="lazy"
                className="pointer-events-none h-20 w-36 rotate-3 object-contain mix-blend-multiply drop-shadow-xs sm:h-24 sm:w-40"
              />
            </div>
          </div>
        </RevealOnScroll>

        {/* RIGHT SPREAD: Hanging Vintage Edison Bulb + Welcome Quote + Folded Envelope Note */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-4 border-b border-dashed border-[#d9b4c4] pb-4">
            <div className="pt-2">
              <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
                {isAz ? 'Fəsil 01 · Ana Səhifə' : 'Chapter 01 · Home'}
              </span>
              <h1 className="font-display mt-1 text-4xl font-semibold text-[var(--ink-plum)] sm:text-5xl">
                {fullName}
              </h1>
              <p className="mt-1 text-xs font-medium text-[var(--ink-soft)]">
                {university} · {course}
              </p>
            </div>

            {/* Realistic Vintage Hanging Edison Light Bulb with Pull Chain */}
            <div className="flex flex-col items-center shrink-0 -mt-4 sm:-mt-8">
              <button
                type="button"
                onClick={toggleLamp}
                aria-pressed={lampOn}
                aria-label={
                  isAz
                    ? lampOn
                      ? 'Asma lampanı söndür'
                      : 'Asma lampanı yandırmaq üçün mis zənciri çək'
                    : lampOn
                      ? 'Switch off vintage hanging lamp'
                      : 'Pull brass chain to switch on vintage hanging lamp'
                }
                className="group flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[var(--rose-accent)] cursor-pointer"
              >
                <svg viewBox="0 0 84 148" className="h-36 w-20 drop-shadow-sm">
                  {/* Braided suspension cord */}
                  <line x1="42" y1="0" x2="42" y2="34" stroke="#6f4e43" strokeWidth="3" />
                  {/* Brass socket cap & fluted collar */}
                  <rect x="33" y="32" width="18" height="12" rx="2" fill="#b78042" />
                  <rect x="31" y="42" width="22" height="8" rx="2" fill="#9a6830" />
                  {/* Edison Glass Bulb */}
                  <path
                    d="M31 50 C21 59, 20 79, 29 90 C34 96, 50 96, 55 90 C64 79, 63 59, 53 50 Z"
                    fill={lampOn ? '#ffebad' : '#fff8f2'}
                    fillOpacity={lampOn ? 0.96 : 0.72}
                    stroke={lampOn ? '#e59a24' : '#c69cae'}
                    strokeWidth="2"
                  />
                  {/* Glowing Inner Filament */}
                  <path
                    d="M37 52 V71 L40 66 L42 74 L44 66 L47 71 V52"
                    fill="none"
                    stroke={lampOn ? '#f59e0b' : '#a48996'}
                    strokeWidth={lampOn ? '2.2' : '1.4'}
                    strokeLinecap="round"
                  />
                  {/* Warm bulb aura */}
                  {lampOn && (
                    <circle cx="42" cy="73" r="34" fill="#fbbf24" fillOpacity="0.24" />
                  )}
                  {/* Interactive Beaded Brass Pull Chain */}
                  <g className="transition-transform duration-200 group-active:translate-y-2">
                    <line
                      x1="54"
                      y1="46"
                      x2="58"
                      y2="112"
                      stroke="#9a6830"
                      strokeWidth="1.5"
                      strokeDasharray="2 3"
                    />
                    <circle cx="58" cy="116" r="5" fill="#b78042" stroke="#7c5223" strokeWidth="1" />
                  </g>
                </svg>
                <span className="font-hand -mt-2 text-lg font-semibold text-[var(--rose-accent)]">
                  {isAz
                    ? lampOn
                      ? 'Lampa işıq saçır ✦'
                      : 'Zənciri çək'
                    : lampOn
                      ? 'Lamp glowing ✦'
                      : 'Pull chain'}
                </span>
              </button>
            </div>
          </div>

          {/* Torn Vellum Introductory Quote Scrap with Paper Physics & Word-Becomes-World */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="washi-tape washi-gold pointer-events-none absolute -top-2.5 left-8 h-4 w-20 -rotate-2"
            />
            <blockquote className="torn-paper-edge paper-vellum paper-physics-curl border border-[#e3c79e] p-6 shadow-md">
              <p className="font-hand text-2xl leading-relaxed text-[var(--ink-plum)] sm:text-3xl">
                &ldquo;{welcomeQuote}&rdquo;
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-soft)]">
                <span>✦</span>
                <WordBecomesWorld
                  word={isAz ? 'Xəyal gücü' : 'Imagination'}
                  formation="butterfly"
                  whisperEn="Stars & rose stardust swirl gently into a butterfly horizon"
                  whisperAz="Ulduzlar və çəhrayı parıltılar kəpənək üfüqünə çevrilir"
                />
                <span>·</span>
                <WordBecomesWorld
                  word={isAz ? 'Ümid' : 'Hope'}
                  formation="constellation"
                  whisperEn="Every quiet page is connected by invisible starlight"
                  whisperAz="Hər sakit səhifə görünməz ulduz işığı ilə birləşir"
                />
              </div>
            </blockquote>
          </div>

          {/* Interactive Sealed Envelope Containing Folded Welcome Note */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                journalAudio.playPaperRustle();
                setNoteUnfolded((prev) => !prev);
              }}
              aria-expanded={noteUnfolded}
              className="group relative flex w-full items-center justify-between border border-[#dcaec1] bg-gradient-to-r from-[#fce9f0] to-[#fff5f8] px-5 py-4 text-left shadow-sm transition hover:border-[var(--rose-accent)] active:scale-[0.99] cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                {/* Tiny Wax Seal Emblem */}
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--rose-accent)] text-sm text-white shadow transition-transform group-hover:scale-105"
                >
                  ♡
                </span>
                <div>
                  <div className="font-display text-xl font-semibold text-[var(--ink-plum)]">
                    {isAz ? 'İçəridə qatlanmış xoş gəlmisiniz qeydi' : 'A folded welcome note inside'}
                  </div>
                  <div className="text-xs text-[var(--ink-soft)]">
                    {isAz
                      ? noteUnfolded
                        ? 'Zərfə geri qatlamaq üçün kliklə'
                        : 'Zərfi açmaq üçün kliklə'
                      : noteUnfolded
                        ? 'Click to fold back into the envelope'
                        : 'Click to open the envelope'}
                  </div>
                </div>
              </div>
              <span className="font-hand text-xl text-[var(--rose-accent)]">
                {isAz ? (noteUnfolded ? 'Geri qatla' : 'Qeydi aç →') : noteUnfolded ? 'Fold back' : 'Open note →'}
              </span>
            </button>

            {noteUnfolded && (
              <div className="paper-lined torn-bottom-edge mt-2 border border-[#e0becb] p-6 shadow-lg animate-letter-unfold">
                <p className="font-hand text-2xl leading-relaxed text-[#422330]">
                  {foldedWelcomeNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <ScrapbookLightbox
          src={activePhotoSrc}
          alt={fullName}
          caption={polaroidCaption}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
};
