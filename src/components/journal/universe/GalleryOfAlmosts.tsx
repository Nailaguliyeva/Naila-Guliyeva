import React, { useState } from 'react';
import { Frame, Sparkles } from 'lucide-react';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';

interface GalleryCanvas {
  id: string;
  numeral: string;
  tagEn: string;
  tagAz: string;
  titleEn: string;
  titleAz: string;
  noteEn: string;
  noteAz: string;
  placardEn: string;
  placardAz: string;
}

const GALLERY_CANVASES: GalleryCanvas[] = [
  {
    id: 'almost-independent-dev',
    numeral: '01',
    tagEn: 'Sketch in progress',
    tagAz: 'Davam edən eskiz',
    titleEn: 'Building websites completely on my own',
    titleAz: 'Veb-saytları tamamilə özüm qurmaq',
    noteEn:
      'For this journal I shared my ideas with AI buddies; the next canvas waits for my own code.',
    noteAz:
      'Bu jurnalda ideyalarımı AI dostlarımla bölüşdüm; növbəti kətan tam özümün yazacağım kodu gözləyir.',
    placardEn:
      'I hope to become a software developer, strengthen my technical skills, and build websites and projects independently.',
    placardAz:
      'Gələcəkdə proqram tərtibatçısı olmağı, texniki bacarıqlarımı gücləndirməyi və saytları, layihələri tamamilə özüm qurmağı ümid edirəm.',
  },
  {
    id: 'almost-study-abroad',
    numeral: '02',
    tagEn: 'Horizon waiting',
    tagAz: 'Gözləyən üfüq',
    titleEn: 'Studying abroad, maybe in the US',
    titleAz: 'Xaricdə, bəlkə də ABŞ-da təhsil almaq',
    noteEn: 'An unframed postcard held open for another campus and new perspectives.',
    noteAz: 'Başqa bir kampus və yeni baxış bucaqları üçün açıq saxlanan çərçivəsiz açıqca.',
    placardEn: 'Studying abroad in the US or another interesting country.',
    placardAz: 'ABŞ-da və ya maraq doğuran başqa bir ölkədə təhsil almaq.',
  },
  {
    id: 'almost-higher-gpa',
    numeral: '03',
    tagEn: 'Unfinished study',
    tagAz: 'Tamamlanmamış etüd',
    titleEn: 'Earning a higher GPA at ADA University',
    titleAz: 'ADA Universitetində daha yüksək ortalama',
    noteEn: 'Turning curiosity beyond usual classes into steady semester-by-semester progress.',
    noteAz: 'Adi dərslərdən kənardakı marağı semestr-semestr davamlı irəliləyişə çevirmək.',
    placardEn: 'Getting a higher GPA at ADA University through patience and daily curiosity.',
    placardAz: 'Səbir və gündəlik maraqla ADA Universitetində daha yüksək ortalama (GPA) əldə etmək.',
  },
  {
    id: 'almost-still-becoming',
    numeral: '04',
    tagEn: 'Open canvas',
    tagAz: 'Açıq kətan',
    titleEn: 'Becoming the best, most confident version of myself',
    titleAz: 'Özümün ən yaxşı və ən inamlı versiyam olmaq',
    noteEn: 'A quiet frame for patience, independence, and everything still unfolding.',
    noteAz: 'Səbir, müstəqillik və hələ formalaşmaqda olan hər şey üçün sakit bir çərçivə.',
    placardEn: 'Still learning, still dreaming, and still at the beginning.',
    placardAz: 'Hələ də öyrənirəm, hələ də xəyal qururam və hələ yolun başındayam.',
  },
];

/**
 * Experience 15 — The Gallery of Almosts.
 * Finished visual storytelling wing of glowing empty frames holding space
 * for Naila's real ambitions and unfinished milestones.
 */
