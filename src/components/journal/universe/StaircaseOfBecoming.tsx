import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_TIMELINE, PROFILE, SCENE_ASSETS } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_TIMELINE } from '../../../i18n/azData';

interface StairStep {
  id: string;
  stepNum: string;
  titleEn: string;
  titleAz: string;
  tagEn: string;
  tagAz: string;
  noteEn: string;
  noteAz: string;
  image: string;
}

const STEPS: StairStep[] = [
  {
    id: 'step-exam',
    stepNum: '01',
    titleEn: 'University Entrance Exam (656.6 / 700)',
    titleAz: 'Qəbul İmtahanı (656.6 / 700)',
    tagEn: 'Past · Hard Work',
    tagAz: 'Keçmiş · Əzm',
    noteEn: PERSONAL_TIMELINE[0].handwrittenNote,
    noteAz: AZ_TIMELINE['tl-past-1'].handwrittenNote,
    image: PROFILE.portraitPrimary,
  },
  {
    id: 'step-ada',
    stepNum: '02',
    titleEn: 'Studying IT at ADA University',
    titleAz: 'ADA Universitetində İT Təhsili',
    tagEn: 'Present · Campus',
    tagAz: 'İndi · Universitet',
    noteEn: PERSONAL_TIMELINE[2].handwrittenNote,
    noteAz: AZ_TIMELINE['tl-present-1'].handwrittenNote,
    image: PROFILE.portraitSecondary,
  },
  {
    id: 'step-site',
    stepNum: '03',
    titleEn: 'First AI-Assisted Website',
    titleAz: 'AI Dəstəyi ilə İlk Veb-sayt',
    tagEn: 'Present · Creation',
    tagAz: 'İndi · Yaradıcılıq',
    noteEn: PERSONAL_TIMELINE[4].handwrittenNote,
    noteAz: AZ_TIMELINE['tl-present-3'].handwrittenNote,
    image: SCENE_ASSETS.goldenBedroom,
  },
  {
    id: 'step-future',
    stepNum: '04',
    titleEn: 'Future as a Software Developer',
    titleAz: 'Gələcəkdə Proqram Tərtibatçısı',
    tagEn: 'Future · Horizon',
    tagAz: 'Gələcək · Üfüq',
    noteEn: PERSONAL_TIMELINE[6].handwrittenNote,
    noteAz: AZ_TIMELINE['tl-future-1'].handwrittenNote,
    image: SCENE_ASSETS.abroadPostcard,
  },
];

/**
 * Experience 14 — The Staircase of Becoming.
 * Tactile 3D ascending steps turning Naila's authentic milestones into an interactive climb.
 */
export const StaircaseOfBecoming: React.FC = () => {
  const { isAz } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = STEPS[activeIndex];

  return (
    <section className="paper-lined relative border border-[#dfb8c8] p-5 shadow-md sm:p-7">
      <div
        aria-hidden="true"
        className="washi-tape washi-rose pointer-events-none absolute -top-2.5 left-10 h-4 w-24 rotate-1"
      />

      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-[#d9b3c3] pb-3">
        <div>
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
            {isAz ? 'Yüksəliş Pilləkəni' : 'The Staircase of Becoming'}
          </span>
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-plum)] sm:text-3xl">
            {isAz ? 'Addım-addım Özümə Doğru' : 'Ascending Step by Step'}
          </h3>
        </div>
        <span className="font-hand text-xl text-[var(--rose-accent)]">
          {isAz ? 'Addımlamaq üçün pillə seç ↑' : 'Click any stair to climb ↑'}
        </span>
      </div>

      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        {/* Interactive Ascending 3D-Styled Stair Steps */}
        <div className="space-y-3 lg:col-span-6">
          {[...STEPS].reverse().map((step, revIdx) => {
            const actualIdx = STEPS.length - 1 - revIdx;
            const isSelected = actualIdx === activeIndex;
            const isClimbed = actualIdx <= activeIndex;
            const indentClass =
              actualIdx === 3
                ? 'ml-9 sm:ml-14'
                : actualIdx === 2
                  ? 'ml-6 sm:ml-9'
                  : actualIdx === 1
                    ? 'ml-3 sm:ml-4'
                    : 'ml-0';

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  journalAudio.playSparkle(actualIdx + 1);
                  setActiveIndex(actualIdx);
                }}
                aria-current={isSelected ? 'step' : undefined}
                className={`${indentClass} flex w-[calc(100%-2.2rem)] sm:w-[calc(100%-3.5rem)] items-center justify-between gap-3 border-2 px-4 py-3 text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-[var(--rose-accent)] bg-gradient-to-r from-[#fff0f6] to-[#fff9eb] shadow-[0_10px_22px_rgba(142,40,78,0.18)] -translate-y-0.5'
                    : isClimbed
                      ? 'border-[#d6a3b7] bg-[#fffaf8]'
                      : 'border-[#e4c8d4] bg-[#fcf6f8]/80 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      isSelected
                        ? 'bg-[var(--rose-accent)] text-white'
                        : 'bg-[#fceaf1] text-[var(--rose-accent)]'
                    }`}
                  >
                    {step.stepNum}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono-num text-[9px] uppercase tracking-wider text-[var(--ink-soft)]">
                      {isAz ? step.tagAz : step.tagEn}
                    </div>
                    <div className="font-display text-lg font-semibold leading-tight text-[var(--ink-plum)] truncate">
                      {isAz ? step.titleAz : step.titleEn}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--rose-accent)]" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Illuminated Milestone Memory Preview Card */}
        <div
          key={currentStep.id}
          className="torn-paper-edge paper-vellum animate-chapter-soft border border-[#dfc19b] p-4 shadow-md lg:col-span-6"
        >
          <div className="aspect-[16/9] w-full overflow-hidden border border-[#e3c7d1] bg-white">
            <img
              src={currentStep.image}
              alt={isAz ? currentStep.titleAz : currentStep.titleEn}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3">
            <div className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
              {isAz ? `Pillə ${currentStep.stepNum} · ${currentStep.tagAz}` : `Step ${currentStep.stepNum} · ${currentStep.tagEn}`}
            </div>
            <h4 className="font-display mt-0.5 text-2xl font-semibold text-[var(--ink-plum)]">
              {isAz ? currentStep.titleAz : currentStep.titleEn}
            </h4>
            <p className="font-hand mt-1.5 text-xl leading-relaxed text-[#462734]">
              &ldquo;{isAz ? currentStep.noteAz : currentStep.noteEn}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
