import React from 'react';
import { FountainPenIcon, HandDrawnSwoosh } from './Icons';

export type BookId = 'portfolio' | 'your-words';

interface BookshelfStageProps {
  pullingBook: BookId | null;
  onPickPortfolio: () => void;
  onPickYourWords: () => void;
}

export const BookshelfStage: React.FC<BookshelfStageProps> = ({
  pullingBook,
  onPickPortfolio,
  onPickYourWords,
}) => {
  const isPullingAny = pullingBook !== null;
  const isPullingPortfolio = pullingBook === 'portfolio';
  const isPullingYourWords = pullingBook === 'your-words';

  return (
    <div className="desk-backdrop h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center px-3 sm:px-6 py-4 select-none">
      {/* Subtle top studio wordmark */}
      <div
        className={`mb-5 sm:mb-9 text-center transition-opacity duration-500 ${
          isPullingAny ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF5]/85 border border-[#7DD3FC]/70 shadow-sm">
          <FountainPenIcon className="w-3.5 h-3.5 text-[#0284C7]" />
          <span className="font-mono-stamp text-xs font-bold text-[#0F172A] tracking-tight">
            hashmer.dev
          </span>
        </div>
      </div>

      {/* 3D Bookshelf Scene */}
      <div className="bookshelf-perspective relative flex flex-col items-center justify-center w-full max-w-[680px]">
        {/* Two Books Resting on Shelf */}
        <div className="relative z-20 flex items-end justify-center gap-4 sm:gap-12">
          {/* BOOK 1: PORTFOLIO */}
          <button
            type="button"
            onClick={onPickPortfolio}
            disabled={isPullingAny}
            aria-label="Open Portfolio Book"
            className={`group relative focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0284C7]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
              isPullingPortfolio
                ? 'animate-book-popout pointer-events-none z-30'
                : isPullingYourWords
                  ? 'opacity-0 translate-y-4 pointer-events-none'
                  : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99]'
            }`}
            style={!isPullingPortfolio ? { transform: 'rotateY(-13deg)' } : undefined}
          >
            <div className="book-3d-object relative w-[142px] h-[206px] sm:w-[230px] sm:h-[325px]">
              {/* Stacked Paper Thickness along Right Fore-edge */}
              <div
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2.5 sm:w-3.5 rounded-r-sm border-y border-r border-[#CBD5E1]/80"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #FFFDF5 0px, #FFFDF5 2px, #E2E8F0 2px, #E2E8F0 3px)',
                  boxShadow: 'inset 2px 0 4px rgba(15, 23, 42, 0.08)',
                }}
              />

              {/* Hardcover Front Face */}
              <div className="relative w-full h-full rounded-l-[6px] rounded-r-[14px] sm:rounded-r-[18px] bg-gradient-to-br from-[#FFFDF5] via-[#FEF9C3] to-[#FEF08A]/75 border-2 border-[#7DD3FC] shadow-[0_18px_36px_-10px_rgba(2,132,199,0.28)] overflow-hidden flex">
                <div className="paper-grain-overlay" aria-hidden="true" />

                {/* Left Sky-Blue Bookbinding Cloth Spine */}
                <div
                  aria-hidden="true"
                  className="w-4 sm:w-7 shrink-0 h-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] border-r border-[#075985]/40 relative flex flex-col justify-between py-4 sm:py-5 items-center"
                >
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/40" />
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/40" />
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/40" />
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/40" />
                </div>

                {/* Cover Face Content */}
                <div className="paper-dot-grid flex-1 p-2.5 sm:p-5 flex flex-col justify-between relative min-w-0">
                  <div
                    aria-hidden="true"
                    className="absolute -top-1 right-3 sm:right-5 w-10 sm:w-14 h-3 sm:h-4 washi-tape-sky rotate-3 rounded-sm"
                  />

                  <div className="flex items-center justify-between pt-0.5 sm:pt-1">
                    <span className="font-mono-stamp text-[8px] sm:text-[10px] font-bold tracking-widest uppercase text-[#0284C7]">
                      2026
                    </span>
                    <FountainPenIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#0284C7]" />
                  </div>

                  {/* Central Framed Cover Plaque: PORTFOLIO */}
                  <div className="my-auto rounded-lg sm:rounded-xl bg-[#FFFDF5]/95 border border-[#7DD3FC] px-2 py-3 sm:px-4 sm:py-5 shadow-[0_6px_16px_-6px_rgba(2,132,199,0.18)] text-center">
                    <p className="font-mono-stamp text-[7px] sm:text-[10px] font-semibold tracking-widest uppercase text-[#64748B] mb-0.5 sm:mb-1">
                      Journal
                    </p>
                    <h2 className="text-base sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-none">
                      Portfolio
                    </h2>
                    <div className="mt-1 sm:mt-2 mx-auto max-w-[80px] sm:max-w-[130px]">
                      <HandDrawnSwoosh className="w-full h-1.5 sm:h-2.5" />
                    </div>
                    <p className="mt-1.5 sm:mt-2.5 font-handwritten text-xs sm:text-lg text-[#0284C7]">
                      Open book ↗
                    </p>
                  </div>

                  <div className="text-center space-y-0.5 border-t border-dashed border-[#7DD3FC]/70 pt-1.5 sm:pt-2.5">
                    <p className="text-[9px] sm:text-xs font-bold text-[#0F172A] truncate">
                      Abdullah Hashmi
                    </p>
                    <p className="font-mono-stamp text-[8px] sm:text-[10px] text-[#0284C7] font-semibold">
                      hashmer.dev
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Shadow on Shelf */}
            <div
              aria-hidden="true"
              className={`mx-auto mt-1 h-2.5 sm:h-3 w-[86%] rounded-full bg-[#0F172A]/20 blur-md transition-all duration-300 ${
                isPullingAny ? 'opacity-0 scale-75' : 'group-hover:scale-90 group-hover:opacity-60'
              }`}
            />
          </button>

          {/* BOOK 2: YOUR WORDS */}
          <button
            type="button"
            onClick={onPickYourWords}
            disabled={isPullingAny}
            aria-label="Open Your Words Book"
            className={`group relative focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0284C7]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
              isPullingYourWords
                ? 'animate-book-popout pointer-events-none z-30'
                : isPullingPortfolio
                  ? 'opacity-0 translate-y-4 pointer-events-none'
                  : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99]'
            }`}
            style={!isPullingYourWords ? { transform: 'rotateY(-13deg)' } : undefined}
          >
            <div className="book-3d-object relative w-[142px] h-[206px] sm:w-[230px] sm:h-[325px]">
              {/* Stacked Paper Thickness along Right Fore-edge */}
              <div
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2.5 sm:w-3.5 rounded-r-sm border-y border-r border-[#CBD5E1]/80"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #FFFDF5 0px, #FFFDF5 2px, #CBD5E1 2px, #CBD5E1 3px)',
                  boxShadow: 'inset 2px 0 4px rgba(15, 23, 42, 0.08)',
                }}
              />

              {/* Hardcover Front Face (Sky-Blue Edition) */}
              <div className="relative w-full h-full rounded-l-[6px] rounded-r-[14px] sm:rounded-r-[18px] bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]/80 border-2 border-[#0284C7]/60 shadow-[0_18px_36px_-10px_rgba(2,132,199,0.28)] overflow-hidden flex">
                <div className="paper-grain-overlay" aria-hidden="true" />

                {/* Left Butter-Yellow & Gold Bookbinding Cloth Spine */}
                <div
                  aria-hidden="true"
                  className="w-4 sm:w-7 shrink-0 h-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] border-r border-[#B45309]/40 relative flex flex-col justify-between py-4 sm:py-5 items-center"
                >
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/55" />
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/55" />
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/55" />
                  <span className="w-2.5 sm:w-3.5 h-0.5 rounded-full bg-white/55" />
                </div>

                {/* Cover Face Content */}
                <div className="paper-dot-grid flex-1 p-2.5 sm:p-5 flex flex-col justify-between relative min-w-0">
                  <div
                    aria-hidden="true"
                    className="absolute -top-1 right-3 sm:right-5 w-10 sm:w-14 h-3 sm:h-4 washi-tape-yellow -rotate-2 rounded-sm"
                  />

                  <div className="flex items-center justify-between pt-0.5 sm:pt-1">
                    <span className="font-mono-stamp text-[8px] sm:text-[10px] font-bold tracking-widest uppercase text-[#0284C7]">
                      GUESTBOOK
                    </span>
                    <FountainPenIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#0284C7]" />
                  </div>

                  {/* Central Framed Cover Plaque: YOUR WORDS */}
                  <div className="my-auto rounded-lg sm:rounded-xl bg-[#FEF9C3] border border-[#7DD3FC] px-2 py-3 sm:px-4 sm:py-5 shadow-[0_8px_18px_-6px_rgba(217,179,80,0.35)] text-center">
                    <p className="font-mono-stamp text-[7px] sm:text-[10px] font-semibold tracking-widest uppercase text-[#0284C7] mb-0.5 sm:mb-1">
                      Reader Notes
                    </p>
                    <h2 className="text-base sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                      Your Words
                    </h2>
                    <div className="mt-1 sm:mt-2 mx-auto max-w-[80px] sm:max-w-[130px]">
                      <HandDrawnSwoosh className="w-full h-1.5 sm:h-2.5" />
                    </div>
                    <p className="mt-1.5 sm:mt-2.5 font-handwritten text-xs sm:text-lg text-[#0284C7]">
                      Open book ↗
                    </p>
                  </div>

                  <div className="text-center space-y-0.5 border-t border-dashed border-[#7DD3FC]/70 pt-1.5 sm:pt-2.5">
                    <p className="text-[9px] sm:text-xs font-bold text-[#0F172A] truncate">
                      Sticky Notes
                    </p>
                    <p className="font-mono-stamp text-[8px] sm:text-[10px] text-[#0284C7] font-semibold">
                      Max 200 chars
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Shadow on Shelf */}
            <div
              aria-hidden="true"
              className={`mx-auto mt-1 h-2.5 sm:h-3 w-[86%] rounded-full bg-[#0F172A]/20 blur-md transition-all duration-300 ${
                isPullingAny ? 'opacity-0 scale-75' : 'group-hover:scale-90 group-hover:opacity-60'
              }`}
            />
          </button>
        </div>

        {/* Sunlit Wooden Bookshelf Plank */}
        <div
          aria-hidden="true"
          className={`relative z-10 w-full max-w-[350px] sm:max-w-[640px] -mt-2 ${
            isPullingAny ? 'animate-shelf-recede' : ''
          }`}
        >
          {/* Shelf Top Surface */}
          <div
            className="h-4 sm:h-5 w-full rounded-t-md border-t border-x border-[#D9B36C]/70"
            style={{
              background: 'linear-gradient(180deg, #FBF0D9 0%, #EED5A5 100%)',
            }}
          />
          {/* Shelf Front Edge / Lip */}
          <div
            className="h-5 sm:h-6 w-full rounded-b-lg border border-[#C69C53]/60 shadow-[0_18px_32px_-8px_rgba(120,80,20,0.28)]"
            style={{
              background: 'linear-gradient(180deg, #E2BE7D 0%, #CFA259 100%)',
            }}
          />
          {/* Minimalist Shelf Brackets */}
          <div className="flex justify-between px-8 sm:px-16">
            <div className="w-3.5 sm:w-4 h-6 sm:h-8 bg-gradient-to-b from-[#B6883F] to-[#8C6427] rounded-b-md shadow-md opacity-85" />
            <div className="w-3.5 sm:w-4 h-6 sm:h-8 bg-gradient-to-b from-[#B6883F] to-[#8C6427] rounded-b-md shadow-md opacity-85" />
          </div>
        </div>
      </div>

      {/* Helper Prompt Below Shelf */}
      <p
        className={`mt-5 sm:mt-8 font-handwritten text-lg sm:text-2xl text-[#0284C7] text-center transition-opacity duration-300 ${
          isPullingAny ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Pick a book off the shelf to open &amp; read it
      </p>
    </div>
  );
};
