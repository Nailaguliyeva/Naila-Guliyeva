import React, { useState } from 'react';
import { Pencil, Check, RotateCcw } from 'lucide-react';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { useUniverse } from './UniverseContext';

/**
 * Experience 13 — A Letter From My Future Self.
 * Wax-sealed letter titled "To the person I'm becoming."
 * Grounded only in Naila's authentic voice + built-in live editing so she owns every word.
 */
export const FutureSelfLetter: React.FC = () => {
  const { isAz, lang } = useLanguage();
  const { futureLetter, saveFutureLetter, resetFutureLetter } = useUniverse();
  const [sealed, setSealed] = useState(true);
  const [editing, setEditing] = useState(false);

  const activeDraft = futureLetter[lang];
  const [salutationDraft, setSalutationDraft] = useState(activeDraft.salutation);
  const [bodyDraft, setBodyDraft] = useState(activeDraft.body);
  const [signatureDraft, setSignatureDraft] = useState(activeDraft.signature);

  const startEditing = () => {
    setSalutationDraft(futureLetter[lang].salutation);
    setBodyDraft(futureLetter[lang].body);
    setSignatureDraft(futureLetter[lang].signature);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    journalAudio.playSparkle(2);
    saveFutureLetter({
      ...futureLetter,
      [lang]: {
        salutation: salutationDraft.trim() || activeDraft.salutation,
        body: bodyDraft.trim() || activeDraft.body,
        signature: signatureDraft.trim() || activeDraft.signature,
      },
    });
    setEditing(false);
  };

  return (
    <section className="relative mx-auto max-w-3xl">
      {sealed ? (
        <button
          type="button"
          onClick={() => {
            journalAudio.playPaperRustle();
            setSealed(false);
          }}
          className="group relative flex w-full flex-col items-center justify-center overflow-hidden border-2 border-[#d8a1b6] bg-gradient-to-br from-[#fdf0f5] via-[#fae0ea] to-[#f4cedc] p-7 text-center shadow-lg transition hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#f3c6d6] bg-[radial-gradient(circle_at_35%_30%,#c84b7a,#821d43)] text-xl text-white shadow transition group-hover:scale-110">
            ✦
          </div>
          <span className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
            {isAz ? 'Gələcək Özümə Məktub' : 'A Letter From My Future Self'}
          </span>
          <h3 className="font-display mt-1 text-2xl font-semibold italic text-[var(--ink-plum)] sm:text-3xl">
            &ldquo;{isAz ? 'Çevrilməkdə olduğum o insana.' : "To the person I'm becoming."}&rdquo;
          </h3>
          <span className="font-hand mt-2 text-lg text-[var(--rose-accent)]">
            {isAz ? 'Oxumaq üçün möhürü aç →' : 'Break the wax seal to read inside →'}
          </span>
        </button>
      ) : (
        <div className="paper-vellum torn-paper-edge animate-letter-unfold relative border border-[#d6b29a] p-6 shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#cfa79e] pb-3">
            <span className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
              {isAz ? 'Gələcək Özümdən · Məktub' : 'Letter · To the person I’m becoming'}
            </span>
            <div className="flex items-center gap-2">
              {!editing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-1 border border-[#d6b2c2] bg-white px-2.5 py-1 text-[11px] font-medium text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
                >
                  <Pencil className="h-3 w-3 text-[var(--rose-accent)]" aria-hidden="true" />
                  <span>{isAz ? 'Mətnə düzəliş et' : 'Edit my words'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  journalAudio.playPaperRustle();
                  setEditing(false);
                  setSealed(true);
                }}
                className="text-xs font-medium text-[var(--ink-soft)] underline cursor-pointer"
              >
                {isAz ? 'Möhürlə' : 'Seal envelope'}
              </button>
            </div>
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="mt-4 space-y-3">
              <div>
                <label className="font-mono-num block text-[10px] uppercase text-[var(--ink-soft)]">
                  {isAz ? 'Xitab' : 'Salutation'}
                </label>
                <input
                  type="text"
                  value={salutationDraft}
                  onChange={(e) => setSalutationDraft(e.target.value)}
                  className="mt-1 w-full border border-[#d6b2c2] bg-white px-3 py-1.5 text-sm text-[var(--ink-plum)]"
                />
              </div>
              <div>
                <label className="font-mono-num block text-[10px] uppercase text-[var(--ink-soft)]">
                  {isAz ? 'Məktubun mətni' : 'Letter message'}
                </label>
                <textarea
                  rows={4}
                  value={bodyDraft}
                  onChange={(e) => setBodyDraft(e.target.value)}
                  className="mt-1 w-full border border-[#d6b2c2] bg-white p-3 text-sm text-[var(--ink-plum)]"
                />
              </div>
              <div>
                <label className="font-mono-num block text-[10px] uppercase text-[var(--ink-soft)]">
                  {isAz ? 'İmza' : 'Sign-off'}
                </label>
                <input
                  type="text"
                  value={signatureDraft}
                  onChange={(e) => setSignatureDraft(e.target.value)}
                  className="mt-1 w-full border border-[#d6b2c2] bg-white px-3 py-1.5 text-sm text-[var(--ink-plum)]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    resetFutureLetter();
                    setEditing(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[var(--ink-soft)] underline cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{isAz ? 'İlkin mətnə qaytar' : 'Reset starter text'}</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="border border-[#d6b2c2] bg-white px-3 py-1.5 text-xs text-[var(--ink-plum)] cursor-pointer"
                  >
                    {isAz ? 'Ləğv et' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 bg-[var(--rose-accent)] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isAz ? 'Yadda saxla' : 'Save letter'}</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="mt-4 space-y-3">
              <p className="font-hand text-3xl text-[var(--rose-accent)]">
                {activeDraft.salutation}
              </p>
              <p className="text-sm leading-relaxed text-[var(--ink-plum)]">
                {activeDraft.body}
              </p>
              <p className="font-hand whitespace-pre-line pt-2 text-2xl text-[var(--ink-soft)]">
                {activeDraft.signature}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
