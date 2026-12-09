import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  BOOK_COLLECTION,
  PERSONAL_TIMELINE,
  UNIVERSITY_PROJECTS,
} from '../../../data/journalData';
import { NAILA_PERSONAL_THOUGHTS } from '../../../data/bottleQuotes.js';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_BOOKS, AZ_PROJECTS, AZ_TIMELINE } from '../../../i18n/azData';
import { useUniverse } from './UniverseContext';

interface StarNode {
  id: string;
  x: number;
  y: number;
  titleEn: string;
  titleAz: string;
  categoryEn: string;
  categoryAz: string;
  detailEn: string;
  detailAz: string;
  links: string[];
}

const NODES: StarNode[] = [
  {
    id: 'ada',
    x: 50,
    y: 28,
    titleEn: 'ADA University',
    titleAz: 'ADA Universiteti',
    categoryEn: 'Foundation Star',
    categoryAz: 'Təməl Ulduz',
    detailEn: PERSONAL_TIMELINE[0].handwrittenNote,
    detailAz: AZ_TIMELINE['tl-past-1'].handwrittenNote,
    links: ['exam', 'projects', 'website'],
  },
  {
    id: 'exam',
    x: 18,
    y: 42,
    titleEn: '656.6 / 700 Exam',
    titleAz: '656.6 / 700 İmtahan',
    categoryEn: 'Past Milestone',
    categoryAz: 'Keçmiş Mərhələ',
    detailEn: PERSONAL_TIMELINE[0].title,
    detailAz: AZ_TIMELINE['tl-past-1'].title,
    links: ['ada', 'books'],
  },
  {
    id: 'projects',
    x: 80,
    y: 36,
    titleEn: 'Team Projects',
    titleAz: 'Komanda Layihələri',
    categoryEn: 'Coursework',
    categoryAz: 'Dərs Layihələri',
    detailEn: `${UNIVERSITY_PROJECTS[0].title}, ${UNIVERSITY_PROJECTS[1].title} & ${UNIVERSITY_PROJECTS[2].title}`,
    detailAz: `${UNIVERSITY_PROJECTS[0].title}, ${UNIVERSITY_PROJECTS[1].title} & ${UNIVERSITY_PROJECTS[2].title} (${AZ_PROJECTS[UNIVERSITY_PROJECTS[2].id]?.code || 'Dosye 03'})`,
    links: ['ada', 'website'],
  },
  {
    id: 'books',
    x: 22,
    y: 74,
    titleEn: 'Bookshelf & Reading',
    titleAz: 'Kitab Rəfi və Mütaliə',
    categoryEn: 'Quiet Refuge',
    categoryAz: 'Sakit Sığınacaq',
    detailEn: `${BOOK_COLLECTION.length} real books on the shelf — starting with "${BOOK_COLLECTION[0].title}".`,
    detailAz: `Rəfdə ${BOOK_COLLECTION.length} kitab — "${AZ_BOOKS[BOOK_COLLECTION[0].id]?.displayTitle || BOOK_COLLECTION[0].title}" başda olmaqla.`,
    links: ['exam', 'ocean'],
  },
  {
    id: 'website',
    x: 68,
    y: 70,
    titleEn: 'This Digital World',
    titleAz: 'Bu Rəqəmsal Dünya',
    categoryEn: 'Curiosity & Code',
    categoryAz: 'Maraq və Kod',
    detailEn: PERSONAL_TIMELINE[4].handwrittenNote,
    detailAz: AZ_TIMELINE['tl-present-3'].handwrittenNote,
    links: ['ada', 'projects', 'ocean'],
  },
  {
    id: 'ocean',
    x: 46,
    y: 82,
    titleEn: 'Ocean Thoughts',
    titleAz: 'Okean Düşüncələri',
    categoryEn: 'Inner Voice',
    categoryAz: 'Daxili Səs',
    detailEn: NAILA_PERSONAL_THOUGHTS[4].text,
    detailAz: NAILA_PERSONAL_THOUGHTS[4].text,
    links: ['books', 'website'],
  },
];

/**
 * Experience 06 — The Memory Constellation.
 * Interactive star-node sky connecting verified milestones, ADA projects, books, and ocean thoughts.
 */
