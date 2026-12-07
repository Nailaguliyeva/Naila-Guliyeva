import React, { useState } from 'react';
import { SECRET_MESSAGE_CONFIG } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';

type EnvelopeStage = 'sealed' | 'open' | 'folding' | 'sent';

interface SecretMessagePageProps {
  onCloseJournal?: () => void;
}

export const SecretMessagePage: React.FC<SecretMessagePageProps> = ({ onCloseJournal }) => {
  const [stage, setStage] = useState<EnvelopeStage>('sealed');
  const [nickname, setNickname] = useState('');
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
      setErrorMsg('Please write a message on the letter before sending.');
      return;
    }

    if (isPlaceholderEndpoint) {
      setErrorMsg(
        'Delivery is not configured yet: replace YOUR_FORMSPREE_ID in src/data/journalData.ts with your real Formspree endpoint so letters deliver to your inbox.'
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
        'Could not send right now. Please check your Formspree endpoint and internet connection.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-[#d9b3c3] pb-3">
        <div>
          <span className="font-mono-num text-xs uppercase tracking-wider text-[var(--rose-accent)]">
            Chapter 06 · Final Page
          </span>
          <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)] sm:text-4xl">
            Send me a secret message
          </h2>
        </div>
        <span className="font-hand text-xl text-[var(--rose-accent)]">
          sealed blush pink envelope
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
              &ldquo;Psst... have something to tell me?&rdquo;
            </h3>
            <p className="relative z-10 mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
              It can be a thought, a compliment, a suggestion, or simply a hello. I&apos;m
              listening!
            </p>
            <div className="font-mono-num relative z-10 mt-6 text-xs font-semibold text-[var(--rose-accent)]">
              Break the wax seal to open →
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
            <div className="flex items-center justify-between border-b border-dashed border-[#d9b3c3] pb-2">
              <span className="font-hand text-3xl text-[var(--rose-accent)]">Dear Naila,</span>
              <button
                type="button"
                onClick={() => setStage('sealed')}
                className="text-xs font-medium text-[var(--ink-soft)] underline cursor-pointer"
              >
                Seal envelope back
              </button>
            </div>

            <div>
              <label
                htmlFor="secret-msg-body"
                className="mb-1 block text-xs font-semibold text-[var(--ink-soft)]"
              >
                Your message
              </label>
              <textarea
                id="secret-msg-body"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a thought, a compliment, a suggestion, or simply a hello..."
                className="w-full border border-[#d6b2c2] bg-white/90 p-3.5 text-sm text-[var(--ink-plum)] placeholder:text-[var(--ink-soft)]/70 focus:border-[var(--rose-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="secret-nickname"
                className="mb-1 block text-xs font-semibold text-[var(--ink-soft)]"
              >
                Nickname (optional — leave blank to send anonymously)
              </label>
              <input
                id="secret-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Anonymous friend"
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
                {isPlaceholderEndpoint
                  ? 'Formspree ID needed in src/data/journalData.ts before live delivery.'
                  : 'Connected to your configured Formspree static delivery endpoint.'}
              </p>
              <button
                type="submit"
                disabled={sending}
                className="bg-[var(--rose-accent)] px-6 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-[var(--cover-burgundy)] disabled:opacity-60 cursor-pointer"
              >
                {sending ? 'Folding & sending...' : 'Send my little secret ♡'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SCENE 03 — CONFIRMATION */}
      {stage === 'sent' && (
        <div className="torn-paper-edge paper-vellum mx-auto max-w-lg border border-[#dfc1a5] p-8 text-center shadow-lg animate-handwrite">
          <div className="mb-3 font-hand text-3xl text-[var(--rose-accent)]" aria-hidden="true">
            ♡ Sealed &amp; Sent
          </div>
          <p className="font-hand text-3xl leading-relaxed text-[var(--ink-plum)]">
            &ldquo;Your little message is on its way! Thank you for leaving a piece of your thoughts
            in my journal.&rdquo;
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setStage('sealed')}
              className="border border-[#d6b2c2] bg-[#fff5f8] px-5 py-2 text-xs font-semibold text-[var(--rose-accent)] hover:border-[var(--rose-accent)] cursor-pointer"
            >
              Write another note
            </button>
            {onCloseJournal && (
              <button
                type="button"
                onClick={onCloseJournal}
                className="bg-[var(--rose-accent)] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--cover-burgundy)] cursor-pointer"
              >
                Close the journal ♡
              </button>
            )}
          </div>
        </div>
      )}

      {/* Subtle Final-Page Closing Invitation */}
      {onCloseJournal && stage !== 'sent' && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dotted border-[#d9b3c3] pt-4">
          <p className="font-hand text-xl text-[var(--ink-soft)]">
            Finished wandering through these pages?
          </p>
          <button
            type="button"
            onClick={onCloseJournal}
            className="border border-[#cf9db2] bg-[#fff8fa] px-4 py-2 text-xs font-semibold text-[var(--rose-accent)] shadow-xs transition hover:border-[var(--rose-accent)] hover:bg-white cursor-pointer"
          >
            Close the journal cover ♡
          </button>
        </div>
      )}
    </div>
  );
};
