import React from 'react';
import {
  AgedInkSwoosh,
  FountainPenIcon,
  HandDrawnSwoosh,
  QuillFeatherIcon,
  SparkleSigilIcon,
} from './Icons';

export type BookId = 'portfolio' | 'your-words' | 'diary';

interface BookshelfStageProps {
  pullingBook: BookId | null;
  onPickPortfolio: () => void;
  onPickYourWords: () => void;
  onPickDiary: () => void;
}

export const BookshelfStage: React.FC<BookshelfStageProps> = ({
  pullingBook,
  onPickPortfolio,
  onPickYourWords,
  onPickDiary,
}) => {
  const isPullingAny = pullingBook !== null;
  const isPullingPortfolio = pullingBook === 'portfolio';
  const isPullingYourWords = pullingBook === 'your-words';
  const isPullingDiary = pullingBook === 'diary';

  return (
    <div className="desk-backdrop h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center px-3 sm:px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,calc(env(safe-area-inset-bottom)+0.75rem))] select-none">
      {/* Subtle top studio wordmark */}
      <div
        className={`mb-5 sm:mb-9 text-center transition-opacity duration-500 ${
          isPullingAny ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF5]/85 border border-[#7DD3FC]/70 shadow-sm">
          <FountainPenIcon className="w-3.5 h-3.5 text-[#0284C7]" />
          <span className="font-mono-stamp text-xs font-bold text-[#0F172A] tracking-tight">
            Abdullah loves zara
          </span>
        </div>
      </div>

      {/* 3D Bookshelf Scene */}
      <div className="bookshelf-perspective relative flex flex-col items-center justify-center w-full max-w-[820px]">
        {/* Three Books Resting on Shelf — padded right so stacked paper fore-edge never collides with neighbor */}
        <div className="relative z-20 flex items-end justify-center gap-3 sm:gap-8 md:gap-11 px-1">
          {/* BOOK 1: PORTFOLIO */}
          <button
            type="button"
            onClick={onPickPortfolio}
            disabled={isPullingAny}
            aria-label="Open Portfolio Book"
            className={`group relative pr-2 sm:pr-3 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0284C7]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
              isPullingPortfolio
                ? 'animate-book-popout pointer-events-none z-30'
                : isPullingAny
                  ? 'opacity-0 translate-y-4 pointer-events-none'
                  : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99] sm:[transform:rotateY(-8deg)]'
            }`}
          >
            <div className="book-3d-object relative w-[88px] h-[142px] sm:w-[152px] sm:h-[232px] md:w-[192px] md:h-[286px]">
              {/* Stacked Paper Thickness along Right Fore-edge */}
              <div
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2 sm:w-2.5 rounded-r-sm border-y border-r border-[#CBD5E1]/80"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #FFFDF5 0px, #FFFDF5 2px, #E2E8F0 2px, #E2E8F0 3px)',
                  boxShadow: 'inset 2px 0 4px rgba(15, 23, 42, 0.08)',
                }}
              />

              {/* Hardcover Front Face */}
              <div className="relative w-full h-full rounded-l-[5px] rounded-r-[11px] sm:rounded-r-[16px] bg-gradient-to-br from-[#FFFDF5] via-[#FEF9C3] to-[#FEF08A]/75 border-2 border-[#7DD3FC] shadow-[0_16px_32px_-10px_rgba(2,132,199,0.28)] overflow-hidden flex">
                <div className="paper-grain-overlay" aria-hidden="true" />

                {/* Left Sky-Blue Bookbinding Cloth Spine */}
                <div
                  aria-hidden="true"
                  className="w-2.5 sm:w-5 md:w-6 shrink-0 h-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] border-r border-[#075985]/40 relative flex flex-col justify-between py-3 sm:py-5 items-center"
                >
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/40" />
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/40" />
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/40" />
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/40" />
                </div>

                {/* Cover Face Content */}
                <div className="paper-dot-grid flex-1 p-1.5 sm:p-3.5 md:p-4 flex flex-col justify-between relative min-w-0">
                  <div
                    aria-hidden="true"
                    className="absolute -top-1 right-1.5 sm:right-4 w-6 sm:w-11 h-2 sm:h-3.5 washi-tape-sky rotate-3 rounded-sm"
                  />

                  <div className="flex items-center justify-between pt-0.5 sm:pt-1">
                    <span className="font-mono-stamp text-[6.5px] sm:text-[9px] md:text-[10px] font-bold tracking-widest uppercase text-[#0284C7]">
                      2026
                    </span>
                    <FountainPenIcon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0284C7]" />
                  </div>

                  {/* Central Framed Cover Plaque: PORTFOLIO */}
                  <div className="my-auto rounded-md sm:rounded-xl bg-[#FFFDF5]/95 border border-[#7DD3FC] px-1 py-1.5 sm:px-2.5 sm:py-3.5 md:px-3 md:py-4 shadow-[0_6px_16px_-6px_rgba(2,132,199,0.18)] text-center">
                    <p className="font-mono-stamp text-[5.5px] sm:text-[8px] md:text-[9px] font-semibold tracking-widest uppercase text-[#64748B] mb-0.5">
                      Journal
                    </p>
                    <h2 className="text-[11px] sm:text-lg md:text-2xl font-extrabold tracking-tight text-[#0F172A] leading-none">
                      Portfolio
                    </h2>
                    <div className="mt-1 sm:mt-1.5 mx-auto max-w-[48px] sm:max-w-[90px] md:max-w-[110px]">
                      <HandDrawnSwoosh className="w-full h-1 sm:h-2" />
                    </div>
                    <p className="mt-1 sm:mt-2 font-handwritten text-[9px] sm:text-sm md:text-base text-[#0284C7]">
                      Open ↗
                    </p>
                  </div>

                  <div className="text-center space-y-0.5 border-t border-dashed border-[#7DD3FC]/70 pt-1 sm:pt-2">
                    <p className="text-[7.5px] sm:text-[10px] md:text-[11px] font-bold text-[#0F172A] truncate">
                      Abdullah
                    </p>
                    <p className="font-mono-stamp text-[6px] sm:text-[8.5px] md:text-[9px] text-[#0284C7] font-semibold truncate">
                      hashmer.dev
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Shadow on Shelf */}
            <div
              aria-hidden="true"
              className={`mx-auto mt-1 h-2 sm:h-3 w-[86%] rounded-full bg-[#0F172A]/20 blur-md transition-all duration-300 ${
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
            className={`group relative pr-2 sm:pr-3 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0284C7]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
              isPullingYourWords
                ? 'animate-book-popout pointer-events-none z-30'
                : isPullingAny
                  ? 'opacity-0 translate-y-4 pointer-events-none'
                  : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99] sm:[transform:rotateY(-8deg)]'
            }`}
          >
            <div className="book-3d-object relative w-[88px] h-[142px] sm:w-[152px] sm:h-[232px] md:w-[192px] md:h-[286px]">
              {/* Stacked Paper Thickness along Right Fore-edge */}
              <div
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2 sm:w-2.5 rounded-r-sm border-y border-r border-[#CBD5E1]/80"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #FFFDF5 0px, #FFFDF5 2px, #CBD5E1 2px, #CBD5E1 3px)',
                  boxShadow: 'inset 2px 0 4px rgba(15, 23, 42, 0.08)',
                }}
              />

              {/* Hardcover Front Face (Sky-Blue Edition) */}
              <div className="relative w-full h-full rounded-l-[5px] rounded-r-[11px] sm:rounded-r-[16px] bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]/80 border-2 border-[#0284C7]/60 shadow-[0_16px_32px_-10px_rgba(2,132,199,0.28)] overflow-hidden flex">
                <div className="paper-grain-overlay" aria-hidden="true" />

                {/* Left Butter-Yellow & Gold Bookbinding Cloth Spine */}
                <div
                  aria-hidden="true"
                  className="w-2.5 sm:w-5 md:w-6 shrink-0 h-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] border-r border-[#B45309]/40 relative flex flex-col justify-between py-3 sm:py-5 items-center"
                >
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/55" />
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/55" />
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/55" />
                  <span className="w-1.5 sm:w-3 h-0.5 rounded-full bg-white/55" />
                </div>

                {/* Cover Face Content */}
                <div className="paper-dot-grid flex-1 p-1.5 sm:p-3.5 md:p-4 flex flex-col justify-between relative min-w-0">
                  <div
                    aria-hidden="true"
                    className="absolute -top-1 right-1.5 sm:right-4 w-6 sm:w-11 h-2 sm:h-3.5 washi-tape-yellow -rotate-2 rounded-sm"
                  />

                  <div className="flex items-center justify-between pt-0.5 sm:pt-1">
                    <span className="font-mono-stamp text-[6px] sm:text-[8.5px] md:text-[9px] font-bold tracking-widest uppercase text-[#0284C7]">
                      NOTES
                    </span>
                    <FountainPenIcon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0284C7]" />
                  </div>

                  {/* Central Framed Cover Plaque: YOUR WORDS */}
                  <div className="my-auto rounded-md sm:rounded-xl bg-[#FEF9C3] border border-[#7DD3FC] px-1 py-1.5 sm:px-2.5 sm:py-3.5 md:px-3 md:py-4 shadow-[0_8px_18px_-6px_rgba(217,179,80,0.35)] text-center">
                    <p className="font-mono-stamp text-[5.5px] sm:text-[8px] md:text-[9px] font-semibold tracking-widest uppercase text-[#0284C7] mb-0.5">
                      Guestbook
                    </p>
                    <h2 className="text-[10.5px] sm:text-lg md:text-2xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                      Your Words
                    </h2>
                    <div className="mt-1 sm:mt-1.5 mx-auto max-w-[48px] sm:max-w-[90px] md:max-w-[110px]">
                      <HandDrawnSwoosh className="w-full h-1 sm:h-2" />
                    </div>
                    <p className="mt-1 sm:mt-2 font-handwritten text-[9px] sm:text-sm md:text-base text-[#0284C7]">
                      Open ↗
                    </p>
                  </div>

                  <div className="text-center space-y-0.5 border-t border-dashed border-[#7DD3FC]/70 pt-1 sm:pt-2">
                    <p className="text-[7.5px] sm:text-[10px] md:text-[11px] font-bold text-[#0F172A] truncate">
                      Sticky Notes
                    </p>
                    <p className="font-mono-stamp text-[6px] sm:text-[8.5px] md:text-[9px] text-[#0284C7] font-semibold truncate">
                      Max 200 chars
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Shadow on Shelf */}
            <div
              aria-hidden="true"
              className={`mx-auto mt-1 h-2 sm:h-3 w-[86%] rounded-full bg-[#0F172A]/20 blur-md transition-all duration-300 ${
                isPullingAny ? 'opacity-0 scale-75' : 'group-hover:scale-90 group-hover:opacity-60'
              }`}
            />
          </button>

          {/* BOOK 3: OLD MAGICAL DIARY (AI CHATBOT) */}
          <button
            type="button"
            onClick={onPickDiary}
            disabled={isPullingAny}
            aria-label="Open Magic Diary AI Book"
            className={`group relative pr-2 sm:pr-3 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#92400E]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
              isPullingDiary
                ? 'animate-book-popout pointer-events-none z-30'
                : isPullingAny
                  ? 'opacity-0 translate-y-4 pointer-events-none'
                  : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99] sm:[transform:rotateY(-8deg)]'
            }`}
          >
            <div className="book-3d-object relative w-[88px] h-[142px] sm:w-[152px] sm:h-[232px] md:w-[192px] md:h-[286px]">
              {/* Aged Torn Fore-edge Paper Thickness */}
              <div
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2 sm:w-2.5 rounded-r-sm border-y border-r border-[#8B6239]/70"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, #EFE0C1 0px, #EFE0C1 2px, #B8925C 2px, #B8925C 3px)',
                  boxShadow: 'inset 2px 0 5px rgba(72, 42, 16, 0.25)',
                }}
              />

              {/* Weathered Leather & Faded Parchment Hardcover */}
              <div className="relative w-full h-full rounded-l-[5px] rounded-r-[11px] sm:rounded-r-[16px] bg-gradient-to-br from-[#EFE0C2] via-[#E3C89A] to-[#CEA971] border-2 border-[#7C4D25] shadow-[0_16px_32px_-10px_rgba(72,42,16,0.38)] overflow-hidden flex">
                <div className="paper-grain-overlay" aria-hidden="true" />

                {/* Left Antique Chestnut Leather Spine with Brass Bands */}
                <div
                  aria-hidden="true"
                  className="w-2.5 sm:w-5 md:w-6 shrink-0 h-full bg-gradient-to-r from-[#452410] via-[#6B3A1B] to-[#8B532B] border-r border-[#3B1E0C] relative flex flex-col justify-between py-3 sm:py-5 items-center"
                >
                  <span className="w-1.5 sm:w-3.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                  <span className="w-1.5 sm:w-3.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                  <span className="w-1.5 sm:w-3.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                  <span className="w-1.5 sm:w-3.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                </div>

                {/* Faded Aged Cover Content */}
                <div
                  className="flex-1 p-1.5 sm:p-3.5 md:p-4 flex flex-col justify-between relative min-w-0"
                  style={{
                    boxShadow: 'inset 0 0 24px rgba(92, 54, 22, 0.24)',
                  }}
                >
                  {/* Antique Tarnished Brass Corner Clasps */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-b-2 border-l-2 border-[#9A6B32]/60 rounded-bl-md bg-[#C89B54]/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-t-2 border-l-2 border-[#9A6B32]/60 rounded-tl-md bg-[#C89B54]/25"
                  />

                  <div className="flex items-center justify-between pt-0.5 sm:pt-1">
                    <span className="font-mono-stamp text-[6px] sm:text-[8.5px] md:text-[9px] font-bold tracking-widest uppercase text-[#6B3A1B]">
                      ARCANE
                    </span>
                    <SparkleSigilIcon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#7C4D25]" />
                  </div>

                  {/* Central Aged Parchment Plaque: MAGIC DIARY */}
                  <div className="my-auto rounded-md sm:rounded-xl bg-[#F6EAD2]/90 border border-dashed border-[#8B5A2B]/80 px-1 py-1.5 sm:px-2.5 sm:py-3.5 md:px-3 md:py-4 shadow-[0_6px_16px_-6px_rgba(72,42,16,0.28)] text-center">
                    <p className="font-mono-stamp text-[5.5px] sm:text-[8px] md:text-[9px] font-semibold tracking-widest uppercase text-[#7C4D25] mb-0.5">
                      Ask in Ink
                    </p>
                    <h2 className="font-handwritten text-[15px] sm:text-2xl md:text-3xl font-bold tracking-tight text-[#2B170C] leading-none">
                      Magic Diary
                    </h2>
                    <div className="mt-1 sm:mt-1.5 mx-auto max-w-[48px] sm:max-w-[90px] md:max-w-[110px]">
                      <AgedInkSwoosh className="w-full h-1 sm:h-2" />
                    </div>
                    <p className="mt-1 sm:mt-2 font-handwritten text-[9px] sm:text-sm md:text-base text-[#7C4D25]">
                      Whisper ↗
                    </p>
                  </div>

                  <div className="text-center space-y-0.5 border-t border-dashed border-[#8B5A2B]/55 pt-1 sm:pt-2">
                    <p className="text-[7.5px] sm:text-[10px] md:text-[11px] font-bold text-[#3B1E0C] truncate">
                      Old Parchment
                    </p>
                    <p className="font-mono-stamp text-[6px] sm:text-[8.5px] md:text-[9px] text-[#7C4D25] font-semibold truncate inline-flex items-center justify-center gap-1">
                      <QuillFeatherIcon className="w-2.5 h-2.5 hidden sm:inline" />
                      AI Diary
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Shadow on Shelf */}
            <div
              aria-hidden="true"
              className={`mx-auto mt-1 h-2 sm:h-3 w-[86%] rounded-full bg-[#3B1E0C]/25 blur-md transition-all duration-300 ${
                isPullingAny ? 'opacity-0 scale-75' : 'group-hover:scale-90 group-hover:opacity-60'
              }`}
            />
          </button>
        </div>

        {/* Sunlit Wooden Bookshelf Plank */}
        <div
          aria-hidden="true"
          className={`relative z-10 w-[96%] max-w-[352px] sm:max-w-[600px] md:max-w-[770px] -mt-2 ${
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
          <div className="flex justify-between px-8 sm:px-20">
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
