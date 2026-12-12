import React from 'react';
import { CORE_PILLARS } from '../../data/portfolioData';

export const Page02Summary: React.FC = () => {
  return (
    <section aria-labelledby="page-2-heading" className="space-y-3.5 sm:space-y-6">
      {/* Page Header */}
      <header className="space-y-0.5 sm:space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7]">
            02 · DEVELOPER SUMMARY
          </p>
          <span className="font-handwritten text-sm sm:text-lg text-[#0284C7] -rotate-1 select-none">
            Crafted from UI to AI
          </span>
        </div>
        <h2
          id="page-2-heading"
          className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]"
        >
          Full-Stack Developer &amp; AI Application Builder
        </h2>
      </header>

      {/* Main Editorial Summary Card */}
      <div className="relative rounded-xl bg-white/85 border border-[#7DD3FC] p-3.5 sm:p-6 shadow-[0_6px_20px_-10px_rgba(2,132,199,0.18)]">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-2.5 right-8 w-16 h-4.5 washi-tape-yellow -rotate-2 rounded-sm"
        />
        <p className="text-xs sm:text-base text-[#334155] leading-relaxed">
          &ldquo;I am a full-stack web developer who turns real-world problems into fast, intuitive,
          and reliable software. From architecting responsive user interfaces on the frontend to
          connecting databases, authentication, and large language models on the backend, I love
          building end-to-end products that people actually enjoy using.&rdquo;
        </p>
      </div>

      {/* 3 Core Engineering Pillars */}
      <div className="space-y-2 sm:space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#0284C7]">
            Core Engineering Pillars
          </h3>
          <span className="font-handwritten text-sm sm:text-lg text-[#64748B]">
            Principles I build by
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4">
          {CORE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.code}
              className={`rounded-xl border border-[#7DD3FC] p-3 sm:p-5 space-y-1 sm:space-y-2 transition-transform duration-150 hover:-translate-y-0.5 ${
                idx === 1
                  ? 'bg-[#FEF9C3]/75 shadow-[0_6px_18px_-10px_rgba(217,179,80,0.28)]'
                  : 'bg-[#E0F2FE]/80 shadow-[0_6px_18px_-10px_rgba(2,132,199,0.2)]'
              }`}
            >
              <p className="font-mono-stamp text-[11px] sm:text-xs font-bold text-[#0284C7]">
                {pillar.code}
              </p>
              <h4 className="text-xs sm:text-base font-bold text-[#0F172A] leading-snug">
                {pillar.title}
              </h4>
              <p className="text-[11px] sm:text-sm text-[#334155] leading-snug sm:leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Builder Focus Sticky Note */}
      <div className="relative rounded-xl bg-[#FEF9C3] border border-dashed border-[#38BDF8] p-3.5 sm:p-5 shadow-[0_8px_22px_-12px_rgba(2,132,199,0.2)]">
        <div
          aria-hidden="true"
          className="absolute -top-2 sm:-top-2.5 left-6 w-14 sm:w-20 h-3.5 sm:h-4.5 washi-tape-sky rotate-1 rounded-sm"
        />
        <p className="font-handwritten text-base sm:text-xl text-[#0284C7] leading-none mb-1">
          Notebook Focus →
        </p>
        <p className="text-xs sm:text-sm text-[#0F172A] leading-snug sm:leading-relaxed font-medium">
          Every application starts with clear problem solving: responsive React interfaces, clean
          data models, reliable authentication, and practical AI workflows designed for everyday
          speed and clarity.
        </p>
      </div>
    </section>
  );
};
