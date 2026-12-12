import React from 'react';
import { IDENTITY_CARDS } from '../../data/portfolioData';
import {
  ArrowRightIcon,
  CalendarSparkIcon,
  HandDrawnSwoosh,
  MapPinIcon,
  UserBadgeIcon,
} from '../Icons';

interface Page01IntroProps {
  onStartFlipping: () => void;
}

export const Page01Intro: React.FC<Page01IntroProps> = ({ onStartFlipping }) => {
  return (
    <section aria-labelledby="page-1-heading" className="space-y-3.5 sm:space-y-7">
      {/* Top Row: Highlighter tag & Handwritten margin note */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-block font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider uppercase px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md bg-[#E0F2FE] border border-[#7DD3FC] text-[#0284C7]">
          PERSONAL PORTFOLIO NOTEBOOK • EDITION 2026
        </span>

        <p className="font-handwritten text-base sm:text-2xl text-[#0284C7] -rotate-2 sm:-rotate-3 select-none pr-1">
          &ldquo;Welcome to my digital bullet journal!&rdquo;
        </p>
      </div>

      {/* Hero Headline with SVG Swoosh */}
      <div className="pt-0.5 sm:pt-1">
        <div className="inline-block max-w-full">
          <h1
            id="page-1-heading"
            className="text-2xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1] [text-wrap:balance]"
          >
            Muhammad Abdullah Hashmi
          </h1>
          <div className="mt-1 sm:mt-1.5 w-full max-w-[460px]">
            <HandDrawnSwoosh className="w-full h-2.5 sm:h-4" />
          </div>
        </div>

        <p className="mt-2 sm:mt-4 text-xs sm:text-base font-semibold text-[#334155] tracking-tight leading-snug">
          Full-Stack Web Developer{' '}
          <span className="text-[#0284C7] mx-1 sm:mx-1.5" aria-hidden="true">
            •
          </span>{' '}
          AI Application Builder{' '}
          <span className="text-[#0284C7] mx-1 sm:mx-1.5" aria-hidden="true">
            •
          </span>{' '}
          Matriculation Student
        </p>
      </div>

      {/* Three Pinned Stationery Identity Cards with Translucent Washi Tape */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-5 pt-1 sm:pt-2">
        {IDENTITY_CARDS.map((card, index) => {
          const isYellow = card.theme === 'yellow';
          const tapeRotation = index === 0 ? '-rotate-3' : index === 1 ? 'rotate-2' : '-rotate-2';
          const cardHoverTilt =
            index === 0
              ? 'hover:-rotate-1'
              : index === 1
                ? 'hover:rotate-1'
                : 'hover:-rotate-1';

          return (
            <div
              key={card.id}
              className={`relative rounded-xl border p-3 sm:p-5 transition-transform duration-200 ${cardHoverTilt} ${
                index === 0 ? 'col-span-2 sm:col-span-1' : 'col-span-1'
              } ${
                isYellow
                  ? 'bg-[#FEF9C3]/90 border-[#7DD3FC] shadow-[0_6px_18px_-8px_rgba(217,179,80,0.3)]'
                  : 'bg-[#E0F2FE]/80 border-[#7DD3FC] shadow-[0_6px_18px_-8px_rgba(2,132,199,0.22)]'
              }`}
            >
              {/* Angled Translucent Washi Tape Strip */}
              <div
                aria-hidden="true"
                className={`absolute -top-2 sm:-top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-3.5 sm:h-5 rounded-sm ${tapeRotation} ${
                  isYellow ? 'washi-tape-sky' : 'washi-tape-yellow'
                }`}
              />

              <div className="flex items-center gap-1.5 sm:gap-2 text-[#0284C7] mt-0.5 sm:mt-1">
                {card.id === 'name' && <UserBadgeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />}
                {card.id === 'age' && <CalendarSparkIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />}
                {card.id === 'city' && <MapPinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />}
                <span className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#0284C7]">
                  {card.label}
                </span>
              </div>

              <p className="mt-1 sm:mt-2.5 text-sm sm:text-lg font-bold text-[#0F172A] leading-snug">
                {card.value}
              </p>
              <p className="mt-0.5 sm:mt-1 font-mono-stamp text-[11px] sm:text-xs text-[#64748B]">
                {card.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* Intro Sticky Note Box */}
      <div className="relative rounded-xl bg-[#FEF9C3] border border-dashed border-[#38BDF8] p-3.5 sm:p-6 shadow-[0_8px_22px_-12px_rgba(2,132,199,0.2)]">
        <div
          aria-hidden="true"
          className="absolute -top-2 sm:-top-2.5 right-4 sm:right-6 w-14 sm:w-20 h-3.5 sm:h-5 washi-tape-sky rotate-2 rounded-sm"
        />
        <p className="text-xs sm:text-base text-[#0F172A] leading-relaxed font-medium">
          &ldquo;Hi! I’m Abdullah — a 15-year-old full-stack developer based in Lahore. I design and
          build practical web applications, AI-powered tools, and clean user interfaces. Flip
          through the pages of this notebook to explore what I build, my frontend &amp; backend
          stack, my curiosity for world cultures, music &amp; languages, my educational journey, and
          how to reach me.&rdquo;
        </p>
      </div>

      {/* Primary CTA Button */}
      <div className="pt-0.5 sm:pt-1 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onStartFlipping}
          className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[42px] sm:min-h-[46px] rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs sm:text-base shadow-[0_3px_0_#075985] sm:shadow-[0_4px_0_#075985] active:translate-y-0.5 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
        >
          <span>Start Flipping Pages</span>
          <ArrowRightIcon className="w-4 h-4" />
        </button>

        <span className="font-handwritten text-base sm:text-xl text-[#64748B]">
          7 curated pages inside ↗
        </span>
      </div>
    </section>
  );
};
