import React, { useEffect, useRef, useState } from 'react';
import { PlusSparkIcon, QuillFeatherIcon } from './Icons';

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

  const hasAnswer = entry.answer.trim().length > 0;
  const isLocked = hasAnswer || isAsking;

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
      aria-label={`Diary Page ${pageNumber}`}
      className="h-full flex flex-col justify-between gap-3 sm:gap-4 py-1"
    >
      {/* Question written straight onto the faded parchment lines (1 Q/A per page) */}
      <form onSubmit={handleSubmit} className="shrink-0">
        {isLocked ? (
          <p className="font-handwritten text-[23px] sm:text-[30px] leading-[1.3] text-[#2B170C] whitespace-pre-wrap break-words">
            {entry.question}
          </p>
        ) : (
          <div className="space-y-2.5">
            <label htmlFor={`diary-question-${pageNumber}`} className="sr-only">
              Write your question
            </label>
            <textarea
              id={`diary-question-${pageNumber}`}
              ref={textareaRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, MAX_QUESTION_CHARS))}
              onKeyDown={handleKeyDown}
              rows={3}
              maxLength={MAX_QUESTION_CHARS}
              placeholder="Write your question here..."
              className="w-full resize-none bg-transparent border-b border-dashed border-[#8B5A2B]/55 focus:border-[#5C3419] pb-2 font-handwritten text-[23px] sm:text-[30px] leading-[1.32] text-[#2B170C] placeholder:text-[#7C5B3E]/60 focus:outline-none transition-colors"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!draft.trim() || isAsking}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[38px] rounded-xl bg-[#5C3419] hover:bg-[#43230F] disabled:opacity-40 disabled:cursor-not-allowed text-[#FAF0DC] font-handwritten text-xl sm:text-2xl leading-none shadow-[0_2px_0_#321909] active:translate-y-0.5 transition-all cursor-pointer"
              >
                <QuillFeatherIcon className="w-4 h-4" />
                <span>Ask</span>
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Faint ink crease between question and reply */}
      {(isAsking || hasAnswer || entry.error) && (
        <div className="border-t border-dashed border-[#8B5A2B]/35 shrink-0" />
      )}

      {/* Handwritten AI Response appearing straight on the page */}
      <div className="flex-1 min-h-0 flex flex-col justify-between">
        {isAsking ? (
          <div className="flex-1 flex items-center justify-center py-4">
            <p className="font-handwritten text-2xl sm:text-3xl text-[#6B3A1B] animate-pulse">
              Writing reply in ink...
            </p>
          </div>
        ) : entry.error ? (
          <div className="space-y-3 py-2">
            <p className="font-handwritten text-xl sm:text-2xl text-[#7F1D1D] leading-snug">
              {entry.error}
            </p>
            <button
              type="button"
              onClick={() => void onAskQuestion(pageNumber, entry.question || draft)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6B3A1B] hover:bg-[#532B12] text-[#FAF0DC] font-handwritten text-lg cursor-pointer"
            >
              <QuillFeatherIcon className="w-3.5 h-3.5" />
              <span>Try again</span>
            </button>
          </div>
        ) : hasAnswer ? (
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-2">
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pr-1">
              <p className="diary-ink-fade-in font-handwritten text-[23px] sm:text-[29px] leading-[1.34] text-[#1E293B] whitespace-pre-wrap break-words">
                {entry.answer}
              </p>
            </div>

            <div className="flex justify-end pt-1 shrink-0">
              <button
                type="button"
                onClick={onAddFreshPage}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E7D0A7]/85 hover:bg-[#DFC18E] border border-[#8B5A2B]/55 text-[#2B170C] font-handwritten text-lg sm:text-xl leading-none transition-colors cursor-pointer"
              >
                <PlusSparkIcon className="w-3.5 h-3.5 text-[#6B3A1B]" />
                <span>Next question</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </section>
  );
};
