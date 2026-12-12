import React from 'react';
import { FountainPenIcon } from './Icons';

interface TopBarProps {
  onSelectPageOne: () => void;
  onBackToShelf?: () => void;
  onOpenPenComposer?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onSelectPageOne,
  onBackToShelf,
  onOpenPenComposer,
}) => {
  return (
    <header className="no-print w-full max-w-[940px] mx-auto mb-2 sm:mb-5 shrink-0">
      <div className="flex items-center justify-between gap-2 sm:gap-4 bg-[#FFFDF5]/90 backdrop-blur-md border border-[#7DD3FC]/70 rounded-xl sm:rounded-2xl px-2.5 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_6px_20px_-6px_rgba(2,132,199,0.14)]">
        {/* Left: Brand stamp & shelf return */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onSelectPageOne}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg px-1 py-0.5 shrink-0 cursor-pointer"
            aria-label="Go to Page 1"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#E0F2FE] border border-[#7DD3FC] text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
              <FountainPenIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
            <span className="font-mono-stamp font-bold text-xs sm:text-base tracking-tight text-[#0F172A] whitespace-nowrap">
              hashmer.dev
            </span>
          </button>

          {onBackToShelf && (
            <button
              type="button"
              onClick={onBackToShelf}
              aria-label="Return book to shelf"
              className="text-[11px] sm:text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] bg-[#E0F2FE]/70 hover:bg-[#E0F2FE] border border-[#7DD3FC]/70 rounded-md px-2 py-1 whitespace-nowrap cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              ← Shelf
            </button>
          )}
        </div>

        {/* Right: Pen button (in Your Words) or availability tag (in Portfolio) */}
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
