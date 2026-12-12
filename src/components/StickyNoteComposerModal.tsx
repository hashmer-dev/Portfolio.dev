import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  db,
  ensureAnonymousUser,
  firebaseProjectId,
  GUESTBOOK_LIMITS,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { FountainPenIcon } from './Icons';

interface StickyNoteComposerModalProps {
  isOpen: boolean;
  user: User | null;
  authErrorCode: string | null;
  onAuthSuccess: (user: User) => void;
  onAuthError: (code: string) => void;
  onClose: () => void;
  onNoteCreated: () => void;
  onFatalError: (err: Error) => void;
}

export const StickyNoteComposerModal: React.FC<StickyNoteComposerModalProps> = ({
  isOpen,
  user,
  authErrorCode,
  onAuthSuccess,
  onAuthError,
  onClose,
  onNoteCreated,
  onFatalError,
}) => {
  const [authorName, setAuthorName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedName = authorName.trim();
  const trimmedMessage = message.trim();
  const charCount = message.length;
  const isNearCap = charCount >= 175;
  const isAnonDisabled =
    authErrorCode === 'auth/operation-not-allowed' ||
    authErrorCode === 'auth/admin-restricted-operation';

  const handleRetryAnonAuth = async () => {
    try {
      const signedInUser = await ensureAnonymousUser();
      onAuthSuccess(signedInUser);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : 'auth/unknown';
      onAuthError(code);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (trimmedName.length < GUESTBOOK_LIMITS.AUTHOR_NAME_MIN) {
      setFormError('Please write your name on the sticky note.');
      return;
    }
    if (trimmedMessage.length < GUESTBOOK_LIMITS.MESSAGE_MIN) {
      setFormError('Please write a short message before pinning.');
      return;
    }

    const safeName = trimmedName.slice(0, GUESTBOOK_LIMITS.AUTHOR_NAME_MAX);
    const safeMessage = trimmedMessage.slice(0, GUESTBOOK_LIMITS.MESSAGE_MAX);

    let activeUser = user;
    if (!activeUser) {
      try {
        activeUser = await ensureAnonymousUser();
        onAuthSuccess(activeUser);
      } catch (err: unknown) {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code: unknown }).code)
            : 'auth/unknown';
        onAuthError(code);
        return;
      }
    }

    if (!GUESTBOOK_LIMITS.UID_PATTERN.test(activeUser.uid)) {
      setFormError('Invalid session identifier. Please reload and try again.');
      return;
    }

    setSubmitting(true);
    const notesPath = 'guestbook_notes';
    try {
      await addDoc(collection(db, notesPath), {
        authorName: safeName,
        message: safeMessage,
        authorUid: activeUser.uid,
        visibility: 'public',
        createdAt: serverTimestamp(),
      });
      setAuthorName('');
      setMessage('');
      setSubmitting(false);
      onNoteCreated();
    } catch (error) {
      setSubmitting(false);
      try {
        handleFirestoreError(error, OperationType.CREATE, notesPath);
      } catch (wrapped) {
        onFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sticky-note-composer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md pt-3">
        {/* Sunlit Sticky Note Card */}
        <div className="relative rounded-2xl bg-[#FEF9C3] border-2 border-[#7DD3FC] p-5 sm:p-7 shadow-[0_24px_60px_-12px_rgba(2,132,199,0.45)] -rotate-1">
          {/* Translucent Sky-Blue Washi Tape */}
          <div
            aria-hidden="true"
            className="washi-tape-sky absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 rounded-sm rotate-1"
          />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-stamp text-[10px] font-bold uppercase tracking-wider text-[#0284C7]">
                <FountainPenIcon className="w-3.5 h-3.5" />
                <span>YOUR WORDS · NEW ENTRY</span>
              </div>
              <h2
                id="sticky-note-composer-title"
                className="font-handwritten text-3xl font-bold text-[#0F172A] leading-tight mt-0.5"
              >
                Leave a Sticky Note
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close sticky note"
              className="w-9 h-9 shrink-0 rounded-xl bg-[#FFFDF5] hover:bg-[#0284C7] text-[#0284C7] hover:text-white border border-[#7DD3FC] font-bold text-base transition-colors cursor-pointer flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              ✕
            </button>
          </div>

          {isAnonDisabled && (
            <div className="mb-4 rounded-xl bg-[#FFFDF5] border border-[#F59E0B]/60 p-3 space-y-2">
              <p className="text-xs font-bold text-[#0F172A]">
                Enable Anonymous Authentication in Firebase Console
              </p>
              <p className="text-[11px] text-[#334155] leading-relaxed">
                Open{' '}
                <span className="font-mono-stamp font-semibold">
                  console.firebase.google.com/project/{firebaseProjectId}/authentication/providers
                </span>
                , enable <strong>Anonymous</strong>, save, and retry.
              </p>
              <button
                type="button"
                onClick={handleRetryAnonAuth}
                className="px-3 py-1 rounded-lg bg-[#0284C7] text-white text-xs font-semibold hover:bg-[#0369A1] cursor-pointer"
              >
                Retry Connection
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="sticky-visitor-name"
                className="block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider text-[#0F172A] mb-1"
              >
                Your Name
              </label>
              <input
                id="sticky-visitor-name"
                type="text"
                value={authorName}
                onChange={(e) =>
                  setAuthorName(e.target.value.slice(0, GUESTBOOK_LIMITS.AUTHOR_NAME_MAX))
                }
                maxLength={GUESTBOOK_LIMITS.AUTHOR_NAME_MAX}
                placeholder="e.g. Ali, Sara, Alex..."
                required
                autoFocus
                className="w-full rounded-xl bg-[#FFFDF5] border border-[#7DD3FC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="sticky-visitor-message"
                  className="block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider text-[#0F172A]"
                >
                  Message
                </label>
                <span
                  className={`font-mono-stamp text-[11px] font-semibold ${
                    isNearCap ? 'text-[#B45309]' : 'text-[#0284C7]'
                  }`}
                >
                  {charCount} / {GUESTBOOK_LIMITS.MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id="sticky-visitor-message"
                rows={4}
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value.slice(0, GUESTBOOK_LIMITS.MESSAGE_MAX))
                }
                maxLength={GUESTBOOK_LIMITS.MESSAGE_MAX}
                placeholder="Write your message here (max 200 characters)..."
                required
                className="w-full rounded-xl bg-[#FFFDF5] border border-[#7DD3FC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] resize-none focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
            </div>

            {formError && (
              <p className="text-xs font-semibold text-[#B91C1C]" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || isAnonDisabled}
              className="w-full py-2.5 px-4 min-h-[44px] rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-[#94A3B8] text-white font-bold text-sm shadow-[0_3px_0_#075985] active:translate-y-0.5 transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              {submitting ? 'Pinning into Book...' : 'Pin Sticky Note to Book'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
