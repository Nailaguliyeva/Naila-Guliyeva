import React, { useState } from 'react';
import { SECRET_MESSAGE_CONFIG } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';

type EnvelopeStage = 'sealed' | 'open' | 'folding' | 'sent';

interface SecretMessagePageProps {
  onCloseJournal?: () => void;
}

export const SecretMessagePage: React.FC<SecretMessagePageProps> = ({ onCloseJournal }) => {
  const { isAz } = useLanguage();
  const [stage, setStage] = useState<EnvelopeStage>('sealed');
  const [nickname, setNickname] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [sending, setSending] = useState(false);

  const isPlaceholderEndpoint = SECRET_MESSAGE_CONFIG.formspreeEndpoint.includes(
    'YOUR_FORMSPREE_ID'
  );

  const handleOpenEnvelope = () => {
    journalAudio.playPaperRustle();
    setStage('open');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!message.trim()) {
      setErrorMsg(
        isAz
          ? 'Göndərməzdən əvvəl zəhmət olmasa məktuba bir mesaj yazın.'
          : 'Please write a message on the letter before sending.'
      );
      return;
    }

    if (isPlaceholderEndpoint) {
      setErrorMsg(
        isAz
          ? 'Çatdırılma hələ quraşdırılmayıb: məktubların gəlməsi üçün src/data/journalData.ts faylında YOUR_FORMSPREE_ID hissəsini öz real Formspree ünvanınızla əvəz edin.'
          : 'Delivery is not configured yet: replace YOUR_FORMSPREE_ID in src/data/journalData.ts with your real Formspree endpoint so letters deliver to your inbox.'
      );
      return;
    }

    setSending(true);
    try {
      const response = await fetch(SECRET_MESSAGE_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          nickname: nickname.trim() || 'Anonymous',
          message: message.trim(),
          _gotcha: honeypot,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      journalAudio.playSparkle(3);
      setStage('folding');
      window.setTimeout(() => {
        setStage('sent');
        setNickname('');
        setMessage('');
      }, 900);
    } catch {
      setErrorMsg(
        isAz
          ? 'Hazırda göndərmək mümkün olmadı. Formspree ünvanınızı və internet bağlantınızı yoxlayın.'
          : 'Could not send right now. Please check your Formspree endpoint and internet connection.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="journal-chapter-page space-y-8">
      <div className="journal-chapter-header flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-[#d9b3c3] pb-3">
        <div>
          <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
            {isAz ? 'Fəsil 06 · Son Səhifə' : 'Chapter 06 · Final Page'}
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)] sm:text-4xl">
            {isAz ? 'Mənə gizli məktub göndər' : 'Send me a secret message'}
          </h2>
        </div>
        <span className="font-hand text-xl text-[var(--rose-accent)]">
          {isAz ? 'möhürlənmiş çəhrayı zərf' : 'sealed blush pink envelope'}
        </span>
      </div>

      {/* SCENE 01 — SEALED TACTILE PINK ENVELOPE */}
      {stage === 'sealed' && (
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <button
            type="button"
            onClick={handleOpenEnvelope}
            className="group relative w-full max-w-lg overflow-hidden border-2 border-[#d8a1b6] bg-gradient-to-br from-[#fde9f0] via-[#fad8e5] to-[#f4c6d7] p-8 shadow-[0_22px_45px_-16px_rgba(78,24,45,0.35)] transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
          >
            {/* Envelope Triangular Flap Seam Lines */}
            <svg
              viewBox="0 0 400 110"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-28 w-full opacity-55"
            >
              <polygon
                points="0,0 400,0 200,98"
                fill="#f6cde0"
                stroke="#d69eb4"
                strokeWidth="2"
              />
            </svg>

            {/* Wax Seal Heart */}
            <div className="relative z-10 mx-auto mt-6 mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#f2c2d4] bg-[radial-gradient(circle_at_32%_30%,#c84b7a,#821d43)] text-2xl text-white shadow-lg transition-transform group-hover:scale-110">
              ♡
            </div>

            <h3 className="font-hand relative z-10 text-3xl text-[var(--ink-plum)] sm:text-4xl">
              {isAz
                ? '“Psst... mənə demək istədiyin bir söz var?”'
                : '“Psst... have something to tell me?”'}
            </h3>
            <p className="relative z-10 mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
              {isAz
                ? 'Bu bir fikir, xoş söz, təklif və ya sadəcə bir salam ola bilər. Səni dinləyirəm!'
                : "It can be a thought, a compliment, a suggestion, or simply a hello. I'm listening!"}
            </p>
            <div className="font-mono-num relative z-10 mt-6 text-xs font-semibold text-[var(--rose-accent)]">
              {isAz ? 'Açmaq üçün mum möhürü qır →' : 'Break the wax seal to open →'}
            </div>
          </button>
        </div>
      )}

      {/* SCENE 02 — UNFOLDED LINED LETTER & FOLDING ANIMATION */}
      {(stage === 'open' || stage === 'folding') && (
        <div
          className={`paper-lined relative mx-auto max-w-xl border border-[#dfb8c8] p-6 shadow-xl transition-all duration-700 sm:p-8 ${
            stage === 'folding'
              ? 'scale-75 -translate-y-10 rotate-2 opacity-0'
              : 'scale-100 opacity-100 animate-letter-unfold'
          }`}
        >
          <div
            aria-hidden="true"
            className="washi-tape washi-rose pointer-events-none absolute -top-2.5 left-1/2 h-4 w-24 -translate-x-1/2 -rotate-1"
          />

          <form onSubmit={handleSubmit} className="space-y-4">
            <div
              aria-hidden="true"
              className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="secret-message-website">Leave this field empty</label>
              <input
                id="secret-message-website"
                name="_gotcha"
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                autoComplete="off"
                tabIndex={-1}
              />
            </div>
            <div className="flex items-center justify-between border-b border-dashed border-[#d9b3c3] pb-2">
              <span className="font-hand text-3xl text-[var(--rose-accent)]">
                {isAz ? 'Əziz Nailə,' : 'Dear Naila,'}
              </span>
              <button
                type="button"
                onClick={() => setStage('sealed')}
                className="text-xs font-medium text-[var(--ink-soft)] underline cursor-pointer"
              >
                {isAz ? 'Zərfi geri möhürlə' : 'Seal envelope back'}
              </button>
            </div>

            <div>
              <label
                htmlFor="secret-msg-body"
                className="mb-1 block text-xs font-semibold text-[var(--ink-soft)]"
              >
                {isAz ? 'Mesajın' : 'Your message'}
              </label>
              <textarea
                id="secret-msg-body"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isAz
                    ? 'Bir fikir, xoş söz, təklif və ya sadəcə salam yaz...'
                    : 'Write a thought, a compliment, a suggestion, or simply a hello...'
                }
                className="w-full border border-[#d6b2c2] bg-white/90 p-3.5 text-sm text-[var(--ink-plum)] placeholder:text-[var(--ink-soft)]/70 focus:border-[var(--rose-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="secret-nickname"
                className="mb-1 block text-xs font-semibold text-[var(--ink-soft)]"
              >
                {isAz
                  ? 'Ləqəb (istəyə bağlı — anonim göndərmək üçün boş buraxın)'
                  : 'Nickname (optional — leave blank to send anonymously)'}
              </label>
              <input
                id="secret-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder={isAz ? 'Anonim dost' : 'Anonymous friend'}
                className="w-full border border-[#d6b2c2] bg-white/90 px-3.5 py-2.5 text-sm text-[var(--ink-plum)] placeholder:text-[var(--ink-soft)]/70 focus:border-[var(--rose-accent)] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="border border-amber-400 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-[11px] text-[var(--ink-soft)]">
                {isAz
                  ? isPlaceholderEndpoint
                    ? 'Canlı çatdırılma üçün src/data/journalData.ts faylında Formspree ID tələb olunur.'
                    : 'Statik Formspree çatdırılma ünvanınıza qoşulub.'
                  : isPlaceholderEndpoint
                    ? 'Formspree ID needed in src/data/journalData.ts before live delivery.'
                    : 'Connected to your configured Formspree static delivery endpoint.'}
              </p>
              <button
                type="submit"
                disabled={sending}
                className="bg-[var(--rose-accent)] px-6 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-[var(--cover-burgundy)] disabled:opacity-60 cursor-pointer"
              >
                {isAz
                  ? sending
                    ? 'Qatlanır və göndərilir...'
                    : 'Gizli qeydimi göndər ♡'
                  : sending
                    ? 'Folding & sending...'
                    : 'Send my little secret ♡'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SCENE 03 — CONFIRMATION */}
      {stage === 'sent' && (
        <div className="torn-paper-edge paper-vellum mx-auto max-w-lg border border-[#dfc1a5] p-8 text-center shadow-lg animate-handwrite">
          <div className="mb-3 font-hand text-3xl text-[var(--rose-accent)]" aria-hidden="true">
            {isAz ? '♡ Möhürləndi və Göndərildi' : '♡ Sealed & Sent'}
          </div>
          <p className="font-hand text-3xl leading-relaxed text-[var(--ink-plum)]">
            {isAz
              ? '“Kiçik mesajın yoldadır! Jurnalımın səhifələrində düşüncələrindən bir parça buraxdığın üçün təşəkkür edirəm.”'
              : '“Your little message is on its way! Thank you for leaving a piece of your thoughts in my journal.”'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setStage('sealed')}
              className="border border-[#d6b2c2] bg-[#fff5f8] px-5 py-2 text-xs font-semibold text-[var(--rose-accent)] hover:border-[var(--rose-accent)] cursor-pointer"
            >
              {isAz ? 'Başqa qeyd yaz' : 'Write another note'}
            </button>
            {onCloseJournal && (
              <button
                type="button"
                onClick={onCloseJournal}
                className="bg-[var(--rose-accent)] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--cover-burgundy)] cursor-pointer"
              >
                {isAz ? 'Jurnalı bağla ♡' : 'Close the journal ♡'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Subtle Final-Page Closing Invitation */}
      {onCloseJournal && stage !== 'sent' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dotted border-[#d9b3c3] pt-4">
          <p className="font-hand text-xl text-[var(--ink-soft)]">
            {isAz
              ? 'Bu səhifələrdə gəzintini tamamladın?'
              : 'Finished wandering through these pages?'}
          </p>
          <button
            type="button"
            onClick={onCloseJournal}
            className="border border-[#cf9db2] bg-[#fff8fa] px-4 py-2 text-xs font-semibold text-[var(--rose-accent)] shadow-xs transition hover:border-[var(--rose-accent)] hover:bg-white cursor-pointer"
          >
            {isAz ? 'Jurnalın qapağını bağla ♡' : 'Close the journal cover ♡'}
          </button>
        </div>
      )}
    </div>
  );
};
