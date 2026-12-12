import React, { useEffect, useRef, useState } from 'react';
import { AgedInkSwoosh, PlusSparkIcon, QuillFeatherIcon, SparkleSigilIcon } from './Icons';

export interface DiaryEntry {
  id: number;
  question: string;
  answer: string;
  error?: string | null;
}

interface DiaryPageProps {
  pageNumber: number;
  totalPages: number;
  entry: DiaryEntry;
  isAsking: boolean;
  onAskQuestion: (pageNumber: number, question: string) => Promise<void>;
  onAddFreshPage: () => void;
}

const MAX_QUESTION_CHARS = 800;

export const DiaryPage: React.FC<DiaryPageProps> = ({
  pageNumber,
  totalPages,
  entry,
  isAsking,
  onAskQuestion,
  onAddFreshPage,
}) => {
  const [draft, setDraft] = useState<string>(entry.question);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setDraft(entry.question);
  }, [entry.id, entry.question]);

  useEffect(() => {
    if (!entry.answer && !isAsking && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [entry.id, entry.answer, isAsking]);

  const paddedPage = String(pageNumber).padStart(2, '0');
  const hasAnswer = entry.answer.trim().length > 0;
  const isLocked = hasAnswer || isAsking;
  const remaining = MAX_QUESTION_CHARS - draft.length;

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || isAsking) return;
    await onAskQuestion(pageNumber, trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSubmit();
    }
  };

  return (
    <section
      aria-labelledby={`diary-page-${pageNumber}-heading`}
      className="h-full flex flex-col justify-between space-y-3 sm:space-y-5"
    >
      {/* Aged Diary Page Header */}
      <header className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[#7C4D25]">
            <SparkleSigilIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <p className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase">
              ENTRY {paddedPage} · ENCHANTED PARCHMENT
            </p>
          </div>

          <button
            type="button"
            onClick={onAddFreshPage}
            disabled={isAsking}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 min-h-[30px] sm:min-h-[34px] rounded-lg bg-[#6B3A1B] hover:bg-[#532B12] disabled:opacity-50 text-[#FAF0DC] font-semibold text-[11px] sm:text-xs shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <PlusSparkIcon className="w-3.5 h-3.5" />
            <span>New Page</span>
          </button>
        </div>

        <div className="flex items-baseline justify-between gap-3">
          <h2
            id={`diary-page-${pageNumber}-heading`}
            className="font-handwritten text-2xl sm:text-4xl font-bold text-[#2B170C] leading-none"
          >
            The Whispering Diary
          </h2>
          <span className="font-mono-stamp text-[10px] text-[#7C5B3E] hidden sm:inline">
            {totalPages} {totalPages === 1 ? 'leaf' : 'leaves'} inscribed
          </span>
        </div>

        <div className="max-w-[260px] sm:max-w-[340px]">
          <AgedInkSwoosh className="w-full h-2 sm:h-2.5" />
        </div>
      </header>

      {/* Main Parchment Writing & Ink Response Canvas */}
      <div className="flex-1 min-h-0 flex flex-col gap-3 sm:gap-5">
        {/* Top Half: User's Handwritten Question */}
        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#7C4D25]">
              Your Inked Question
            </span>
            {!isLocked && (
              <span className="font-mono-stamp text-[10px] text-[#8B6239]">
                {remaining} chars left
              </span>
            )}
          </div>

          {isLocked ? (
            <div className="rounded-lg bg-[#F8EED8]/55 border border-dashed border-[#8B5A2B]/45 px-3 sm:px-4 py-2 sm:py-3">
              <p className="font-handwritten text-xl sm:text-[27px] leading-[1.28] text-[#2B170C] whitespace-pre-wrap break-words">
                &ldquo;{entry.question}&rdquo;
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <label htmlFor={`diary-question-${pageNumber}`} className="sr-only">
                Write your question into the magical diary
              </label>
              <textarea
                id={`diary-question-${pageNumber}`}
                ref={textareaRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value.slice(0, MAX_QUESTION_CHARS))}
                onKeyDown={handleKeyDown}
                rows={3}
                maxLength={MAX_QUESTION_CHARS}
                placeholder="Dip your quill and write a question onto this faded page..."
                className="w-full resize-none rounded-lg bg-[#FAF0DC]/45 border border-dashed border-[#8B5A2B]/65 focus:border-[#5C3419] focus:bg-[#FAF0DC]/70 px-3 sm:px-4 py-2 sm:py-3 font-handwritten text-xl sm:text-[26px] leading-[1.3] text-[#2B170C] placeholder:text-[#7C5B3E]/65 focus:outline-none transition-colors"
              />

              <div className="flex items-center justify-between gap-2">
                <span className="font-handwritten text-sm sm:text-lg text-[#7C5B3E]">
                  Press Enter or dip the quill to ask
                </span>
                <button
                  type="submit"
                  disabled={!draft.trim() || isAsking}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 min-h-[38px] sm:min-h-[42px] rounded-xl bg-[#5C3419] hover:bg-[#43230F] disabled:opacity-45 disabled:cursor-not-allowed text-[#FAF0DC] font-bold text-xs sm:text-sm shadow-[0_3px_0_#321909] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
                >
                  <QuillFeatherIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Inscribe &amp; Ask</span>
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Ink Divider */}
        <div className="border-t border-dashed border-[#8B5A2B]/40" />

        {/* Bottom Half: The Diary's Handwritten Ink Reply */}
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#7C4D25]">
              The Diary Replies
            </span>
            {hasAnswer && (
              <span className="font-handwritten text-sm sm:text-base text-[#7C5B3E]">
                ~ penned in midnight ink
              </span>
            )}
          </div>

          {isAsking ? (
            <div className="flex-1 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#8B5A2B]/40 bg-[#F6E8CC]/45 px-4 py-5 text-center">
              <QuillFeatherIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#6B3A1B] animate-bounce mb-2" />
              <p className="font-handwritten text-xl sm:text-3xl text-[#5C3419] animate-pulse">
                The aged parchment drinks your ink...
              </p>
              <p className="font-mono-stamp text-[10px] sm:text-xs text-[#7C5B3E] mt-1">
                Wait a moment as the reply surfaces
              </p>
            </div>
          ) : entry.error ? (
            <div className="rounded-xl border border-dashed border-[#991B1B]/45 bg-[#FEF2F2]/65 p-3.5 sm:p-5 space-y-2.5">
              <p className="font-handwritten text-lg sm:text-2xl text-[#7F1D1D] leading-snug">
                {entry.error}
              </p>
              <button
                type="button"
                onClick={() => void onAskQuestion(pageNumber, entry.question || draft)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6B3A1B] hover:bg-[#532B12] text-[#FAF0DC] text-xs font-bold cursor-pointer"
              >
                <QuillFeatherIcon className="w-3.5 h-3.5" />
                <span>Try Ink Again</span>
              </button>
            </div>
          ) : hasAnswer ? (
            <div className="flex-1 min-h-0 flex flex-col justify-between gap-2.5">
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar rounded-xl bg-[#F7EBD2]/45 border border-[#8B5A2B]/30 px-3.5 sm:px-5 py-2.5 sm:py-4">
                <p className="diary-ink-fade-in font-handwritten text-[21px] sm:text-[27px] leading-[1.32] text-[#1E293B] whitespace-pre-wrap break-words">
                  {entry.answer}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="font-handwritten text-sm sm:text-lg text-[#7C5B3E]">
                  Turn to a fresh torn sheet for another question
                </span>
                <button
                  type="button"
                  onClick={onAddFreshPage}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[#E7D0A7] hover:bg-[#DFC18E] border border-[#8B5A2B]/65 text-[#2B170C] font-bold text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PlusSparkIcon className="w-3.5 h-3.5 text-[#6B3A1B]" />
                  <span>Ask Another</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#8B5A2B]/35 bg-[#F6E8CC]/30 px-4 py-4 text-center">
              <p className="font-handwritten text-lg sm:text-2xl text-[#7C5B3E]">
                Ask anything — coding, stories, riddles, or life in Lahore — and watch the old
                parchment answer in ink.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
