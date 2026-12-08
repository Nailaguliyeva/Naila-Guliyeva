import React, { useState } from 'react';
import { ExternalLink, ZoomIn } from 'lucide-react';
import {
  AUTHOR_HIDDEN_NOTES,
  UNIVERSITY_PROJECTS,
  type UniversityProject,
} from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_AUTHOR_NOTES, AZ_PROJECTS } from '../../../i18n/azData';
import { AuthorNoteSticker } from '../AuthorNoteSticker';
import { ScrapbookLightbox } from '../ScrapbookLightbox';
import { RevealOnScroll } from '../RevealOnScroll';
import { SignatureButterfly } from '../SignatureButterfly';

export const ProjectsPage: React.FC = () => {
  const { isAz } = useLanguage();
  const [openProjectId, setOpenProjectId] = useState<string>(UNIVERSITY_PROJECTS[0].id);
  const [journeyNotes, setJourneyNotes] = useState<string[]>([]);
  const [newMilestone, setNewMilestone] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeProject: UniversityProject =
    UNIVERSITY_PROJECTS.find((p) => p.id === openProjectId) || UNIVERSITY_PROJECTS[0];
  const activeAz = AZ_PROJECTS[activeProject.id];

  const handleAddJourneyNote = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newMilestone.trim();
    if (!clean) return;
    journalAudio.playSparkle(2);
    setJourneyNotes((prev) => [...prev, clean]);
    setNewMilestone('');
  };

  return (
    <div className="journal-chapter-page space-y-8">
      <div className="journal-chapter-header flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#d9b3c3] pb-3">
        <div className="max-w-2xl">
          <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz ? 'Fəsil 03 · Komanda Qovluq Arxivi' : 'Chapter 03 · Team Case-File Archive'}
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)] sm:text-4xl">
            {isAz ? 'Universitet Layihələrim' : 'My University Projects'}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-soft)]">
            {isAz
              ? 'ADA Universitetində «İnformasiya Sistemlərinin Əsasları» dərsində komanda yoldaşlarımla üzərində işlədiyim bəzi layihələr bunlardır. Hər biri mənə rəqəmsal məntiqdən və robototexnikadan tutmuş başqalarına süni intellekti öyrətməyə qədər fərqli bir təcrübə qazandırdı. Buyurun, baxın!'
              : "Here are some of the projects I've worked on with my teammates during Principles of Information Systems at ADA University. Each one introduced me to something different, from digital logic and robotics to teaching others about AI. Take a look!"}
          </p>
        </div>
        <AuthorNoteSticker
          note={isAz ? AZ_AUTHOR_NOTES.projects : AUTHOR_HIDDEN_NOTES.projects}
        />
      </div>

      {/* Physical Staggered Case-File Folder Tabs */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {UNIVERSITY_PROJECTS.map((proj) => {
          const isOpen = proj.id === activeProject.id;
          const azProj = AZ_PROJECTS[proj.id];
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => {
                journalAudio.playPageTurn();
                setOpenProjectId(proj.id);
              }}
              aria-expanded={isOpen}
              className={`relative border text-left transition-all cursor-pointer ${
                isOpen
                  ? 'border-[#b98b5c] bg-[#f8ebd6] shadow-md -translate-y-1'
                  : 'border-[#dfbecc] bg-[#fff8f5] hover:border-[var(--rose-accent)]'
              }`}
            >
              {/* Manila Folder Ear Tab */}
              <div className="flex items-center justify-between border-b border-[#e3c7a7] bg-[#efe0c4]/60 px-4 py-1.5">
                <span className="font-mono-num text-[11px] font-semibold text-[var(--rose-accent)]">
                  {isAz && azProj ? azProj.code : proj.code}
                </span>
                <span className="font-hand text-base text-[var(--ink-soft)]">
                  {isAz ? (isOpen ? 'Qovluq açıqdır' : 'Faylı aç') : isOpen ? 'Dossier Open' : 'Open file'}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-display text-2xl font-semibold text-[var(--ink-plum)]">
                  {proj.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--rose-accent)]">
                  {isAz && azProj ? azProj.collaborativeLabel : proj.collaborativeLabel}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-soft)]">
                  {isAz && azProj ? azProj.shortDescription : proj.shortDescription}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Opened Scrapbook Archive Dossier */}
      <div
        key={activeProject.id}
        className="paper-vellum relative border border-[#d6b48c] p-5 shadow-md animate-chapter-soft sm:p-7"
      >
        {/* Corner Washi Tape */}
        <div
          aria-hidden="true"
          className="washi-tape washi-rose pointer-events-none absolute -top-2.5 left-12 h-4 w-24 -rotate-2"
        />

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Embedded Team Video + Direct YouTube Link */}
          <div className="space-y-3 lg:col-span-7">
            <div className="aspect-video w-full overflow-hidden border-4 border-[#fffdf9] bg-[#1e1218] shadow-md">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeProject.youtubeId}?rel=0`}
                title={`${activeProject.title} ${isAz ? 'komanda videosu' : 'collaborative team video'}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-soft)]">
              <span className="font-mono-num font-semibold text-[var(--rose-accent)]">
                {isAz && activeAz ? activeAz.collaborativeLabel : activeProject.collaborativeLabel}
              </span>
              <a
                href={activeProject.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--rose-accent)] underline underline-offset-4 hover:text-[var(--cover-burgundy)]"
              >
                <span>{isAz ? 'YouTube-da izlə' : 'Watch on YouTube'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Taped Thumbnail + Editable Team Reflection Slips */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  journalAudio.playSparkle(1);
                  setLightboxOpen(true);
                }}
                aria-label={isAz ? `${activeProject.title} şəklinə bax` : `Inspect ${activeProject.title} photograph`}
                className="group relative block w-full rotate-1 border border-[#e3c7d1] bg-[#fffdf8] p-2 shadow-sm cursor-pointer"
              >
                <img
                  src={activeProject.thumbnail}
                  alt={activeProject.thumbnailAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                    activeProject.thumbnailAspect === 'classic'
                      ? 'aspect-[4/3]'
                      : activeProject.thumbnailAspect === 'portrait'
                        ? 'aspect-[4/5] max-h-[340px]'
                        : 'aspect-[16/9]'
                  } ${activeProject.thumbnailObjectPos ?? 'object-center'}`}
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 bg-[#28141e]/75 px-2 py-0.5 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3 w-3" aria-hidden="true" />
                  {isAz ? 'Böyüt' : 'Zoom'}
                </span>
              </button>

              <div>
                <div className="text-xs font-medium text-[var(--rose-accent)]">
                  {isAz && activeAz ? activeAz.code : activeProject.code} ·{' '}
                  {isAz && activeAz ? activeAz.collaborativeLabel : activeProject.collaborativeLabel}
                </div>
                <h3 className="font-display text-3xl font-semibold text-[var(--ink-plum)]">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {isAz && activeAz ? activeAz.shortDescription : activeProject.shortDescription}
                </p>
              </div>
            </div>

            {/* Personal Contribution Sticky Paper */}
            <div className="paper-grid torn-bottom-edge space-y-2.5 border border-dashed border-[#cfa7b8] p-4 text-xs">
              <div>
                <strong className="text-[var(--ink-plum)]">
                  {isAz ? 'Şəxsi töhfəm:' : 'My Personal Contribution:'}
                </strong>
                <p className="mt-0.5 text-[var(--ink-soft)]">
                  {isAz && activeAz
                    ? activeAz.myContributionPlaceholder
                    : activeProject.myContributionPlaceholder}
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* My Learning Journey Section with caReeR Cutout Sticker */}
      <RevealOnScroll>
        <div className="paper-lined relative border border-[#e0c0cd] p-5 shadow-sm sm:p-6">
          <div
            aria-hidden="true"
            className="washi-tape washi-gold pointer-events-none absolute -top-2.5 right-8 h-4 w-20 rotate-2"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold text-[var(--ink-plum)]">
              {isAz ? 'Öyrənmə Yolculuğum' : 'My Learning Journey'}
            </h3>
            <div className="flex items-center gap-3">
              <div className="h-16 w-48 overflow-hidden -rotate-2 sm:h-20 sm:w-56">
                <img
                  src="./assets/aistudio/1141803311818796311_f198fa84.jpg"
                  alt="caReeR magazine collage sticker"
                  loading="lazy"
                  className="pointer-events-none h-full w-full scale-110 object-cover object-center mix-blend-multiply"
                />
              </div>
              <SignatureButterfly
                size="sm"
                hiddenThought={
                  isAz
                    ? 'İlk Logic Gates sxemimizin işlədiyini görmək kiçik bir sehr kimi idi ✦'
                    : 'Seeing our first Logic Gates circuit work felt like tiny magic ✦'
                }
              />
            </div>
          </div>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            {isAz
              ? 'Hələ öyrənirəm və qurmaq istədiyim çox şey var. Bu səhifə gələcək proqramlaşdırma təcrübələrimi, şəxsi layihələrimi və ADA-da olduğum müddətdə yaradacağım digər işləri əlavə edəcəyim yerdir.'
              : "I'm still learning, and there are many things I want to build. This page is where I'll add my future programming experiments, personal projects, and other things I create during my time at ADA."}
          </p>

          {journeyNotes.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {journeyNotes.map((item, idx) => (
                <li
                  key={idx}
                  className="font-hand rotate-[-1deg] border border-[#dfc2ce] bg-[#fffdf8] px-3.5 py-1.5 text-xl text-[var(--ink-plum)] shadow-xs"
                >
                  ✦ {item}
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={handleAddJourneyNote} className="mt-4 flex flex-wrap gap-2">
            <input
              type="text"
              value={newMilestone}
              onChange={(e) => setNewMilestone(e.target.value)}
              placeholder={
                isAz
                  ? 'Bu səhifəyə gələcək layihə ideyası yapışdır...'
                  : 'Pin a future project idea to this page...'
              }
              aria-label={isAz ? 'Gələcək öyrənmə qeydi əlavə et' : 'Add future learning milestone'}
              className="min-w-[220px] flex-1 border border-[#d6b2c2] bg-white px-3.5 py-2 text-sm text-[var(--ink-plum)] placeholder:text-[var(--ink-soft)]/70 focus:border-[var(--rose-accent)] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[var(--rose-accent)] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--cover-burgundy)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
            >
              {isAz ? 'Qeydi yapışdır' : 'Pin Note'}
            </button>
          </form>
        </div>
      </RevealOnScroll>

      {lightboxOpen && (
        <ScrapbookLightbox
          src={activeProject.thumbnail}
          alt={activeProject.thumbnailAlt}
          caption={`${activeProject.title} — ${isAz && activeAz ? activeAz.collaborativeLabel : activeProject.collaborativeLabel}`}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
};
