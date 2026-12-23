import React from 'react';
import { PROJECT_SCROLLS } from '../data/projectScrollsData';
import {
  AgedInkSwoosh,
  ClockTimeIcon,
  FountainPenIcon,
  HandDrawnSwoosh,
  QuillFeatherIcon,
  ScrollRollIcon,
  SparkleSigilIcon,
  WorldPinIcon,
} from './Icons';

export type BookId = 'portfolio' | 'your-words' | 'diary' | 'world-time' | 'scrolls';

interface BookshelfStageProps {
  pullingBook: BookId | null;
  pullingScrollIndex?: number | null;
  onPickPortfolio: () => void;
  onPickYourWords: () => void;
  onPickDiary: () => void;
  onPickWorldTime: () => void;
  onPickScroll: (scrollIndex: number) => void;
}

export const BookshelfStage: React.FC<BookshelfStageProps> = ({
  pullingBook,
  pullingScrollIndex = null,
  onPickPortfolio,
  onPickYourWords,
  onPickDiary,
  onPickWorldTime,
  onPickScroll,
}) => {
  const isPullingAny = pullingBook !== null;
  const isPullingPortfolio = pullingBook === 'portfolio';
  const isPullingYourWords = pullingBook === 'your-words';
  const isPullingDiary = pullingBook === 'diary';
  const isPullingWorldTime = pullingBook === 'world-time';
  const isPullingScrolls = pullingBook === 'scrolls';

  const hideTopPairOnMobile = isPullingDiary || isPullingWorldTime || isPullingScrolls;
  const hideBottomPairOnMobile = isPullingPortfolio || isPullingYourWords || isPullingScrolls;
  const hideBookshelfOnDesktop = isPullingScrolls;

  return (
    <div className="desk-backdrop h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-center px-3 sm:px-6 pt-[max(0.6rem,env(safe-area-inset-top))] pb-[max(1.1rem,calc(env(safe-area-inset-bottom)+0.65rem))] select-none">
      {/* Subtle top studio wordmark */}
      <div
        className={`mb-2.5 sm:mb-6 text-center transition-opacity duration-500 ${
          isPullingAny ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF5]/85 border border-[#7DD3FC]/70 shadow-sm">
          <FountainPenIcon className="w-3.5 h-3.5 text-[#0284C7]" />
          <span className="font-mono-stamp text-xs font-bold text-[#0F172A] tracking-tight">
            Abdullah hashmi's portfolio
          </span>
        </div>
      </div>

      {/* 3D Bookshelf Scene */}
      <div
        className={`bookshelf-perspective relative flex flex-col items-center justify-center w-full max-w-[920px] transition-opacity duration-300 ${
          hideBookshelfOnDesktop ? 'opacity-0 pointer-events-none' : ''
        }`}
      >
        <div className="relative z-20 flex flex-col sm:flex-row items-center sm:items-end justify-center gap-2.5 sm:gap-4 md:gap-7 lg:gap-9 w-full">
          {/* TOP PAIR (Mobile Row 1 / Desktop Left 2): Portfolio + Your Words */}
          <div
            className={`flex flex-col items-center w-full sm:w-auto transition-opacity duration-300 ${
              hideTopPairOnMobile ? 'sm:opacity-100 opacity-0 pointer-events-none' : ''
            }`}
          >
            <div className="relative z-20 flex items-end justify-center gap-5 sm:gap-4 md:gap-7 lg:gap-9">
              {/* BOOK 1: PORTFOLIO */}
              <button
                type="button"
                onClick={onPickPortfolio}
                disabled={isPullingAny}
                aria-label="Open Portfolio Book"
                className={`group relative pr-2 sm:pr-2.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0284C7]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
                  isPullingPortfolio
                    ? 'animate-book-popout pointer-events-none z-30'
                    : isPullingAny
                      ? 'opacity-0 translate-y-4 pointer-events-none'
                      : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99] sm:[transform:rotateY(-8deg)]'
                }`}
              >
                <div className="book-3d-object relative w-[98px] h-[132px] sm:w-[126px] sm:h-[192px] md:w-[154px] md:h-[228px] lg:w-[174px] lg:h-[252px]">
                  <div
                    aria-hidden="true"
                    className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2 sm:w-2.5 rounded-r-sm border-y border-r border-[#CBD5E1]/80"
                    style={{
                      background:
                        'repeating-linear-gradient(90deg, #FFFDF5 0px, #FFFDF5 2px, #E2E8F0 2px, #E2E8F0 3px)',
                      boxShadow: 'inset 2px 0 4px rgba(15, 23, 42, 0.08)',
                    }}
                  />

                  <div className="relative w-full h-full rounded-l-[5px] rounded-r-[11px] sm:rounded-r-[15px] bg-gradient-to-br from-[#FFFDF5] via-[#FEF9C3] to-[#FEF08A]/75 border-2 border-[#7DD3FC] shadow-[0_14px_28px_-10px_rgba(2,132,199,0.28)] overflow-hidden flex">
                    <div className="paper-grain-overlay" aria-hidden="true" />

                    <div
                      aria-hidden="true"
                      className="w-2.5 sm:w-4 md:w-5 shrink-0 h-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] border-r border-[#075985]/40 relative flex flex-col justify-between py-2.5 sm:py-4 items-center"
                    >
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/40" />
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/40" />
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/40" />
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/40" />
                    </div>

                    <div className="paper-dot-grid flex-1 p-1.5 sm:p-2.5 md:p-3.5 flex flex-col justify-between relative min-w-0">
                      <div
                        aria-hidden="true"
                        className="absolute -top-1 right-2 sm:right-3 w-6 sm:w-9 h-2 sm:h-3 washi-tape-sky rotate-3 rounded-sm"
                      />

                      <div className="flex items-center justify-between pt-0.5">
                        <span className="font-mono-stamp text-[6.5px] sm:text-[8px] md:text-[9px] font-bold tracking-widest uppercase text-[#0284C7]">
                          2026
                        </span>
                        <FountainPenIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#0284C7]" />
                      </div>

                      <div className="my-auto rounded-md sm:rounded-xl bg-[#FFFDF5]/95 border border-[#7DD3FC] px-1 py-1 sm:px-2 sm:py-3 shadow-[0_6px_14px_-6px_rgba(2,132,199,0.18)] text-center">
                        <p className="font-mono-stamp text-[5.5px] sm:text-[7.5px] md:text-[8.5px] font-semibold tracking-widest uppercase text-[#64748B] mb-0.5">
                          Journal
                        </p>
                        <h2 className="text-[11px] sm:text-base md:text-xl font-extrabold tracking-tight text-[#0F172A] leading-none">
                          Portfolio
                        </h2>
                        <div className="mt-1 sm:mt-1.5 mx-auto max-w-[46px] sm:max-w-[78px] md:max-w-[96px]">
                          <HandDrawnSwoosh className="w-full h-1 sm:h-1.5" />
                        </div>
                        <p className="mt-0.5 sm:mt-1.5 font-handwritten text-[9px] sm:text-sm text-[#0284C7]">
                          Open ↗
                        </p>
                      </div>

                      <div className="text-center space-y-0.5 border-t border-dashed border-[#7DD3FC]/70 pt-0.5 sm:pt-1">
                        <p className="text-[7.5px] sm:text-[9.5px] md:text-[10.5px] font-bold text-[#0F172A] truncate">
                          Abdullah
                        </p>
                        <p className="font-mono-stamp text-[6px] sm:text-[7.5px] md:text-[8.5px] text-[#0284C7] font-semibold truncate">
                          hashmer.dev
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className={`mx-auto mt-1 h-1.5 sm:h-2.5 w-[86%] rounded-full bg-[#0F172A]/20 blur-md transition-all duration-300 ${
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
                className={`group relative pr-2 sm:pr-2.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0284C7]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
                  isPullingYourWords
                    ? 'animate-book-popout pointer-events-none z-30'
                    : isPullingAny
                      ? 'opacity-0 translate-y-4 pointer-events-none'
                      : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99] sm:[transform:rotateY(-8deg)]'
                }`}
              >
                <div className="book-3d-object relative w-[98px] h-[132px] sm:w-[126px] sm:h-[192px] md:w-[154px] md:h-[228px] lg:w-[174px] lg:h-[252px]">
                  <div
                    aria-hidden="true"
                    className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2 sm:w-2.5 rounded-r-sm border-y border-r border-[#CBD5E1]/80"
                    style={{
                      background:
                        'repeating-linear-gradient(90deg, #FFFDF5 0px, #FFFDF5 2px, #CBD5E1 2px, #CBD5E1 3px)',
                      boxShadow: 'inset 2px 0 4px rgba(15, 23, 42, 0.08)',
                    }}
                  />

                  <div className="relative w-full h-full rounded-l-[5px] rounded-r-[11px] sm:rounded-r-[15px] bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]/80 border-2 border-[#0284C7]/60 shadow-[0_14px_28px_-10px_rgba(2,132,199,0.28)] overflow-hidden flex">
                    <div className="paper-grain-overlay" aria-hidden="true" />

                    <div
                      aria-hidden="true"
                      className="w-2.5 sm:w-4 md:w-5 shrink-0 h-full bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] border-r border-[#B45309]/40 relative flex flex-col justify-between py-2.5 sm:py-4 items-center"
                    >
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/55" />
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/55" />
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/55" />
                      <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-white/55" />
                    </div>

                    <div className="paper-dot-grid flex-1 p-1.5 sm:p-2.5 md:p-3.5 flex flex-col justify-between relative min-w-0">
                      <div
                        aria-hidden="true"
                        className="absolute -top-1 right-2 sm:right-3 w-6 sm:w-9 h-2 sm:h-3 washi-tape-yellow -rotate-2 rounded-sm"
                      />

                      <div className="flex items-center justify-between pt-0.5">
                        <span className="font-mono-stamp text-[6px] sm:text-[7.5px] md:text-[8.5px] font-bold tracking-widest uppercase text-[#0284C7]">
                          NOTES
                        </span>
                        <FountainPenIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#0284C7]" />
                      </div>

                      <div className="my-auto rounded-md sm:rounded-xl bg-[#FEF9C3] border border-[#7DD3FC] px-1 py-1 sm:px-2 sm:py-3 shadow-[0_8px_16px_-6px_rgba(217,179,80,0.35)] text-center">
                        <p className="font-mono-stamp text-[5.5px] sm:text-[7.5px] md:text-[8.5px] font-semibold tracking-widest uppercase text-[#0284C7] mb-0.5">
                          Guestbook
                        </p>
                        <h2 className="text-[10.5px] sm:text-[15px] md:text-xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                          Your Words
                        </h2>
                        <div className="mt-1 sm:mt-1.5 mx-auto max-w-[46px] sm:max-w-[78px] md:max-w-[96px]">
                          <HandDrawnSwoosh className="w-full h-1 sm:h-1.5" />
                        </div>
                        <p className="mt-0.5 sm:mt-1.5 font-handwritten text-[9px] sm:text-sm text-[#0284C7]">
                          Open ↗
                        </p>
                      </div>

                      <div className="text-center space-y-0.5 border-t border-dashed border-[#7DD3FC]/70 pt-0.5 sm:pt-1">
                        <p className="text-[7.5px] sm:text-[9.5px] md:text-[10.5px] font-bold text-[#0F172A] truncate">
                          Sticky Notes
                        </p>
                        <p className="font-mono-stamp text-[6px] sm:text-[7.5px] md:text-[8.5px] text-[#0284C7] font-semibold truncate">
                          Max 200 chars
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className={`mx-auto mt-1 h-1.5 sm:h-2.5 w-[86%] rounded-full bg-[#0F172A]/20 blur-md transition-all duration-300 ${
                    isPullingAny ? 'opacity-0 scale-75' : 'group-hover:scale-90 group-hover:opacity-60'
                  }`}
                />
              </button>
            </div>

            {/* Mobile-only Upper Wooden Shelf Plank */}
            <div
              aria-hidden="true"
              className={`sm:hidden relative z-10 w-[88%] max-w-[290px] -mt-2 ${
                isPullingAny ? 'animate-shelf-recede' : ''
              }`}
            >
              <div
                className="h-2.5 w-full rounded-t-md border-t border-x border-[#D9B36C]/70"
                style={{ background: 'linear-gradient(180deg, #FBF0D9 0%, #EED5A5 100%)' }}
              />
              <div
                className="h-3 w-full rounded-b-md border border-[#C69C53]/60 shadow-[0_12px_22px_-8px_rgba(120,80,20,0.28)]"
                style={{ background: 'linear-gradient(180deg, #E2BE7D 0%, #CFA259 100%)' }}
              />
            </div>
          </div>

          {/* BOTTOM PAIR (Mobile Row 2 / Desktop Right 2): Magic Diary + World Time */}
          <div
            className={`relative z-20 flex items-end justify-center gap-5 sm:gap-4 md:gap-7 lg:gap-9 transition-opacity duration-300 ${
              hideBottomPairOnMobile ? 'sm:opacity-100 opacity-0 pointer-events-none' : ''
            }`}
          >
            {/* BOOK 3: OLD MAGICAL DIARY */}
            <button
              type="button"
              onClick={onPickDiary}
              disabled={isPullingAny}
              aria-label="Open Magic Diary AI Book"
              className={`group relative pr-2 sm:pr-2.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#92400E]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
                isPullingDiary
                  ? 'animate-book-popout pointer-events-none z-30'
                  : isPullingAny
                    ? 'opacity-0 translate-y-4 pointer-events-none'
                    : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99] sm:[transform:rotateY(-8deg)]'
              }`}
            >
              <div className="book-3d-object relative w-[98px] h-[132px] sm:w-[126px] sm:h-[192px] md:w-[154px] md:h-[228px] lg:w-[174px] lg:h-[252px]">
                <div
                  aria-hidden="true"
                  className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2 sm:w-2.5 rounded-r-sm border-y border-r border-[#8B6239]/70"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg, #EFE0C1 0px, #EFE0C1 2px, #B8925C 2px, #B8925C 3px)',
                    boxShadow: 'inset 2px 0 5px rgba(72, 42, 16, 0.25)',
                  }}
                />

                <div className="relative w-full h-full rounded-l-[5px] rounded-r-[11px] sm:rounded-r-[15px] bg-gradient-to-br from-[#EFE0C2] via-[#E3C89A] to-[#CEA971] border-2 border-[#7C4D25] shadow-[0_14px_28px_-10px_rgba(72,42,16,0.38)] overflow-hidden flex">
                  <div className="paper-grain-overlay" aria-hidden="true" />

                  <div
                    aria-hidden="true"
                    className="w-2.5 sm:w-4 md:w-5 shrink-0 h-full bg-gradient-to-r from-[#452410] via-[#6B3A1B] to-[#8B532B] border-r border-[#3B1E0C] relative flex flex-col justify-between py-2.5 sm:py-4 items-center"
                  >
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#E6B86A]/70" />
                  </div>

                  <div
                    className="flex-1 p-1.5 sm:p-2.5 md:p-3.5 flex flex-col justify-between relative min-w-0"
                    style={{ boxShadow: 'inset 0 0 22px rgba(92, 54, 22, 0.24)' }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-0 right-0 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 border-b-2 border-l-2 border-[#9A6B32]/60 rounded-bl-md bg-[#C89B54]/25"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 border-t-2 border-l-2 border-[#9A6B32]/60 rounded-tl-md bg-[#C89B54]/25"
                    />

                    <div className="flex items-center justify-between pt-0.5">
                      <span className="font-mono-stamp text-[6px] sm:text-[7.5px] md:text-[8.5px] font-bold tracking-widest uppercase text-[#6B3A1B]">
                        ARCANE
                      </span>
                      <SparkleSigilIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#7C4D25]" />
                    </div>

                    <div className="my-auto rounded-md sm:rounded-xl bg-[#F6EAD2]/90 border border-dashed border-[#8B5A2B]/80 px-1 py-1 sm:px-2 sm:py-3 shadow-[0_6px_14px_-6px_rgba(72,42,16,0.28)] text-center">
                      <p className="font-mono-stamp text-[5.5px] sm:text-[7.5px] md:text-[8.5px] font-semibold tracking-widest uppercase text-[#7C4D25] mb-0.5">
                        Ask in Ink
                      </p>
                      <h2 className="font-handwritten text-[15px] sm:text-xl md:text-2xl font-bold tracking-tight text-[#2B170C] leading-none">
                        Magic Diary
                      </h2>
                      <div className="mt-1 sm:mt-1.5 mx-auto max-w-[46px] sm:max-w-[78px] md:max-w-[96px]">
                        <AgedInkSwoosh className="w-full h-1 sm:h-1.5" />
                      </div>
                      <p className="mt-0.5 sm:mt-1.5 font-handwritten text-[9px] sm:text-sm text-[#7C4D25]">
                        Whisper ↗
                      </p>
                    </div>

                    <div className="text-center space-y-0.5 border-t border-dashed border-[#8B5A2B]/55 pt-0.5 sm:pt-1">
                      <p className="text-[7.5px] sm:text-[9.5px] md:text-[10.5px] font-bold text-[#3B1E0C] truncate">
                        Old Parchment
                      </p>
                      <p className="font-mono-stamp text-[6px] sm:text-[7.5px] md:text-[8.5px] text-[#7C4D25] font-semibold truncate inline-flex items-center justify-center gap-1">
                        <QuillFeatherIcon className="w-2.5 h-2.5 hidden sm:inline" />
                        AI Diary
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                aria-hidden="true"
                className={`mx-auto mt-1 h-1.5 sm:h-2.5 w-[86%] rounded-full bg-[#3B1E0C]/25 blur-md transition-all duration-300 ${
                  isPullingAny ? 'opacity-0 scale-75' : 'group-hover:scale-90 group-hover:opacity-60'
                }`}
              />
            </button>

            {/* BOOK 4: WORLD TIME ATLAS */}
            <button
              type="button"
              onClick={onPickWorldTime}
              disabled={isPullingAny}
              aria-label="Open World Time Book"
              className={`group relative pr-2 sm:pr-2.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0D9488]/50 rounded-r-2xl cursor-pointer transition-all duration-300 ease-out ${
                isPullingWorldTime
                  ? 'animate-book-popout pointer-events-none z-30'
                  : isPullingAny
                    ? 'opacity-0 translate-y-4 pointer-events-none'
                    : 'hover:-translate-y-3 hover:scale-[1.03] active:scale-[0.99] sm:[transform:rotateY(-8deg)]'
              }`}
            >
              <div className="book-3d-object relative w-[98px] h-[132px] sm:w-[126px] sm:h-[192px] md:w-[154px] md:h-[228px] lg:w-[174px] lg:h-[252px]">
                <div
                  aria-hidden="true"
                  className="absolute top-1.5 bottom-1.5 -right-2 sm:-right-2.5 w-2 sm:w-2.5 rounded-r-sm border-y border-r border-[#99F6E4]/80"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg, #FFFDF5 0px, #FFFDF5 2px, #CBD5E1 2px, #CBD5E1 3px)',
                    boxShadow: 'inset 2px 0 4px rgba(15, 23, 42, 0.08)',
                  }}
                />

                <div className="relative w-full h-full rounded-l-[5px] rounded-r-[11px] sm:rounded-r-[15px] bg-gradient-to-br from-[#F0FDFA] via-[#CCFBF1] to-[#BAE6FD]/85 border-2 border-[#0D9488]/75 shadow-[0_14px_28px_-10px_rgba(13,148,136,0.3)] overflow-hidden flex">
                  <div className="paper-grain-overlay" aria-hidden="true" />

                  <div
                    aria-hidden="true"
                    className="w-2.5 sm:w-4 md:w-5 shrink-0 h-full bg-gradient-to-r from-[#115E59] via-[#0F766E] to-[#14B8A6] border-r border-[#134E4A]/50 relative flex flex-col justify-between py-2.5 sm:py-4 items-center"
                  >
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#CCFBF1]/70" />
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#CCFBF1]/70" />
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#CCFBF1]/70" />
                    <span className="w-1.5 sm:w-2.5 h-0.5 rounded-full bg-[#CCFBF1]/70" />
                  </div>

                  <div className="paper-dot-grid flex-1 p-1.5 sm:p-2.5 md:p-3.5 flex flex-col justify-between relative min-w-0">
                    <div
                      aria-hidden="true"
                      className="absolute -top-1 right-2 sm:right-3 w-6 sm:w-9 h-2 sm:h-3 washi-tape-sky -rotate-1 rounded-sm"
                    />

                    <div className="flex items-center justify-between pt-0.5">
                      <span className="font-mono-stamp text-[6px] sm:text-[7.5px] md:text-[8.5px] font-bold tracking-widest uppercase text-[#0F766E]">
                        ATLAS
                      </span>
                      <WorldPinIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#0F766E]" />
                    </div>

                    <div className="my-auto rounded-md sm:rounded-xl bg-[#FFFDF5]/95 border border-[#5EEAD4] px-1 py-1 sm:px-2 sm:py-3 shadow-[0_6px_14px_-6px_rgba(13,148,136,0.22)] text-center">
                      <p className="font-mono-stamp text-[5.5px] sm:text-[7.5px] md:text-[8.5px] font-semibold tracking-widest uppercase text-[#0F766E] mb-0.5">
                        8 Countries
                      </p>
                      <h2 className="text-[10.5px] sm:text-[15px] md:text-xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                        World Time
                      </h2>
                      <div className="mt-1 sm:mt-1.5 mx-auto max-w-[46px] sm:max-w-[78px] md:max-w-[96px]">
                        <HandDrawnSwoosh className="w-full h-1 sm:h-1.5" />
                      </div>
                      <p className="mt-0.5 sm:mt-1.5 font-handwritten text-[9px] sm:text-sm text-[#0F766E]">
                        Explore ↗
                      </p>
                    </div>

                    <div className="text-center space-y-0.5 border-t border-dashed border-[#5EEAD4]/80 pt-0.5 sm:pt-1">
                      <p className="text-[7.5px] sm:text-[9.5px] md:text-[10.5px] font-bold text-[#0F172A] truncate">
                        Live Clocks
                      </p>
                      <p className="font-mono-stamp text-[6px] sm:text-[7.5px] md:text-[8.5px] text-[#0F766E] font-semibold truncate inline-flex items-center justify-center gap-1">
                        <ClockTimeIcon className="w-2.5 h-2.5 hidden sm:inline" />
                        Facts &amp; Zones
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                aria-hidden="true"
                className={`mx-auto mt-1 h-1.5 sm:h-2.5 w-[86%] rounded-full bg-[#0F172A]/20 blur-md transition-all duration-300 ${
                  isPullingAny ? 'opacity-0 scale-75' : 'group-hover:scale-90 group-hover:opacity-60'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Main Wooden Bookshelf Plank (Lower plank on mobile / Full 4-book plank on sm+) */}
        <div
          aria-hidden="true"
          className={`relative z-10 w-[88%] max-w-[290px] sm:w-[96%] sm:max-w-[650px] md:max-w-[790px] lg:max-w-[900px] -mt-2 ${
            isPullingAny ? 'animate-shelf-recede' : ''
          }`}
        >
          <div
            className="h-2.5 sm:h-4 w-full rounded-t-md border-t border-x border-[#D9B36C]/70"
            style={{
              background: 'linear-gradient(180deg, #FBF0D9 0%, #EED5A5 100%)',
            }}
          />
          <div
            className="h-3 sm:h-5 w-full rounded-b-lg border border-[#C69C53]/60 shadow-[0_18px_32px_-8px_rgba(120,80,20,0.28)]"
            style={{
              background: 'linear-gradient(180deg, #E2BE7D 0%, #CFA259 100%)',
            }}
          />
          <div className="hidden sm:flex justify-between px-20">
            <div className="w-4 h-6 bg-gradient-to-b from-[#B6883F] to-[#8C6427] rounded-b-md shadow-md opacity-85" />
            <div className="w-4 h-6 bg-gradient-to-b from-[#B6883F] to-[#8C6427] rounded-b-md shadow-md opacity-85" />
          </div>
        </div>
      </div>

      {/* LIBRARY PROJECTS SCROLL COMPILER (Holds rolled parchment scrolls for projects) */}
      <div
        className={`relative z-30 mt-2.5 sm:mt-5 w-full max-w-[320px] sm:max-w-[640px] transition-opacity duration-300 ${
          isPullingAny && !isPullingScrolls ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div
          className={`rounded-xl sm:rounded-2xl border-2 p-2 sm:p-3 transition-all duration-300 ${
            isPullingScrolls
              ? 'bg-transparent border-transparent shadow-none'
              : 'bg-gradient-to-b from-[#7C4A26] via-[#5C3419] to-[#43230F] border-[#3B1E0C] shadow-[0_14px_28px_-10px_rgba(59,30,12,0.45)]'
          }`}
        >
          {/* Brass Plaque Header on Compiler Rack */}
          <div
            className={`flex items-center justify-between gap-2 px-1.5 pb-1.5 sm:pb-2 border-b border-[#D4A359]/30 transition-opacity duration-300 ${
              isPullingScrolls ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="flex items-center gap-1.5 text-[#F6EAD2]">
              <ScrollRollIcon className="w-3.5 h-3.5 text-[#E6B86A]" />
              <span className="font-mono-stamp text-[9px] sm:text-[11px] font-bold tracking-widest uppercase">
                Projects Scroll Compiler
              </span>
            </div>
            <span className="font-mono-stamp text-[9px] sm:text-[10px] text-[#E6B86A] font-semibold">
              {PROJECT_SCROLLS.length} {PROJECT_SCROLLS.length === 1 ? 'Scroll' : 'Scrolls'}
            </span>
          </div>

          {/* Cubby Slot Holding Rolled Parchment Scrolls */}
          <div
            className={`mt-1.5 sm:mt-2 rounded-lg p-1.5 sm:p-2 flex flex-wrap items-center gap-2 transition-all duration-300 ${
              isPullingScrolls
                ? 'bg-transparent border-transparent'
                : 'bg-[#2B170C]/75 border border-[#8B5A2B]/40'
            }`}
          >
            {PROJECT_SCROLLS.map((scroll, idx) => {
              const isSelectedScroll =
                isPullingScrolls && (pullingScrollIndex === idx || pullingScrollIndex === null);
              const isComingSoon = scroll.status === 'coming-soon';
              return (
                <button
                  key={scroll.id}
                  type="button"
                  onClick={() => onPickScroll(idx)}
                  disabled={isPullingAny}
                  aria-label={`Unroll project scroll: ${scroll.title}`}
                  className={`group relative flex-1 min-w-[200px] sm:min-w-[220px] flex items-center justify-between gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border shadow-[inset_0_2px_4px_rgba(255,255,255,0.65),0_4px_10px_rgba(0,0,0,0.28)] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6B86A] ${
                    isComingSoon
                      ? 'bg-gradient-to-r from-[#FDE68A] via-[#FEF9C3] to-[#FDE68A] border-[#B45309]'
                      : 'bg-gradient-to-r from-[#E7D0A7] via-[#FAF0DC] to-[#E7D0A7] border-[#9A6B32]'
                  } ${
                    isSelectedScroll
                      ? 'animate-scroll-rack-popout pointer-events-none z-40'
                      : isPullingScrolls
                        ? 'opacity-0 pointer-events-none'
                        : 'hover:-translate-y-0.5 hover:scale-[1.01] active:translate-y-0'
                  }`}
                >
                  {/* Left Wooden Finial + Rolled Parchment Swirl Cap */}
                  <span aria-hidden="true" className="flex items-center shrink-0">
                    <span className="w-1.5 h-3 sm:h-3.5 rounded-l-full bg-[#B47E34] border border-[#5C3419]" />
                    <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#C89B54] border border-[#6B3A1B] shadow-inner -ml-0.5" />
                  </span>

                  {/* Espresso Ribbon Band + Scroll Label */}
                  <div className="flex items-center justify-between gap-2 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="px-1.5 py-0.5 rounded bg-[#3E2416] text-[#FAF0DC] font-mono-stamp text-[9px] font-bold shrink-0">
                        {scroll.scrollNumber}
                      </span>
                      <span className="text-[11px] sm:text-xs font-extrabold text-[#2B1810] truncate">
                        {scroll.title}
                      </span>
                    </div>
                    <span className="font-handwritten text-xs sm:text-base font-bold text-[#6B3A1B] shrink-0 group-hover:translate-x-0.5 transition-transform">
                      {isComingSoon ? 'Soon ↗' : 'Unroll ↗'}
                    </span>
                  </div>

                  {/* Right Rolled Parchment Swirl Cap + Wooden Finial */}
                  <span aria-hidden="true" className="flex items-center shrink-0">
                    <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#C89B54] border border-[#6B3A1B] shadow-inner -mr-0.5" />
                    <span className="w-1.5 h-3 sm:h-3.5 rounded-r-full bg-[#B47E34] border border-[#5C3419]" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Helper Prompt Below Shelf */}
      <p
        className={`mt-2 sm:mt-4 font-handwritten text-base sm:text-xl text-[#0284C7] text-center transition-opacity duration-300 ${
          isPullingAny ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Pick a book or unroll a project scroll
      </p>
    </div>
  );
};
