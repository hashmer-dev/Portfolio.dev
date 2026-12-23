import React from 'react';
import { PROJECT_SCROLLS, ProjectScrollItem } from '../data/projectScrollsData';
import { ComingSoonBeesScene } from './ComingSoonBeesScene';
import { AgedInkSwoosh, ExternalArrowIcon, ScrollRollIcon, SparkleSigilIcon } from './Icons';

interface ProjectScrollViewProps {
  activeScrollIndex: number;
  isOpeningScroll?: boolean;
  onSelectScroll: (index: number) => void;
}

const ScrollWoodenRoller: React.FC<{
  position: 'top' | 'bottom';
  isOpening?: boolean;
}> = ({ position, isOpening = false }) => {
  const positionClasses = isOpening
    ? position === 'top'
      ? 'animate-scroll-roller-top'
      : 'animate-scroll-roller-bottom'
    : position === 'top'
      ? 'top-0'
      : 'bottom-0';

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-x-0 flex items-center w-full select-none z-30 ${positionClasses}`}
    >
      {/* Left Brass Finial Knob */}
      <div className="w-4 sm:w-6 h-5 sm:h-7 rounded-l-full bg-gradient-to-b from-[#E6B86A] via-[#B47E34] to-[#6E4718] border border-[#5C3419] shadow-md shrink-0" />
      {/* Turned Wooden Roller Bar */}
      <div
        className={`flex-1 h-4 sm:h-5 border-y border-[#4A2811] relative ${
          position === 'top'
            ? 'shadow-[0_6px_14px_-4px_rgba(43,23,12,0.45)]'
            : 'shadow-[0_-6px_14px_-4px_rgba(43,23,12,0.35)]'
        }`}
        style={{
          background: 'linear-gradient(180deg, #9C6234 0%, #6B3A1B 48%, #452410 100%)',
        }}
      >
        <div className="h-[2px] w-full bg-white/20 mt-0.5" />
      </div>
      {/* Right Brass Finial Knob */}
      <div className="w-4 sm:w-6 h-5 sm:h-7 rounded-r-full bg-gradient-to-b from-[#E6B86A] via-[#B47E34] to-[#6E4718] border border-[#5C3419] shadow-md shrink-0" />
    </div>
  );
};

export const ProjectScrollView: React.FC<ProjectScrollViewProps> = ({
  activeScrollIndex,
  isOpeningScroll = false,
  onSelectScroll,
}) => {
  const scroll: ProjectScrollItem = PROJECT_SCROLLS[activeScrollIndex] ?? PROJECT_SCROLLS[0];

  return (
    <div
      className={`relative w-full max-w-[900px] mx-auto flex-1 min-h-0 ${
        isOpeningScroll ? 'animate-scroll-stage-popup' : ''
      }`}
    >
      {/* Top Wooden & Brass Scroll Roller */}
      <ScrollWoodenRoller position="top" isOpening={isOpeningScroll} />

      {/* Unrolling Parchment Body */}
      <div
        className={`scroll-parchment-sheet absolute inset-x-2.5 sm:inset-x-4 top-[10px] bottom-[10px] sm:top-[14px] sm:bottom-[14px] flex flex-col border-x border-[#9A6B32]/55 overflow-hidden ${
          isOpeningScroll ? 'animate-scroll-parchment-unfurl pointer-events-none' : ''
        }`}
      >
        <div className="paper-grain-overlay" aria-hidden="true" />

        {/* Scroll Compiler Ribbon Header */}
        <div
          className={`relative z-10 px-4 sm:px-8 pt-4 sm:pt-5 pb-2 border-b border-dashed border-[#8B5A2B]/35 flex flex-wrap items-center justify-between gap-2 shrink-0 bg-[#FBF4E4]/55 ${
            isOpeningScroll ? 'animate-scroll-ink-reveal' : ''
          }`}
        >
          <div className="flex items-center gap-2 text-[#5C3419]">
            <ScrollRollIcon className="w-4 h-4 shrink-0" />
            <span className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase">
              PROJECTS COMPILER · SCROLL {scroll.scrollNumber}
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {PROJECT_SCROLLS.map((item, idx) => {
              const isActive = idx === activeScrollIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectScroll(idx)}
                  className={`font-mono-stamp text-[10px] sm:text-[11px] px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#3E2416] text-[#FAF3E6] border-[#2B1810] font-bold'
                      : 'bg-[#FAF3E6]/80 text-[#5C3419] border-[#9A6B32]/45 hover:bg-[#EFE0C1]'
                  }`}
                >
                  {item.scrollNumber} · {item.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Case Study Content OR Animated Coming Soon Scene inside Rollers */}
        {scroll.status === 'coming-soon' ? (
          <div
            className={`relative z-10 flex-1 min-h-0 flex flex-col overflow-y-auto no-scrollbar ${
              isOpeningScroll ? 'animate-scroll-ink-reveal' : ''
            }`}
          >
            <ComingSoonBeesScene title={scroll.title} tagline={scroll.tagline} />
          </div>
        ) : (
          <div
            className={`relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6 ${
              isOpeningScroll ? 'animate-scroll-ink-reveal' : ''
            }`}
          >
            {/* Project Hero Header + Live Demo Link */}
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-5">
              <div className="space-y-1">
                <div className="inline-block max-w-full">
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#2B1810] leading-tight">
                    {scroll.title}
                  </h1>
                  <div className="mt-1 w-full max-w-[300px]">
                    <AgedInkSwoosh className="w-full h-2.5" />
                  </div>
                </div>
                <p className="text-xs sm:text-base font-semibold text-[#5C3419]">
                  {scroll.tagline}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#EFE0C1] border border-[#9A6B32]/50 text-[#452410]">
                    {scroll.poweredBy}
                  </span>
                  <span className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#FDF8EE] border border-[#9A6B32]/45 text-[#6B3A1B]">
                    {scroll.aesthetic}
                  </span>
                </div>
              </div>

              {scroll.liveUrl && (
                <a
                  href={scroll.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 min-h-[42px] rounded-xl bg-[#3E2416] hover:bg-[#2B1810] text-[#FAF3E6] font-bold text-xs sm:text-sm shadow-[0_4px_0_#1D0F08] active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 self-start"
                >
                  <span>Live Demo</span>
                  <ExternalArrowIcon className="w-4 h-4" />
                </a>
              )}
            </header>

            {/* Overview Card */}
            <section
              aria-label="Project Overview"
              className="rounded-2xl bg-[#FFFDF9]/85 border border-[#C89B54]/60 p-4 sm:p-5 shadow-[0_6px_18px_-8px_rgba(62,36,22,0.16)] space-y-1.5"
            >
              <h2 className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#7C4D25]">
                Overview
              </h2>
              <p className="text-xs sm:text-sm text-[#3B2314] leading-relaxed">{scroll.overview}</p>
            </section>

            {/* Key Features Grid */}
            <section aria-label="Key Features" className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#7C4D25]">
                  Key Features
                </h2>
                <span className="font-handwritten text-base sm:text-lg text-[#6B3A1B]">
                  Built from scratch ↗
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                {scroll.features.map((feat, idx) => (
                  <div
                    key={feat.title}
                    className={`rounded-xl border border-[#C89B54]/55 p-3.5 sm:p-4 space-y-1 ${
                      idx === scroll.features.length - 1
                        ? 'sm:col-span-2 bg-[#F5E6CC]/75'
                        : 'bg-[#FFFBF2]/85'
                    }`}
                  >
                    <h3 className="text-xs sm:text-sm font-bold text-[#2B1810]">
                      <span className="font-mono-stamp text-[#8B5A2B] mr-1.5">
                        0{idx + 1}.
                      </span>
                      {feat.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#4A2E1B] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Supported Languages (7) */}
            <section aria-label="Supported Languages" className="space-y-2">
              <h2 className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#7C4D25]">
                Supported Languages ({scroll.languages.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {scroll.languages.map((lang) => (
                  <span
                    key={lang}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFE0C1]/90 border border-[#9A6B32]/50 text-[#2B1810] text-xs font-semibold shadow-[0_2px_0_rgba(120,74,34,0.18)]"
                  >
                    <SparkleSigilIcon className="w-3 h-3 text-[#7C4D25] shrink-0" />
                    <span>{lang}</span>
                  </span>
                ))}
              </div>
            </section>

            {/* Compact Portfolio Summary */}
            <div className="rounded-xl bg-[#F4E4C6] border border-dashed border-[#8B5A2B]/65 p-3.5 sm:p-4 space-y-1">
              <p className="font-mono-stamp text-[10px] font-bold tracking-wider uppercase text-[#6B3A1B]">
                Project Summary
              </p>
              <p className="text-xs sm:text-sm text-[#2B1810] leading-relaxed">
                {scroll.shortSummary}
              </p>
              {scroll.liveUrl && (
                <p className="pt-1 font-mono-stamp text-[11px] text-[#5C3419] break-all">
                  Live URL:{' '}
                  <a
                    href={scroll.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 font-semibold hover:text-[#2B1810]"
                  >
                    {scroll.liveUrl}
                  </a>
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Wooden & Brass Scroll Roller */}
      <ScrollWoodenRoller position="bottom" isOpening={isOpeningScroll} />

      {/* Closed Scroll Spool + Ribbon & Wax Seal Overlay (Visible while closed before unrolling) */}
      {isOpeningScroll && (
        <div aria-hidden="true" className="pointer-events-none">
          {/* Rolled Parchment Spool tucked between touching rollers */}
          <div
            className="animate-scroll-cylinder-dissolve absolute top-1/2 inset-x-4 sm:inset-x-7 h-7 sm:h-9 z-20 rounded-sm border-x border-[#9A6B32]/70 shadow-[0_14px_30px_-8px_rgba(43,23,12,0.5)]"
            style={{
              background:
                'linear-gradient(180deg, #C89B54 0%, #FAF0DC 45%, #E7D0A7 78%, #A67B48 100%)',
            }}
          />

          {/* Espresso Velvet Ribbon + Stamped Crimson-Gold Wax Seal */}
          <div className="animate-scroll-seal-unfasten absolute top-1/2 left-1/2 z-40 flex flex-col items-center">
            <div className="w-7 sm:w-9 h-20 sm:h-24 rounded-sm bg-gradient-to-r from-[#2B170C] via-[#4A2811] to-[#2B170C] border-x border-[#C89B54]/60 shadow-lg flex items-center justify-center">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#991B1B] via-[#7F1D1D] to-[#450A0A] border-2 border-[#E6B86A] shadow-[0_6px_16px_rgba(43,23,12,0.55)] flex flex-col items-center justify-center text-[#FDE68A]">
                <span className="font-mono-stamp text-[10px] sm:text-xs font-extrabold leading-none">
                  {scroll.scrollNumber}
                </span>
                <span className="font-mono-stamp text-[6px] sm:text-[7px] tracking-widest uppercase mt-0.5 opacity-90">
                  SEAL
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