export const GalleryOfAlmosts: React.FC = () => {
  const { isAz } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(GALLERY_CANVASES[0].id);

  const activeCanvas =
    GALLERY_CANVASES.find((item) => item.id === selectedId) || GALLERY_CANVASES[0];

  return (
    <section className="paper-grid relative border border-[#d9b8c8] p-5 shadow-sm sm:p-7">
      <div
        aria-hidden="true"
        className="washi-tape washi-rose pointer-events-none absolute -top-2.5 right-10 h-4 w-20 rotate-2"
      />

      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-dashed border-[#cfa7b8] pb-3">
        <div>
          <span className="font-mono-num inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
            <Frame className="h-3.5 w-3.5" aria-hidden="true" />
            {isAz ? 'Hələ Tamamlanmamış Arzular' : 'Unfinished Dreams Wing'}
          </span>
          <h3 className="font-display text-2xl font-semibold text-[var(--ink-plum)] sm:text-3xl">
            {isAz ? '«Az Qalmış» Arzular Qalereyası' : 'The Gallery of Almosts'}
          </h3>
        </div>

        <span className="font-hand text-xl text-[var(--rose-accent)]">
          {isAz ? 'İşıqlanan çərçivəyə toxun ✧' : 'Select any frame to illuminate ✧'}
        </span>
      </div>

      <p className="mb-5 max-w-3xl text-xs leading-relaxed text-[var(--ink-soft)]">
        {isAz
          ? 'Bəzi arzular hələ tamamlanmış rəsmlər deyil — amma bu işıqlanan boş çərçivələr gələcəkdə yazılacaq addımların yerini qoruyur.'
          : 'Not every dream is a finished painting yet—these glowing empty frames hold gentle space for the milestones still ahead of me.'}
      </p>

      {/* Four Illuminated Gilded Empty Frames */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GALLERY_CANVASES.map((item) => {
          const active = item.id === activeCanvas.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                journalAudio.playSparkle(2);
                setSelectedId(item.id);
              }}
              aria-pressed={active}
              className={`group relative flex min-h-[178px] flex-col justify-between border-2 p-4 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[var(--gold-brass)] bg-gradient-to-br from-[#fffdf8] via-[#fff7fb] to-[#fff0f6] shadow-[0_10px_28px_rgba(183,128,66,0.22)] -translate-y-0.5'
                  : 'border-[#d8b4c4] bg-[#fffaf6]/90 hover:border-[var(--rose-accent)]'
              }`}
            >
              <div className="flex items-center justify-between font-mono-num text-[10px] uppercase tracking-wider text-[var(--rose-accent)]">
                <span>
                  {item.numeral} · {isAz ? item.tagAz : item.tagEn}
                </span>
                <Sparkles
                  className={`h-3.5 w-3.5 transition-opacity ${
                    active ? 'text-[#c8924d] opacity-100' : 'text-[#c8924d] opacity-55 group-hover:opacity-90'
                  }`}
                  aria-hidden="true"
                />
              </div>

              {/* Recessed Empty Canvas Matte */}
              <div
                className={`my-2.5 flex min-h-[76px] items-center justify-center border border-dashed p-3 text-center transition-colors ${
                  active
                    ? 'border-[#d9ae72] bg-white/95 shadow-inner'
                    : 'border-[#e2c6d2] bg-white/65'
                }`}
              >
                <span className="font-hand text-xl leading-snug text-[var(--ink-plum)]">
                  {isAz ? item.titleAz : item.titleEn}
                </span>
              </div>

              <p className="line-clamp-2 text-[11px] leading-relaxed text-[var(--ink-soft)]">
                {isAz ? item.noteAz : item.noteEn}
              </p>
            </button>
          );
        })}
      </div>

      {/* Gallery Wall Placard for Illuminated Frame */}
      <div
        key={activeCanvas.id}
        className="paper-vellum animate-chapter-soft mt-5 flex flex-wrap items-center justify-between gap-4 border border-[#dfc19b] px-5 py-3.5 shadow-xs"
      >
        <div>
          <div className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
            {isAz ? `Çərçivə ${activeCanvas.numeral}` : `Canvas ${activeCanvas.numeral}`} ·{' '}
            {isAz ? activeCanvas.tagAz : activeCanvas.tagEn}
          </div>
          <p className="font-hand mt-0.5 text-2xl leading-snug text-[#462734]">
            &ldquo;{isAz ? activeCanvas.placardAz : activeCanvas.placardEn}&rdquo;
          </p>
        </div>
        <span className="font-mono-num text-[11px] text-[#9b6a2c]">✧ {activeCanvas.numeral} / 04</span>
      </div>
    </section>
  );
};
