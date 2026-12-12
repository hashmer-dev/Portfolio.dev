import React from 'react';
import { BookId } from './BookshelfStage';
import { FountainPenIcon, PlusSparkIcon, QuillFeatherIcon } from './Icons';

interface TopBarProps {
  bookType?: BookId;
  onSelectPageOne: () => void;
  onBackToShelf?: () => void;
  onOpenPenComposer?: () => void;
  onAddDiaryPage?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  bookType = 'portfolio',
  onSelectPageOne,
  onBackToShelf,
  onOpenPenComposer,
  onAddDiaryPage,
}) => {
  const isDiary = bookType === 'diary';

  return (
    <header className="no-print w-full max-w-[940px] mx-auto mb-2 sm:mb-5 shrink-0">
      <div
        className={`flex items-center justify-between gap-2 sm:gap-4 backdrop-blur-md rounded-xl sm:rounded-2xl px-2.5 sm:px-4 py-1.5 sm:py-2.5 ${
          isDiary
            ? 'bg-[#F5E8CE]/92 border border-[#8B5A2B]/55 shadow-[0_6px_20px_-6px_rgba(72,42,16,0.2)]'
            : 'bg-[#FFFDF5]/90 border border-[#7DD3FC]/70 shadow-[0_6px_20px_-6px_rgba(2,132,199,0.14)]'
        }`}
      >
        {/* Left: Brand stamp & shelf return */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onSelectPageOne}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg px-1 py-0.5 shrink-0 cursor-pointer"
            aria-label="Go to Page 1"
          >
            <span
              className={`inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg border transition-colors ${
                isDiary
                  ? 'bg-[#EAD4AA] border-[#8B5A2B]/65 text-[#5C3419] group-hover:bg-[#5C3419] group-hover:text-[#FAF0DC]'
                  : 'bg-[#E0F2FE] border-[#7DD3FC] text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white'
              }`}
            >
              {isDiary ? (
                <QuillFeatherIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <FountainPenIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </span>
            <span
              className={`font-mono-stamp font-bold text-xs sm:text-base tracking-tight whitespace-nowrap ${
                isDiary ? 'text-[#2B170C]' : 'text-[#0F172A]'
              }`}
            >
              hashmer.dev
            </span>
          </button>

          {onBackToShelf && (
            <button
              type="button"
              onClick={onBackToShelf}
              aria-label="Return book to shelf"
              className={`text-[11px] sm:text-xs font-semibold rounded-md px-2 py-1 whitespace-nowrap cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 ${
                isDiary
                  ? 'text-[#5C3419] hover:text-[#2B170C] bg-[#EAD4AA]/80 hover:bg-[#DEC18E] border border-[#8B5A2B]/55 focus-visible:ring-[#5C3419]'
                  : 'text-[#0284C7] hover:text-[#0369A1] bg-[#E0F2FE]/70 hover:bg-[#E0F2FE] border border-[#7DD3FC]/70 focus-visible:ring-[#0284C7]'
              }`}
            >
              ← Shelf
            </button>
          )}
        </div>

        {/* Right: Pen button (Your Words), Fresh Leaf button (Magic Diary), or availability tag */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {onOpenPenComposer ? (
            <button
              type="button"
              onClick={onOpenPenComposer}
              aria-label="Add new sticky note entry"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 min-h-[34px] sm:min-h-[38px] rounded-lg sm:rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-[11px] sm:text-xs font-bold shadow-sm transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              <FountainPenIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Note</span>
            </button>
          ) : onAddDiaryPage ? (
            <button
              type="button"
              onClick={onAddDiaryPage}
              aria-label="Open a fresh blank diary page"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 min-h-[34px] sm:min-h-[38px] rounded-lg sm:rounded-xl bg-[#5C3419] hover:bg-[#43230F] text-[#FAF0DC] text-[11px] sm:text-xs font-bold shadow-sm transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5C3419]"
            >
              <PlusSparkIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Fresh Leaf</span>
            </button>
          ) : (
            <span className="hidden sm:inline-block text-xs font-medium text-[#0284C7] bg-[#E0F2FE]/80 border border-[#7DD3FC]/70 rounded-md px-2.5 py-1 whitespace-nowrap">
              Open to Projects &amp; Collaborations
            </span>
          )}
        </div>
      </div>
    </header>
  );
};
