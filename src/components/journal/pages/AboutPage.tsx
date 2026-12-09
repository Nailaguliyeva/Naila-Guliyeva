import React, { useState } from 'react';
import { ABOUT_ENTRIES, PERSONAL_TIMELINE, PROFILE, SCENE_ASSETS } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_ABOUT, AZ_TIMELINE } from '../../../i18n/azData';
import { ScrapbookLightbox } from '../ScrapbookLightbox';
import { RevealOnScroll, useDecorativeParallax } from '../RevealOnScroll';
import { SignatureButterfly } from '../SignatureButterfly';
import { MemoryConstellation } from '../universe/MemoryConstellation';
import { StaircaseOfBecoming } from '../universe/StaircaseOfBecoming';
import { GalleryOfAlmosts } from '../universe/GalleryOfAlmosts';
import { FutureSelfLetter } from '../universe/FutureSelfLetter';
import { ObservatoryStarToken } from '../universe/ObservatoryStarToken';
import { WordBecomesWorld } from '../universe/WordBecomesWorld';

export const AboutPage: React.FC = () => {
  const { isAz } = useLanguage();
  const [openTimelineId, setOpenTimelineId] = useState<string | null>(PERSONAL_TIMELINE[0].id);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(
    null
  );
  const sketchParallaxRef = useDecorativeParallax(10);
  const postcardParallaxRef = useDecorativeParallax(12);

  const entry01Paragraphs = isAz ? AZ_ABOUT.entry01Paragraphs : ABOUT_ENTRIES.entry01Paragraphs;
  const entry02Paragraphs = isAz ? AZ_ABOUT.entry02Paragraphs : ABOUT_ENTRIES.entry02Paragraphs;
  const valuesList = isAz ? AZ_ABOUT.valuesList : ABOUT_ENTRIES.valuesList;
  const dreamsList = ABOUT_ENTRIES.dreamsList.map((d, i) => ({
    ...d,
    text: isAz ? AZ_ABOUT.dreamsList[i]?.text ?? d.text : d.text,
  }));

  const activeTimelineNode = PERSONAL_TIMELINE.find((n) => n.id === openTimelineId);
  const activeTimelineAz = openTimelineId ? AZ_TIMELINE[openTimelineId] : undefined;

  return (
    <div className="journal-chapter-page space-y-8">
      {/* Chapter Header */}
      <div className="journal-chapter-header flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-[#d9b3c3] pb-3">
        <div>
          <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz ? 'Fəsil 02 · Dörd Albom Səhifəsi' : 'Chapter 02 · Four Scrapbook Spreads'}
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)] sm:text-4xl">
            {isAz ? 'Haqqımda' : 'About Me'}
          </h2>
        </div>
        <span className="font-hand text-xl text-[var(--rose-accent)]">
          {isAz ? 'xatirələr, xarakter, dəyərlər və xəyallar' : 'memories, personality, values & dreams'}
        </span>
      </div>

      {/* SPREAD 01 — ENTRY 01: WHO AM I? */}
      <section className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <article className="paper-lined torn-paper-edge relative border border-[#e3c2cf] p-6 shadow-md lg:col-span-8 sm:p-8">
          <div
            aria-hidden="true"
            className="washi-tape washi-rose pointer-events-none absolute -top-2.5 left-10 h-4 w-24 -rotate-2"
          />

          <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
            <h3 className="font-display text-3xl font-semibold text-[var(--ink-plum)]">
              {isAz ? AZ_ABOUT.entry01Title : ABOUT_ENTRIES.entry01Title}
            </h3>

            {/* Achievement Stamp + I.Win Star Sticker */}
            <div className="flex items-center gap-2.5">
              <img
                src="./assets/aistudio/Motivational__I_Win__Red_Star_Aesthetic_Sticker_e04a4419.jpg"
                alt="I.Win watercolor red star sticker"
                loading="lazy"
                className="pointer-events-none h-20 w-20 -rotate-6 object-contain mix-blend-multiply drop-shadow-xs sm:h-24 sm:w-24"
              />
              <div className="-rotate-3 border-2 border-double border-[var(--rose-accent)] bg-[#fff5f8] px-4 py-1.5 text-center shadow-xs">
                <div className="font-mono-num text-sm font-bold tracking-wider text-[var(--rose-accent)]">
                  656.6 / 700
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-soft)]">
                  {isAz ? 'DİM İmtahan Möhürü' : 'State Exam Stamp'}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-[var(--ink-plum)]">
            {entry01Paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>

        {/* Real Landscape Polaroid Snapshot of Naila by the Window */}
        <aside ref={sketchParallaxRef} className="relative flex flex-col items-center lg:col-span-4">
          <button
            type="button"
            onClick={() => {
              journalAudio.playSparkle(2);
              setLightboxImage({
                src: PROFILE.portraitSecondary,
                caption: isAz
                  ? 'Nailə · ADA Universiteti — bu jurnalı xəyal edərkən ♡'
                  : 'Naila · ADA University — dreaming up this journal ♡',
              });
            }}
            aria-label={isAz ? 'Nailənin pəncərə önü şəklinə bax' : 'Inspect Naila window portrait'}
            className="group relative w-full max-w-[300px] rotate-2 border border-[#e3c79e] bg-[#fffdf8] p-3 pb-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-xl cursor-pointer"
          >
            <div
              aria-hidden="true"
              className="washi-tape washi-gold pointer-events-none mx-auto -mt-5 mb-2 h-4 w-20 -rotate-2"
            />
            <img
              src={PROFILE.portraitSecondary}
              alt={isAz ? 'Nailə Quliyeva səhər pəncərəsinə baxır' : 'Naila Guliyeva looking toward a bright morning window'}
              className="aspect-[16/9] w-full border border-[#e6d1c6] object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <p className="font-hand mt-2.5 text-center text-xl leading-snug text-[var(--ink-plum)]">
              {isAz
                ? 'Nailə + AI Dostlar: ideyaları interaktiv səhifələrə çevirərkən ♡'
                : 'Naila + AI Buddies: turning ideas into interactive pages ♡'}
            </p>
          </button>
        </aside>
      </section>

      {/* SPREAD 02 — ENTRY 02: MY PERSONALITY (Dual Contrasting Mood Collage) */}
      <RevealOnScroll>
        <section className="relative border-y border-dashed border-[#d9b3c3] py-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Two Contrasting Mood Polaroids */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {/* Mood 1: Introverted / Quiet Observer */}
            <div className="-rotate-2 border border-[#d6cce2] bg-[#f7f4fb] p-3.5 shadow-md">
              <div
                aria-hidden="true"
                className="washi-tape washi-sage pointer-events-none mx-auto -mt-5 mb-2 h-3.5 w-16"
              />
              <svg viewBox="0 0 120 90" className="w-full bg-[#241c33] p-2" aria-hidden="true">
                <circle cx="90" cy="24" r="10" fill="#fef3c7" opacity="0.9" />
                <circle cx="24" cy="20" r="1.4" fill="#ffffff" />
                <circle cx="48" cy="14" r="1.8" fill="#ffffff" />
                <circle cx="66" cy="30" r="1.2" fill="#ffffff" />
                <path d="M22 70 Q60 54 98 70" fill="none" stroke="#c4b5fd" strokeWidth="2" />
                <rect x="44" y="54" width="32" height="18" rx="2" fill="#fdf6ec" />
              </svg>
              <div className="font-display mt-2.5 text-lg font-semibold text-[#2e2040]">
                {isAz ? 'Sakit Müşahidəçi' : 'Quiet Observer'}
              </div>
              <p className="font-hand text-base text-[#5a4a70]">
                {isAz ? 'sakit gecələr, kitablar və dərin düşüncələr' : 'calm nights, books & deep thoughts'}
              </p>
            </div>

            {/* Mood 2: Extroverted / Expressive Spark */}
            <div className="translate-y-3 rotate-2 border border-[#ecc4d4] bg-[#fff4f8] p-3.5 shadow-md">
              <div
                aria-hidden="true"
                className="washi-tape washi-polka pointer-events-none mx-auto -mt-5 mb-2 h-3.5 w-16"
              />
              <svg viewBox="0 0 120 90" className="w-full bg-[#fff0d8] p-2" aria-hidden="true">
                <circle cx="60" cy="34" r="16" fill="#f59e0b" opacity="0.32" />
                <circle cx="60" cy="34" r="9" fill="#f59e0b" opacity="0.75" />
                <path d="M24 62 Q40 48 56 62" fill="none" stroke="#b8426f" strokeWidth="2" />
                <path d="M64 62 Q80 48 96 62" fill="none" stroke="#b8426f" strokeWidth="2" />
                <circle cx="40" cy="68" r="6" fill="#f48fb1" />
                <circle cx="80" cy="68" r="6" fill="#b78042" />
              </svg>
              <div className="font-display mt-2.5 text-lg font-semibold text-[var(--ink-plum)]">
                {isAz ? 'İfadəli Qığılcım' : 'Expressive Spark'}
              </div>
              <p className="font-hand text-base text-[var(--ink-soft)]">
                {isAz ? 'isti gülüş və canlı söhbətlər' : 'warm laughter & lively talks'}
              </p>
            </div>
          </div>

          {/* Entry 02 Prose */}
          <article className="paper-vellum torn-paper-edge border border-[#e3c79e] p-6 shadow-sm lg:col-span-7 sm:p-7">
            <h3 className="font-display mb-3 text-3xl font-semibold text-[var(--ink-plum)]">
              {isAz ? AZ_ABOUT.entry02Title : ABOUT_ENTRIES.entry02Title}
            </h3>
            <div className="space-y-3 text-sm leading-relaxed text-[var(--ink-plum)]">
              {entry02Paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>
        </div>
        </section>
      </RevealOnScroll>

      {/* SPREAD 03 — ENTRY 03: WHAT I VALUE */}
      <RevealOnScroll>
        <section className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <article className="paper-grid border border-[#e3c7b0] p-6 shadow-sm lg:col-span-6 sm:p-7">
          <h3 className="font-display mb-3 text-3xl font-semibold text-[var(--ink-plum)]">
            {isAz ? AZ_ABOUT.entry03Title : ABOUT_ENTRIES.entry03Title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--ink-plum)]">
            {isAz ? AZ_ABOUT.entry03Intro : ABOUT_ENTRIES.entry03Intro}
          </p>
        </article>

        {/* Five Layered Handwritten Taped Paper Slips */}
        <div className="flex flex-wrap items-center justify-center gap-4 lg:col-span-6">
          {valuesList.map((val, idx) => {
            const tilts = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-1', '-rotate-3'];
            const icons = ['★', '🌱', '🕊️', '📖', '✦'];
            return (
              <div
                key={val}
                className={`relative border border-[#dfbecb] bg-[#fffdf8] px-5 py-3 shadow-md ${tilts[idx % tilts.length]}`}
              >
                <span
                  aria-hidden="true"
                  className="washi-tape washi-rose pointer-events-none absolute -top-2 left-1/2 h-3 w-12 -translate-x-1/2"
                />
                <span className="font-hand text-2xl font-semibold text-[var(--rose-accent)]">
                  <span aria-hidden="true" className="mr-1.5 text-base text-[#b78042]">
                    {icons[idx]}
                  </span>
                  {val}
                </span>
              </div>
            );
          })}
        </div>
        </section>
      </RevealOnScroll>

      {/* SPREAD 04 — ENTRY 04: MY DREAMS */}
      <RevealOnScroll>
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div ref={postcardParallaxRef} className="relative lg:col-span-5">
            <button
              type="button"
              onClick={() => {
                journalAudio.playSparkle(3);
                setLightboxImage({
                  src: SCENE_ASSETS.abroadPostcard,
                  caption: isAz
                    ? 'Xaricdə təhsil xəyalı — qlobus, poçt kartı və kağız təyyarə'
                    : 'Dreaming of studying abroad — globe, airmail postcard & paper airplane',
                });
              }}
              className="group relative block w-full -rotate-1 border border-[#e3c79e] bg-[#fffdf8] p-2.5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-xl cursor-pointer"
            >
              <div
                aria-hidden="true"
                className="washi-tape washi-gold pointer-events-none absolute -top-3 left-8 h-4 w-24 -rotate-3"
              />
              <img
                src={SCENE_ASSETS.abroadPostcard}
                alt={isAz ? 'Qlobus, poçt zərfi və kağız təyyarə' : 'Brass globe, stamped airmail envelope, and paper airplane on parchment'}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <p className="font-hand mt-2 text-center text-lg text-[var(--ink-soft)]">
                {isAz
                  ? 'Gələcək xaricdə təhsil fəslimə poçt kartı (böyütmək üçün kliklə)'
                  : 'Postcard to my future abroad chapter (click to inspect)'}
              </p>
            </button>
          </div>

        <article className="space-y-4 lg:col-span-7">
          <h3 className="font-display text-3xl font-semibold text-[var(--ink-plum)]">
            {isAz ? AZ_ABOUT.entry04Title : ABOUT_ENTRIES.entry04Title}
          </h3>
          <ul className="space-y-3">
            {dreamsList.map((dream) => (
              <li
                key={dream.id}
                className="flex items-start gap-3.5 border-b border-dotted border-[#d9b3c3] pb-3"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#dfc1cd] bg-[#fff5f8] text-base"
                >
                  {dream.icon === 'plane' ? '✈️' : dream.icon === 'star' ? '⭐' : '🌸'}
                </span>
                <span className="text-sm leading-relaxed text-[var(--ink-plum)]">
                  {dream.text}
                </span>
              </li>
            ))}
          </ul>
        </article>
        </section>
      </RevealOnScroll>

      {/* INTERACTIVE FUTURE TIMELINE — PAST, PRESENT & FUTURE */}
      <RevealOnScroll>
        <section className="paper-vellum relative border border-[#e3c79e] p-6 shadow-sm sm:p-7">
          <div
            aria-hidden="true"
            className="washi-tape washi-sage pointer-events-none absolute -top-2.5 right-10 h-4 w-24 rotate-2"
          />

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#dec09e] pb-3">
            <div>
              <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
                {isAz ? 'İnteraktiv Gələcək Zaman Xətti' : 'Interactive Future Timeline'}
              </span>
              <h3 className="font-display text-3xl font-semibold text-[var(--ink-plum)]">
                {isAz ? 'Keçmiş, İndi və Gələcək' : 'Past, Present & Future'}
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <img
                src="./assets/aistudio/Get_my_art_printed_on_awesome_products__Support_me__cdf6386c.jpg"
                alt="Trust the process sticker"
                loading="lazy"
                className="pointer-events-none h-16 w-36 -rotate-2 object-contain mix-blend-multiply drop-shadow-xs sm:h-20 sm:w-44"
              />
              <span className="font-hand text-xl text-[var(--rose-accent)]">
                {isAz ? 'Oxumaq üçün istənilən daşa kliklə' : 'Click any chapter stone to read inside'}
              </span>
              <SignatureButterfly
                size="sm"
                hiddenThought={
                  isAz
                    ? 'Hər maraqlı günlə olmaq istədiyim insana çevrilirəm ♡'
                    : "I'm still becoming who I hope to be—one curious day at a time ♡"
                }
              />
            </div>
          </div>

          <div className="space-y-7">
            {/* ERA 1: PAST */}
            <div>
              <div className="mb-2.5 flex items-center gap-2">
                <span className="font-mono-num border border-[#c89d72] bg-[#f4e4cd] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#6b4423]">
                  {isAz ? 'KEÇMİŞ — Başladığım Yer' : 'PAST — Where It Began'}
                </span>
                <span className="font-hand text-lg text-[#7a5436]">
                  {isAz ? 'qorunan xatirələr və bünövrə' : 'pressed memories & foundations'}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PERSONAL_TIMELINE.filter((n) => n.era === 'past').map((node) => {
                  const isOpen = openTimelineId === node.id;
                  const azNode = AZ_TIMELINE[node.id];
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        journalAudio.playPaperRustle();
                        setOpenTimelineId((prev) => (prev === node.id ? null : node.id));
                      }}
                      aria-expanded={isOpen}
                      className={`border-2 p-4 text-left transition-all active:scale-[0.98] cursor-pointer ${
                        isOpen
                          ? 'border-[#8f5b34] bg-[#fbf0df] shadow-md -translate-y-0.5'
                          : 'border-[#d7bb97] bg-[#fcf6eb] hover:border-[#8f5b34] hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="font-mono-num text-[10px] font-semibold uppercase text-[#8a5832]">
                        ✓ {isAz && azNode ? azNode.step : node.step}
                      </div>
                      <div className="font-display mt-1 text-lg font-semibold leading-snug text-[#3d2516]">
                        {isAz && azNode ? azNode.title : node.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ERA 2: PRESENT */}
            <div>
              <div className="mb-2.5 flex items-center gap-2">
                <span className="font-mono-num border border-[var(--rose-accent)] bg-[#fff0f6] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--rose-accent)]">
                  {isAz ? 'İNDİ — Hazırkı Mərhələ' : 'PRESENT — Where I Am'}
                </span>
                <span className="font-hand text-lg text-[var(--rose-accent)]">
                  {isAz ? 'hazırda yazılan sətirlər' : 'currently unfolding'}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PERSONAL_TIMELINE.filter((n) => n.era === 'present').map((node) => {
                  const isOpen = openTimelineId === node.id;
                  const azNode = AZ_TIMELINE[node.id];
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        journalAudio.playPaperRustle();
                        setOpenTimelineId((prev) => (prev === node.id ? null : node.id));
                      }}
                      aria-expanded={isOpen}
                      className={`border p-4 text-left transition-all active:scale-[0.98] cursor-pointer ${
                        isOpen
                          ? 'border-[var(--rose-accent)] bg-[#fff4f8] shadow-md -translate-y-0.5'
                          : 'border-[#dfb8c8] bg-[#fffdf9] hover:border-[var(--rose-accent)] hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="font-mono-num text-[10px] font-semibold uppercase text-[var(--rose-accent)]">
                        ✦ {isAz && azNode ? azNode.step : node.step}
                      </div>
                      <div className="font-display mt-1 text-lg font-semibold leading-snug text-[var(--ink-plum)]">
                        {isAz && azNode ? azNode.title : node.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ERA 3: FUTURE */}
            <div>
              <div className="mb-2.5 flex items-center gap-2">
                <span className="font-mono-num border border-dashed border-[#8c72bd] bg-[#f4effc]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#614a8f]">
                  {isAz ? 'GƏLƏCƏK — Getmək İstədiyim Üfüqlər' : 'FUTURE — Where I Hope to Go'}
                </span>
                <span className="font-hand text-lg text-[#6f579e]">
                  {isAz ? 'yazılmamış xəyallar və üfüqlər ✧' : 'unwritten dreams & horizons ✧'}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PERSONAL_TIMELINE.filter((n) => n.era === 'future').map((node) => {
                  const isOpen = openTimelineId === node.id;
                  const azNode = AZ_TIMELINE[node.id];
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        journalAudio.playSparkle(3);
                        setOpenTimelineId((prev) => (prev === node.id ? null : node.id));
                      }}
                      aria-expanded={isOpen}
                      className={`border border-dashed p-4 text-left transition-all active:scale-[0.98] cursor-pointer ${
                        isOpen
                          ? 'border-[#8c72bd] bg-gradient-to-br from-[#f6f1fe]/95 to-[#fff5fa]/95 shadow-md -translate-y-0.5'
                          : 'border-[#c5b5e2] bg-[#faf7ff]/75 hover:border-[#8c72bd] hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="font-mono-num text-[10px] font-semibold uppercase text-[#7b62ad]">
                        ✧ {isAz && azNode ? azNode.step : node.step} · {isAz ? 'Hədəf' : 'Aspiring'}
                      </div>
                      <div className="font-display mt-1 text-lg italic font-semibold leading-snug text-[#3d2d57]">
                        {isAz && azNode ? azNode.title : node.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {openTimelineId && activeTimelineNode && (
            <div
              key={openTimelineId}
              className="torn-bottom-edge paper-lined mt-6 border border-dashed border-[var(--rose-accent)] p-5 shadow-sm animate-letter-unfold"
            >
              <div className="font-mono-num mb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
                {isAz && activeTimelineAz ? activeTimelineAz.tag : activeTimelineNode.tag} ·{' '}
                {isAz && activeTimelineAz ? activeTimelineAz.step : activeTimelineNode.step}
              </div>
              <p className="font-hand text-2xl leading-relaxed text-[#462734]">
                {isAz && activeTimelineAz
                  ? activeTimelineAz.handwrittenNote
                  : activeTimelineNode.handwrittenNote}
              </p>
            </div>
          )}
        </section>
      </RevealOnScroll>

      {/* Experience 06: Interactive Memory Constellation */}
      <RevealOnScroll>
        <MemoryConstellation />
      </RevealOnScroll>

      {/* Experience 14: The Staircase of Becoming */}
      <RevealOnScroll>
        <StaircaseOfBecoming />
      </RevealOnScroll>

      {/* Experience 15: The Gallery of Almosts */}
      <RevealOnScroll>
        <GalleryOfAlmosts />
      </RevealOnScroll>

      {/* Experience 13: Wax-Sealed Letter From My Future Self */}
      <RevealOnScroll>
        <FutureSelfLetter />
      </RevealOnScroll>

      {/* Words Become Worlds & Third Discoverable Observatory Star */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <WordBecomesWorld
          word={isAz ? 'Maraq və İnam' : 'Curiosity'}
          formation="book"
          whisperEn="Curiosity opens pages that carry you from ADA University toward tomorrow"
          whisperAz="Maraq sizi ADA Universitetindən sabahlara aparan səhifələri açır"
        />
        <ObservatoryStarToken
          starId="star-about"
          hintEn="Third Observatory Star hidden near Naila's future horizons"
          hintAz="Gələcək üfüqlərin yanında gizlənmiş üçüncü ulduz"
        />
      </div>

      {/* Handwritten Footer Quote */}
      <p className="font-hand pt-2 text-center text-3xl text-[var(--rose-accent)]">
        &ldquo;{isAz ? AZ_ABOUT.footnote : ABOUT_ENTRIES.footnote}&rdquo;
      </p>

      {lightboxImage && (
        <ScrapbookLightbox
          src={lightboxImage.src}
          alt={lightboxImage.caption}
          caption={lightboxImage.caption}
          onClose={() => setLightboxImage(null)}
        />
      )}
    </div>
  );
};
