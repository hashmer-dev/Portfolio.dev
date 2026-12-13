import React from 'react';
import { BookId } from './BookshelfStage';
import {
  AgedInkSwoosh,
  ArrowLeftIcon,
  ArrowRightIcon,
  FountainPenIcon,
  HandDrawnSwoosh,
  QuillFeatherIcon,
  RotateBackIcon,
  SparkleSigilIcon,
  WorldPinIcon,
} from './Icons';

export interface TurningLeafState {
  pageNumber: number;
  underlayPageNumber: number;
  direction: 'forward' | 'backward';
  key: number;
  content: React.ReactNode;
}

interface NotebookPageShellProps {
  pageNumber: number;
  totalPages: number;
  pageLabel?: string;
  bookType?: BookId;
  turningLeaf?: TurningLeafState | null;
  isOpeningCover?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoToPage: (page: number) => void;
  children: React.ReactNode;
}

const SPIRAL_RINGS = Array.from({ length: 14 }, (_, i) => i);

const FlipbookFooter: React.FC<{
  pageNumber: number;
  totalPages: number;
  isDiary?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoToPage: (page: number) => void;
  interactive?: boolean;
}> = ({
  pageNumber,
  totalPages,
  isDiary = false,
  onPrev,
  onNext,
  onGoToPage,
  interactive = true,
}) => {
  const isFirst = pageNumber === 1;
  const isLast = pageNumber === totalPages;
  const paddedPage = String(pageNumber).padStart(2, '0');
  const paddedTotal = String(totalPages).padStart(2, '0');
  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  if (isDiary) {
    return (
      <footer className="no-print mt-2 sm:mt-7 pt-2 sm:pt-4 border-t border-dashed border-[#8B5A2B]/45 flex items-center justify-between gap-2 sm:gap-4 relative z-10 shrink-0">
        {/* Left: Previous Page */}
        <button
          type="button"
          onClick={interactive ? onPrev : undefined}
          disabled={isFirst}
          tabIndex={interactive ? 0 : -1}
          aria-label="Previous Page"
          className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[44px] rounded-xl border font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${
            isFirst
              ? 'bg-[#EFE0C1]/50 border-[#8B5A2B]/25 text-[#9B7B58] cursor-not-allowed'
              : 'bg-[#F8ECD4] border-[#8B5A2B]/65 text-[#2B170C] hover:bg-[#EAD4AA] hover:border-[#5C3419] cursor-pointer shadow-[0_2px_0_#C7A26B] active:translate-y-0.5'
          }`}
        >
          <ArrowLeftIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6B3A1B]" />
          <span className="sm:hidden">Prev</span>
          <span className="hidden sm:inline">Previous Leaf</span>
        </button>

        {/* Center: Progress + Leaf Stamp */}
        <div className="flex flex-col items-center gap-1 min-w-0">
          <div
            className="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-center"
            role={interactive ? 'progressbar' : undefined}
            aria-valuenow={interactive ? pageNumber : undefined}
            aria-valuemin={interactive ? 1 : undefined}
            aria-valuemax={interactive ? totalPages : undefined}
            aria-label={interactive ? 'Diary reading progress' : undefined}
          >
            {pageNumbers.map((pId) => {
              const active = pId === pageNumber;
              const visited = pId < pageNumber;
              return (
                <button
                  key={pId}
                  type="button"
                  onClick={interactive ? () => onGoToPage(pId) : undefined}
                  tabIndex={interactive ? 0 : -1}
                  aria-label={`Go to Leaf ${pId}`}
                  className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B3A1B] ${
                    active
                      ? 'w-5 sm:w-7 bg-[#5C3419]'
                      : visited
                        ? 'w-2.5 sm:w-3.5 bg-[#9A6B32]'
                        : 'w-2 sm:w-3 bg-[#E5CFA6] border border-[#8B5A2B]/55 hover:bg-[#D8BA85]'
                  }`}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono-stamp text-[#7C5B3E]">
            <span className="font-semibold text-[#5C3419]">
              <span className="sm:hidden">
                {paddedPage} / {paddedTotal}
              </span>
              <span className="hidden sm:inline">
                LEAF {paddedPage} OF {paddedTotal}
              </span>
            </span>
            <span className="hidden md:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden md:inline">Use ← → keys or swipe</span>
          </div>
        </div>

        {/* Right: Next Leaf or Back to First Leaf */}
        {isLast && totalPages > 1 ? (
          <button
            type="button"
            onClick={interactive ? () => onGoToPage(1) : undefined}
            tabIndex={interactive ? 0 : -1}
            aria-label="Back to Leaf 1"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[44px] rounded-xl bg-[#EAD4AA] border border-[#8B5A2B]/65 text-[#2B170C] font-semibold text-xs sm:text-sm hover:bg-[#DEC18E] hover:border-[#5C3419] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_2px_0_#C7A26B] active:translate-y-0.5"
          >
            <span className="sm:hidden">First</span>
            <span className="hidden sm:inline">First Leaf</span>
            <RotateBackIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6B3A1B]" />
          </button>
        ) : (
          <button
            type="button"
            onClick={interactive ? onNext : undefined}
            disabled={isLast}
            tabIndex={interactive ? 0 : -1}
            aria-label="Next Leaf"
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[44px] rounded-xl border font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${
              isLast
                ? 'bg-[#EFE0C1]/50 border-[#8B5A2B]/25 text-[#9B7B58] cursor-not-allowed'
                : 'bg-[#5C3419] border-[#43230F] text-[#FAF0DC] hover:bg-[#43230F] cursor-pointer shadow-[0_2px_0_#321909] active:translate-y-0.5'
            }`}
          >
            <span className="sm:hidden">Next</span>
            <span className="hidden sm:inline">Next Leaf</span>
            <ArrowRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        )}
      </footer>
    );
  }

  return (
    <footer className="no-print mt-3 sm:mt-8 pt-2.5 sm:pt-5 border-t border-dashed border-[#7DD3FC]/70 flex items-center justify-between gap-2 sm:gap-4 relative z-10 shrink-0">
      {/* Left: Previous Page */}
      <button
        type="button"
        onClick={interactive ? onPrev : undefined}
        disabled={isFirst}
        tabIndex={interactive ? 0 : -1}
        aria-label="Previous Page"
        className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[44px] rounded-xl border font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${
          isFirst
            ? 'bg-[#FFFDF5]/60 border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
            : 'bg-white border-[#7DD3FC] text-[#0F172A] hover:bg-[#E0F2FE] hover:border-[#0284C7] cursor-pointer shadow-[0_2px_0_#BAE6FD] active:translate-y-0.5'
        }`}
      >
        <ArrowLeftIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7]" />
        <span className="sm:hidden">Prev</span>
        <span className="hidden sm:inline">Previous Page</span>
      </button>

      {/* Center: Segmented Progress Bar + Stamp */}
      <div className="flex flex-col items-center gap-1 min-w-0">
        <div
          className="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-center"
          role={interactive ? 'progressbar' : undefined}
          aria-valuenow={interactive ? pageNumber : undefined}
          aria-valuemin={interactive ? 1 : undefined}
          aria-valuemax={interactive ? totalPages : undefined}
          aria-label={interactive ? 'Notebook reading progress' : undefined}
        >
          {pageNumbers.map((pId) => {
            const active = pId === pageNumber;
            const visited = pId < pageNumber;
            return (
              <button
                key={pId}
                type="button"
                onClick={interactive ? () => onGoToPage(pId) : undefined}
                tabIndex={interactive ? 0 : -1}
                aria-label={`Go to Page ${pId}`}
                className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                  active
                    ? 'w-5 sm:w-7 bg-[#0284C7]'
                    : visited
                      ? 'w-2.5 sm:w-3.5 bg-[#38BDF8]'
                      : 'w-2 sm:w-3 bg-[#E0F2FE] border border-[#7DD3FC] hover:bg-[#BAE6FD]'
                }`}
              />
            );
          })}
        </div>
        <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono-stamp text-[#64748B]">
          <span className="font-semibold text-[#0284C7]">
            <span className="sm:hidden">
              {paddedPage} / {paddedTotal}
            </span>
            <span className="hidden sm:inline">
              PAGE {paddedPage} OF {paddedTotal}
            </span>
          </span>
          <span className="hidden md:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden md:inline">Use ← → keys or swipe</span>
        </div>
      </div>

      {/* Right: Next Page or Back to Cover */}
      {isLast && totalPages > 1 ? (
        <button
          type="button"
          onClick={interactive ? () => onGoToPage(1) : undefined}
          tabIndex={interactive ? 0 : -1}
          aria-label="Back to Page 1"
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[44px] rounded-xl bg-[#FEF9C3] border border-[#7DD3FC] text-[#0F172A] font-semibold text-xs sm:text-sm hover:bg-[#FEF08A] hover:border-[#0284C7] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_2px_0_#7DD3FC] active:translate-y-0.5"
        >
          <span className="sm:hidden">Cover</span>
          <span className="hidden sm:inline">Back to Cover</span>
          <RotateBackIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7]" />
        </button>
      ) : (
        <button
          type="button"
          onClick={interactive ? onNext : undefined}
          disabled={isLast}
          tabIndex={interactive ? 0 : -1}
          aria-label="Next Page"
          className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 min-h-[40px] sm:min-h-[44px] rounded-xl border font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${
            isLast
              ? 'bg-[#FFFDF5]/60 border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
              : 'bg-[#0284C7] border-[#0284C7] text-white hover:bg-[#0369A1] cursor-pointer shadow-[0_2px_0_#075985] active:translate-y-0.5'
          }`}
        >
          <span className="sm:hidden">Next</span>
          <span className="hidden sm:inline">Next Page</span>
          <ArrowRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      )}
    </footer>
  );
};

export const NotebookPageShell: React.FC<NotebookPageShellProps> = ({
  pageNumber,
  totalPages,
  pageLabel,
  bookType = 'portfolio',
  turningLeaf = null,
  isOpeningCover = false,
  onPrev,
  onNext,
  onGoToPage,
  children,
}) => {
  const paddedTotal = String(totalPages).padStart(2, '0');
  const isYourWords = bookType === 'your-words';
  const isDiary = bookType === 'diary';
  const isWorldTime = bookType === 'world-time';

  return (
    <article
      id={`notebook-page-${pageNumber}`}
      aria-label={`Page ${pageNumber} of ${totalPages}${pageLabel ? `: ${pageLabel}` : ''}`}
      className={`${
        isDiary ? 'diary-notebook-shell' : 'notebook-shell'
      } relative w-full flex overflow-visible h-full lg:h-auto`}
    >
      {/* Left-hand Spiral / Antique Leather Stitched Spine */}
      <aside
        aria-hidden="true"
        className={`w-[22px] sm:w-[36px] shrink-0 rounded-l-[8px] relative flex flex-col justify-between py-4 sm:py-6 select-none z-40 ${
          isDiary
            ? 'bg-gradient-to-r from-[#5C3419] via-[#8B532B] to-[#D4B483] border-r border-[#6B3A1B]/65'
            : 'bg-gradient-to-r from-[#E0F2FE] via-[#F0F9FF] to-[#FFFDF5] border-r border-[#7DD3FC]/55'
        }`}
      >
        <div className="paper-spine-crease absolute inset-y-0 right-0 w-2 sm:w-3 pointer-events-none" />
        {SPIRAL_RINGS.map((ring) => (
          <div key={ring} className="relative flex items-center justify-center h-5 sm:h-6">
            <span
              className={`absolute right-1 sm:right-1.5 w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full shadow-inner ${
                isDiary
                  ? 'bg-[#6B3A1B]/45 border border-[#452410]/60'
                  : 'bg-[#BAE6FD]/60 border border-[#0284C7]/35'
              }`}
            />
            <svg
              viewBox="0 0 36 16"
              className={`w-full h-3.5 sm:h-4 relative z-10 -ml-0.5 sm:-ml-1 ${
                isDiary
                  ? 'drop-shadow-[0_2px_2px_rgba(69,36,16,0.45)]'
                  : 'drop-shadow-[0_2px_2px_rgba(2,132,199,0.28)]'
              }`}
              fill="none"
            >
              <path
                d="M2 5.5C9 2 22 2 29 6.5"
                stroke={
                  isDiary ? '#D4A359' : isWorldTime ? '#0F766E' : isYourWords ? '#D97706' : '#0284C7'
                }
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M2 10.5C9 7 22 7 29 11.5"
                stroke={isDiary ? '#5C3419' : '#94A3B8'}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
      </aside>

      {/* 3D Paper Stage */}
      <div className="page-turn-stage flex-1 relative min-w-0 h-full lg:h-auto">
        {/* Beneath-sheet aged torn parchment underlay for Magic Diary */}
        {isDiary && (
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-r-[18px] bg-[#C9A673] border border-[#8B5A2B]/45 translate-x-1 translate-y-1 pointer-events-none"
          />
        )}

        {/* Base Paper Sheet */}
        <div
          className={`${
            isDiary ? 'diary-parchment-paper diary-torn-edge' : 'paper-dot-grid'
          } rounded-r-[20px] relative h-full flex flex-col justify-between min-w-0 overflow-hidden`}
        >
          <div className="paper-grain-overlay" aria-hidden="true" />

          {/* Subtle aged tear notch overlay on top-right corner for Old Diary */}
          {isDiary && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-10 h-10 bg-gradient-to-bl from-[#A67B48]/30 via-transparent to-transparent z-10"
            />
          )}

          {/* Dynamic Cast Shadow Overlay on Base Sheet during Flip or Cover Opening */}
          {(turningLeaf || isOpeningCover) && (
            <div
              key={isOpeningCover ? 'cover-shadow' : `shadow-${turningLeaf?.key}`}
              aria-hidden="true"
              className={`absolute inset-0 pointer-events-none z-20 ${
                isOpeningCover || turningLeaf?.direction === 'forward'
                  ? 'animate-underlay-reveal'
                  : 'animate-underlay-cover'
              }`}
              style={{
                background: isDiary
                  ? 'linear-gradient(90deg, rgba(43, 23, 12, 0.36) 0%, rgba(43, 23, 12, 0.16) 38%, transparent 80%)'
                  : 'linear-gradient(90deg, rgba(15, 23, 42, 0.28) 0%, rgba(15, 23, 42, 0.12) 38%, transparent 80%)',
              }}
            />
          )}

          {/* Left margin rule line */}
          <div
            className={`${
              isDiary ? 'diary-margin-rule' : 'margin-rule-line'
            } flex-1 ml-1.5 sm:ml-5 pl-3 sm:pl-8 pr-4 sm:pr-10 pt-3.5 sm:pt-9 pb-3.5 sm:pb-6 flex flex-col justify-between min-h-0`}
          >
            <div className="relative z-10 min-h-0 flex-1 overflow-y-auto no-scrollbar lg:overflow-visible">
              {children}
            </div>

            <FlipbookFooter
              pageNumber={pageNumber}
              totalPages={totalPages}
              isDiary={isDiary}
              onPrev={onPrev}
              onNext={onNext}
              onGoToPage={onGoToPage}
            />
          </div>
        </div>

        {/* Physical 3D Turning Paper Leaf Overlay (Flipbook Mode) */}
        {turningLeaf && (
          <div
            key={`leaf-${turningLeaf.key}`}
            aria-hidden="true"
            className={`flip-leaf-3d absolute inset-0 z-30 pointer-events-none ${
              turningLeaf.direction === 'forward'
                ? 'animate-leaf-forward'
                : 'animate-leaf-backward'
            }`}
          >
            {/* Front Face of Turning Sheet */}
            <div
              className={`flip-leaf-face absolute inset-0 ${
                isDiary
                  ? 'diary-parchment-paper diary-torn-edge border-l border-[#8B5A2B]/60 shadow-[14px_12px_36px_-8px_rgba(72,42,16,0.38)]'
                  : 'paper-dot-grid border-l border-[#7DD3FC]/70 shadow-[14px_12px_36px_-8px_rgba(2,132,199,0.28)]'
              } rounded-r-[20px] overflow-hidden flex flex-col justify-between`}
            >
              <div className="paper-grain-overlay" />
              <div
                className={`${
                  isDiary ? 'diary-margin-rule' : 'margin-rule-line'
                } flex-1 ml-1.5 sm:ml-5 pl-3 sm:pl-8 pr-4 sm:pr-10 pt-3.5 sm:pt-9 pb-3.5 sm:pb-6 flex flex-col justify-between min-h-0`}
              >
                <div className="relative z-10 flex-1 overflow-hidden">{turningLeaf.content}</div>
                <FlipbookFooter
                  pageNumber={turningLeaf.pageNumber}
                  totalPages={totalPages}
                  isDiary={isDiary}
                  onPrev={onPrev}
                  onNext={onNext}
                  onGoToPage={onGoToPage}
                  interactive={false}
                />
              </div>

              {/* Paper Bend Light & Crease Sheen */}
              <div
                className="animate-leaf-sheen absolute inset-0 pointer-events-none z-20"
                style={{
                  background: isDiary
                    ? 'linear-gradient(90deg, rgba(43, 23, 12, 0.16) 0%, rgba(250, 240, 220, 0.35) 36%, rgba(139, 90, 43, 0.08) 72%, rgba(43, 23, 12, 0.12) 100%)'
                    : 'linear-gradient(90deg, rgba(15, 23, 42, 0.12) 0%, rgba(255, 255, 255, 0.45) 36%, rgba(2, 132, 199, 0.06) 72%, rgba(15, 23, 42, 0.08) 100%)',
                }}
              />
            </div>

            {/* Back Face of Turning Sheet (visible as page swings past 90deg) */}
            <div
              className={`flip-leaf-back absolute inset-0 rounded-l-[20px] rounded-r-[4px] overflow-hidden ${
                isDiary
                  ? 'border border-[#8B5A2B]/65 shadow-[-14px_12px_36px_-8px_rgba(72,42,16,0.38)]'
                  : 'border border-[#7DD3FC]/75 shadow-[-14px_12px_36px_-8px_rgba(2,132,199,0.28)]'
              }`}
              style={
                isDiary
                  ? {
                      backgroundColor: '#E5CFA6',
                      backgroundImage:
                        'linear-gradient(155deg, #EAD5AE 0%, #DEC08B 55%, #D2AE73 100%)',
                    }
                  : {
                      backgroundColor: '#FAF5E4',
                      backgroundImage:
                        'radial-gradient(rgba(2, 132, 199, 0.14) 1.25px, transparent 1.25px)',
                      backgroundSize: '22px 22px',
                      backgroundPosition: '11px 11px',
                    }
              }
            >
              <div className="paper-grain-overlay" />
              <div
                className="absolute inset-0"
                style={{
                  background: isDiary
                    ? 'linear-gradient(270deg, rgba(92, 54, 22, 0.22) 0%, rgba(246, 234, 210, 0.18) 45%, rgba(43, 23, 12, 0.1) 100%)'
                    : 'linear-gradient(270deg, rgba(217, 179, 80, 0.18) 0%, rgba(255, 253, 245, 0.25) 45%, rgba(15, 23, 42, 0.06) 100%)',
                }}
              />
              <div className="h-full w-full flex items-end justify-start p-5 sm:p-8">
                <span
                  className={`font-mono-stamp text-[10px] sm:text-[11px] tracking-wider ${
                    isDiary ? 'text-[#5C3419]/75' : 'text-[#64748B]/70'
                  }`}
                >
                  {isDiary
                    ? `ARCANE DIARY · LEAF ${String(turningLeaf.pageNumber).padStart(2, '0')}`
                    : `HASHMER.DEV · ${
                        isWorldTime
                          ? 'WORLD TIME'
                          : isYourWords
                            ? 'YOUR WORDS'
                            : 'PORTFOLIO'
                      } SHEET ${String(turningLeaf.pageNumber).padStart(2, '0')}`}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Opening Hardcover Swing Overlay (when book first opens off shelf) */}
        {isOpeningCover && (
          <div
            aria-hidden="true"
            className="animate-cover-open flip-leaf-3d absolute inset-0 z-35 pointer-events-none"
          >
            {/* Front Face: Portfolio, Your Words, Magic Diary, or World Time Hardcover */}
            <div
              className={`flip-leaf-face absolute inset-0 rounded-r-[20px] border-2 overflow-hidden flex flex-col justify-between p-6 sm:p-10 ${
                isDiary
                  ? 'bg-gradient-to-br from-[#EFE0C2] via-[#E3C89A] to-[#CEA971] border-[#7C4D25] shadow-[18px_14px_42px_-8px_rgba(72,42,16,0.42)]'
                  : isWorldTime
                    ? 'bg-gradient-to-br from-[#F0FDFA] via-[#CCFBF1] to-[#BAE6FD]/85 border-[#0D9488] shadow-[18px_14px_42px_-8px_rgba(13,148,136,0.34)]'
                    : isYourWords
                      ? 'bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]/85 border-[#0284C7]/60 shadow-[18px_14px_42px_-8px_rgba(2,132,199,0.34)]'
                      : 'bg-gradient-to-br from-[#FFFDF5] via-[#FEF9C3] to-[#FEF08A]/85 border-[#7DD3FC] shadow-[18px_14px_42px_-8px_rgba(2,132,199,0.34)]'
              }`}
            >
              <div className="paper-grain-overlay" />
              <div className="flex items-center justify-between relative z-10">
                <span
                  className={`font-mono-stamp text-xs font-bold tracking-widest uppercase ${
                    isDiary ? 'text-[#6B3A1B]' : isWorldTime ? 'text-[#0F766E]' : 'text-[#0284C7]'
                  }`}
                >
                  {isDiary
                    ? 'ARCANE EDITION'
                    : isWorldTime
                      ? 'TRAVEL ATLAS'
                      : isYourWords
                        ? 'GUESTBOOK'
                        : 'EDITION 2026'}
                </span>
                {isDiary ? (
                  <SparkleSigilIcon className="w-5 h-5 text-[#6B3A1B]" />
                ) : isWorldTime ? (
                  <WorldPinIcon className="w-5 h-5 text-[#0F766E]" />
                ) : (
                  <FountainPenIcon className="w-5 h-5 text-[#0284C7]" />
                )}
              </div>

              <div
                className={`my-auto mx-auto w-full max-w-md rounded-2xl px-6 py-8 sm:py-12 text-center relative z-10 ${
                  isDiary
                    ? 'bg-[#F6EAD2]/92 border border-dashed border-[#8B5A2B] shadow-[0_10px_28px_-10px_rgba(72,42,16,0.32)]'
                    : isWorldTime
                      ? 'bg-[#FFFDF5]/95 border border-[#5EEAD4] shadow-[0_10px_28px_-10px_rgba(13,148,136,0.22)]'
                      : isYourWords
                        ? 'bg-[#FEF9C3] border border-[#7DD3FC] shadow-[0_10px_28px_-10px_rgba(2,132,199,0.22)]'
                        : 'bg-[#FFFDF5]/95 border border-[#7DD3FC] shadow-[0_10px_28px_-10px_rgba(2,132,199,0.22)]'
                }`}
              >
                <p
                  className={`font-mono-stamp text-[11px] font-semibold tracking-widest uppercase mb-2 ${
                    isDiary ? 'text-[#7C4D25]' : isWorldTime ? 'text-[#0F766E]' : 'text-[#64748B]'
                  }`}
                >
                  {isDiary
                    ? 'Ask in Ink'
                    : isWorldTime
                      ? '8 Countries'
                      : isYourWords
                        ? 'Reader Notes'
                        : 'Bullet Journal'}
                </p>
                <p
                  className={`${
                    isDiary
                      ? 'font-handwritten text-5xl sm:text-6xl font-bold text-[#2B170C]'
                      : 'text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]'
                  } leading-none`}
                >
                  {isDiary
                    ? 'Magic Diary'
                    : isWorldTime
                      ? 'World Time'
                      : isYourWords
                        ? 'Your Words'
                        : 'Portfolio'}
                </p>
                <div className="mt-3 mx-auto max-w-[200px]">
                  {isDiary ? (
                    <AgedInkSwoosh className="w-full h-3.5" />
                  ) : (
                    <HandDrawnSwoosh className="w-full h-3.5" />
                  )}
                </div>
              </div>

              <div
                className={`text-center space-y-1 border-t border-dashed pt-4 relative z-10 ${
                  isDiary
                    ? 'border-[#8B5A2B]/55'
                    : isWorldTime
                      ? 'border-[#5EEAD4]'
                      : 'border-[#7DD3FC]/70'
                }`}
              >
                <p className={`text-sm sm:text-base font-bold ${isDiary ? 'text-[#3B1E0C]' : 'text-[#0F172A]'}`}>
                  {isDiary
                    ? 'Ancient Ink & Whispers'
                    : isWorldTime
                      ? 'Live Capital Clocks & Facts'
                      : isYourWords
                        ? 'Sticky Notes Guestbook'
                        : 'Muhammad Abdullah Hashmi'}
                </p>
                <p
                  className={`font-mono-stamp text-xs font-semibold inline-flex items-center gap-1.5 ${
                    isDiary ? 'text-[#6B3A1B]' : isWorldTime ? 'text-[#0F766E]' : 'text-[#0284C7]'
                  }`}
                >
                  {isDiary && <QuillFeatherIcon className="w-3.5 h-3.5" />}
                  {isDiary
                    ? 'Faded Parchment AI'
                    : isWorldTime
                      ? 'Places I Want to Explore'
                      : isYourWords
                        ? 'Max 200 characters per note'
                        : 'hashmer.dev'}
                </p>
              </div>
            </div>

            {/* Inside Cover Endpaper Face */}
            <div
              className={`flip-leaf-back absolute inset-0 rounded-l-[20px] rounded-r-[4px] overflow-hidden flex flex-col justify-between p-6 sm:p-10 ${
                isDiary
                  ? 'border border-[#8B5A2B]/80 shadow-[-16px_14px_38px_-8px_rgba(72,42,16,0.34)]'
                  : 'border border-[#7DD3FC]/80 shadow-[-16px_14px_38px_-8px_rgba(2,132,199,0.28)]'
              }`}
              style={{
                background: isDiary
                  ? 'linear-gradient(135deg, #E2C799 0%, #EFE0C2 55%, #D7B47B 100%)'
                  : isWorldTime
                    ? 'linear-gradient(135deg, #CCFBF1 0%, #F0FDFA 55%, #E0F2FE 100%)'
                    : 'linear-gradient(135deg, #E0F2FE 0%, #F0F9FF 55%, #FEF9C3 100%)',
              }}
            >
              <div className="paper-grain-overlay" />
              <span
                className={`font-mono-stamp text-xs ${
                  isDiary ? 'text-[#6B3A1B]/85' : isWorldTime ? 'text-[#0F766E]/85' : 'text-[#0284C7]/80'
                }`}
              >
                EX LIBRIS · HASHMER.DEV
              </span>
              <p
                className={`font-handwritten text-2xl sm:text-3xl -rotate-2 self-center ${
                  isDiary ? 'text-[#5C3419]' : isWorldTime ? 'text-[#0F766E]' : 'text-[#0284C7]/90'
                }`}
              >
                {isDiary
                  ? 'Write a question, watch the ink reply'
                  : isWorldTime
                    ? 'Around the world in 8 destinations'
                    : isYourWords
                      ? 'Your thoughts, pinned in ink'
                      : 'Crafted with care in Lahore'}
              </p>
              <span className={`font-mono-stamp text-[11px] ${isDiary ? 'text-[#7C5B3E]' : 'text-[#64748B]'}`}>
                {paddedTotal} {totalPages === 1 ? (isDiary ? 'LEAF' : 'PAGE') : isDiary ? 'LEAVES' : 'PAGES'}
              </span>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
