import React from 'react';
import { INTEREST_CARDS } from '../../data/portfolioData';
import {
  GlobeCompassIllustration,
  HeadphonesWaveIllustration,
  LanguageBubbleIllustration,
} from '../Icons';

export const Page05Interests: React.FC = () => {
  return (
    <section aria-labelledby="page-5-heading" className="space-y-3 sm:space-y-6">
      {/* Page Header */}
      <header className="space-y-0.5 sm:space-y-1.5">
        <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7]">
          05 · PERSONAL CURIOSITIES
        </p>
        <h2
          id="page-5-heading"
          className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]"
        >
          Interests: Cultures, Music &amp; Languages
        </h2>
        <p className="text-xs sm:text-base text-[#334155] leading-snug sm:leading-relaxed">
          &ldquo;Outside of coding, I am deeply curious about human expression across the globe—how
          different societies live, sound, and communicate.&rdquo;
        </p>
      </header>

      {/* Three Richly Illustrated Notebook Feature Cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:gap-4">
        {INTEREST_CARDS.map((card, index) => {
          const isMiddle = index === 1;
          return (
            <div
              key={card.id}
              className={`rounded-xl border p-3 sm:p-5 transition-transform duration-150 hover:-translate-y-0.5 flex items-start gap-3 sm:gap-5 ${
                isMiddle
                  ? 'bg-[#FEF9C3]/65 border-[#7DD3FC]'
                  : 'bg-[#FFFDF5]/95 border-[#7DD3FC]'
              }`}
            >
              <div className="shrink-0 w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] flex items-center justify-center text-[#0284C7]">
                {card.id === 'cultures' && (
                  <GlobeCompassIllustration className="w-8 h-8 sm:w-11 sm:h-11" />
                )}
                {card.id === 'music' && (
                  <HeadphonesWaveIllustration className="w-8 h-8 sm:w-11 sm:h-11" />
                )}
                {card.id === 'languages' && (
                  <LanguageBubbleIllustration className="w-8 h-8 sm:w-11 sm:h-11" />
                )}
              </div>

              <div className="space-y-0.5 sm:space-y-1.5 min-w-0">
                <h3 className="text-sm sm:text-lg font-bold text-[#0F172A] leading-snug">
                  {card.title}
                </h3>
                <p className="text-[11px] sm:text-sm text-[#334155] leading-snug sm:leading-relaxed">
                  {card.copy}
                </p>
                <p className="pt-0.5 sm:pt-1 font-mono-stamp text-[10px] sm:text-[11px] font-medium text-[#0284C7]">
                  {card.accent}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Handwritten Margin Doodle */}
      <div className="rounded-xl bg-[#E0F2FE]/65 border border-dashed border-[#38BDF8] px-3.5 py-2.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-3">
        <p className="font-handwritten text-base sm:text-2xl text-[#0F172A] sm:-rotate-1 text-center sm:text-left">
          &ldquo;Code is a universal language, too — bridging people from Lahore to anywhere in the
          world.&rdquo;
        </p>
        <span className="font-mono-stamp text-[10px] sm:text-xs font-semibold text-[#0284C7] shrink-0">
          你好 · سلام · Hello
        </span>
      </div>
    </section>
  );
};