export const MemoryConstellation: React.FC = () => {
  const { isAz } = useLanguage();
  const { pulseFormation } = useUniverse();
  const [activeId, setActiveId] = useState<string>('ada');

  const activeNode = NODES.find((n) => n.id === activeId) || NODES[0];

  const handleSelect = (id: string) => {
    journalAudio.playSparkle(3);
    setActiveId(id);
    pulseFormation('constellation', 2600);
  };

  return (
    <section className="relative overflow-hidden rounded-xl border border-[#4a2b52] bg-[radial-gradient(ellipse_at_45%_20%,#301b42_0%,#1b1029_72%,#130b1f_100%)] p-5 text-[#fff6fb] shadow-lg sm:p-7">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-[#6c487c] pb-3">
        <div>
          <span className="font-mono-num inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#f3cf98]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {isAz ? 'Xatirə Ulduz Xəritəsi' : 'Interactive Memory Constellation'}
          </span>
          <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {isAz ? 'Yolculuğumu Birləşdirən Ulduzlar' : 'Stars Linking My Journey'}
          </h3>
        </div>
        <span className="font-hand text-xl text-[#f7bcd3]">
          {isAz ? 'İstənilən ulduza toxun ✦' : 'Click any star node ✦'}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Interactive Constellation Map */}
        <div className="relative h-[260px] w-full overflow-hidden rounded-lg border border-[#5a3b6a] bg-[#140b21]/75 lg:col-span-7">
          <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
            {/* Ambient background tiny pinprick stars */}
            {[
              [8, 15], [32, 12], [62, 14], [91, 20], [10, 66], [38, 48], [88, 62], [58, 52],
            ].map(([sx, sy], idx) => (
              <circle key={idx} cx={sx} cy={sy} r="0.55" fill="#fff5df" opacity="0.55" />
            ))}

            {/* Glowing thread links between connected nodes */}
            {NODES.map((node) =>
              node.links.map((targetId) => {
                if (node.id > targetId) return null;
                const tgt = NODES.find((n) => n.id === targetId);
                if (!tgt) return null;
                const highlighted = activeId === node.id || activeId === tgt.id;
                return (
                  <line
                    key={`${node.id}-${targetId}`}
                    x1={node.x}
                    y1={node.y}
                    x2={tgt.x}
                    y2={tgt.y}
                    stroke={highlighted ? '#f6cf8a' : '#855a96'}
                    strokeWidth={highlighted ? '0.65' : '0.32'}
                    strokeDasharray={highlighted ? undefined : '1.4 1.4'}
                    opacity={highlighted ? 0.95 : 0.45}
                  />
                );
              })
            )}
          </svg>

          {/* Clickable Interactive Star Buttons */}
          {NODES.map((node) => {
            const isActive = node.id === activeId;
            const isLinked = activeNode.links.includes(node.id);
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelect(node.id)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                aria-pressed={isActive}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#f6cf8a]"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border transition-transform ${
                    isActive
                      ? 'scale-125 border-[#fde3a7] bg-[#d96394] text-white shadow-[0_0_16px_rgba(246,207,138,0.85)]'
                      : isLinked
                        ? 'border-[#f3cf98] bg-[#4a2b5e] text-[#fde3a7]'
                        : 'border-[#7c568e] bg-[#26163a] text-[#e7c4d6] hover:scale-110'
                  }`}
                >
                  ✦
                </span>
                <span className="mt-1 block whitespace-nowrap rounded bg-[#140a1e]/85 px-1.5 py-0.5 font-mono-num text-[10px] text-[#ffeaf2] shadow">
                  {isAz ? node.titleAz : node.titleEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Constellation Star Story Slip */}
        <div className="space-y-3 rounded-lg border border-[#674375] bg-[#231434]/90 p-5 lg:col-span-5">
          <div className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[#f3cf98]">
            ✦ {isAz ? activeNode.categoryAz : activeNode.categoryEn}
          </div>
          <h4 className="font-display text-2xl font-semibold text-white">
            {isAz ? activeNode.titleAz : activeNode.titleEn}
          </h4>
          <p className="font-hand text-xl leading-relaxed text-[#f9dce9]">
            &ldquo;{isAz ? activeNode.detailAz : activeNode.detailEn}&rdquo;
          </p>
          <div className="border-t border-dashed border-[#5c3d6a] pt-2.5 text-[11px] text-[#d6bfd9]">
            {isAz
              ? 'Bu ulduzla əlaqəli digər nöqtələr xəritədə qızılı xətlə işıqlandırılır.'
              : 'Connected milestones shimmer along golden starlight threads across the map.'}
          </div>
        </div>
      </div>
    </section>
  );
};
