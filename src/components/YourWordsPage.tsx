import React from 'react';
import { firebaseProjectId } from '../lib/firebase';
import { FountainPenIcon } from './Icons';

export interface GuestbookNoteItem {
  id: string;
  authorName: string;
  message: string;
  authorUid: string;
  createdAtMs: number;
}

interface YourWordsPageProps {
  pageNumber: number;
  totalPages: number;
  notes: GuestbookNoteItem[];
  totalNotesCount: number;
  loading: boolean;
  authErrorCode: string | null;
  onRetryAuth: () => void;
  onOpenPen: () => void;
}

export const YourWordsPage: React.FC<YourWordsPageProps> = ({
  pageNumber,
  totalPages,
  notes,
  totalNotesCount,
  loading,
  authErrorCode,
  onRetryAuth,
  onOpenPen,
}) => {
  const paddedPage = String(pageNumber).padStart(2, '0');
  const isAnonDisabled =
    authErrorCode === 'auth/operation-not-allowed' ||
    authErrorCode === 'auth/admin-restricted-operation';

  return (
    <section aria-labelledby={`yw-page-${pageNumber}-heading`} className="space-y-3 sm:space-y-6">
      {/* Page Header */}
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5 sm:space-y-1">
          <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7]">
            {paddedPage} · YOUR WORDS GUESTBOOK
          </p>
          <h2
            id={`yw-page-${pageNumber}-heading`}
            className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight"
          >
            {pageNumber === 1 ? 'Notes From Readers' : `Notes From Readers · Page ${pageNumber}`}
          </h2>
          <p className="text-[11px] sm:text-sm text-[#334155]">
            {totalNotesCount} {totalNotesCount === 1 ? 'sticky note' : 'sticky notes'} across{' '}
            {totalPages} {totalPages === 1 ? 'page' : 'pages'} · New pages grow automatically as
            notes arrive.
          </p>
        </div>

        {/* Inline Pen CTA Button inside page header */}
        <button
          type="button"
          onClick={onOpenPen}
          aria-label="Write a sticky note"
          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] sm:min-h-[42px] rounded-xl bg-[#FEF9C3] hover:bg-[#FEF08A] border border-[#7DD3FC] text-[#0F172A] font-semibold text-xs sm:text-sm shadow-sm transition-all cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <FountainPenIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7]" />
          <span>Write Note</span>
        </button>
      </header>

      {/* Optional Anonymous Auth Console Setup Banner */}
      {isAnonDisabled && (
        <div className="rounded-xl bg-[#FEF9C3] border border-[#F59E0B]/60 p-3.5 sm:p-4 space-y-1.5">
          <p className="text-xs sm:text-sm font-bold text-[#0F172A]">
            Enable Anonymous Authentication in Firebase Console
          </p>
          <p className="text-[11px] sm:text-xs text-[#334155] leading-relaxed">
            Open{' '}
            <span className="font-mono-stamp font-semibold">
              console.firebase.google.com/project/{firebaseProjectId}/authentication/providers
            </span>{' '}
            and toggle <strong>Anonymous</strong> on so visitors can read &amp; pin notes.
          </p>
          <button
            type="button"
            onClick={onRetryAuth}
            className="px-3 py-1 rounded-lg bg-[#0284C7] text-white text-xs font-semibold hover:bg-[#0369A1] cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Book Page Content: Reading Mode Sticky Notes Grid */}
      {loading ? (
        <div className="rounded-xl border border-dashed border-[#7DD3FC] bg-white/70 p-8 sm:p-12 text-center space-y-2">
          <p className="font-handwritten text-2xl text-[#0284C7]">Opening Your Words...</p>
          <p className="font-mono-stamp text-xs text-[#64748B]">
            Syncing sticky notes from Firestore
          </p>
        </div>
      ) : notes.length === 0 ? (
        <div className="rounded-2xl bg-[#FEF9C3]/75 border border-dashed border-[#38BDF8] p-6 sm:p-10 text-center space-y-3 sm:space-y-4">
          <div className="mx-auto w-12 h-12 rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] text-[#0284C7] flex items-center justify-center">
            <FountainPenIcon className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-handwritten text-2xl sm:text-3xl font-bold text-[#0F172A]">
              This page is waiting for its first words
            </h3>
            <p className="text-xs sm:text-sm text-[#334155] max-w-md mx-auto">
              Tap the pen icon to stick a yellow note with your name and a short message onto this
              page.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPen}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs sm:text-sm shadow-[0_3px_0_#075985] active:translate-y-0.5 transition-all cursor-pointer"
          >
            <FountainPenIcon className="w-4 h-4" />
            <span>Write the First Sticky Note</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 pt-1 sm:pt-2">
          {notes.map((note, idx) => {
            const isYellow = idx % 2 === 0;
            const tilt = idx % 2 === 0 ? 'sm:-rotate-1' : 'sm:rotate-1';
            const dateLabel = new Date(note.createdAtMs).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
            });

            return (
              <div
                key={note.id}
                className={`relative rounded-xl border p-3.5 sm:p-5 transition-transform duration-150 hover:rotate-0 flex flex-col justify-between gap-2.5 sm:gap-4 ${tilt} ${
                  isYellow
                    ? 'bg-[#FEF9C3]/90 border-[#7DD3FC] shadow-[0_8px_20px_-10px_rgba(217,179,80,0.38)]'
                    : 'bg-[#E0F2FE]/80 border-[#7DD3FC] shadow-[0_8px_20px_-10px_rgba(2,132,199,0.25)]'
                }`}
              >
                {/* Translucent Washi Tape Strip */}
                <div
                  aria-hidden="true"
                  className={`absolute -top-2 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-3.5 sm:h-4 rounded-sm ${
                    isYellow ? 'washi-tape-sky -rotate-2' : 'washi-tape-yellow rotate-2'
                  }`}
                />

                <p className="mt-1 text-xs sm:text-base text-[#0F172A] leading-snug sm:leading-relaxed break-words">
                  &ldquo;{note.message}&rdquo;
                </p>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-[#7DD3FC]/80">
                  <div className="min-w-0">
                    <p className="font-handwritten text-lg sm:text-xl font-bold text-[#0284C7] truncate leading-none">
                      — {note.authorName}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono-stamp text-[10px] text-[#64748B]">
                      {dateLabel}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
