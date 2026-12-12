import React from 'react';
import { EDUCATION_MILESTONES } from '../../data/portfolioData';
import { BookBookmarkIcon, GraduationAwardIcon } from '../Icons';

export const Page06Education: React.FC = () => {
  return (
    <section aria-labelledby="page-6-heading" className="space-y-3.5 sm:space-y-6">
      {/* Page Header */}
      <header className="space-y-0.5 sm:space-y-1.5">
        <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7]">
          06 · ACADEMIC &amp; SPIRITUAL JOURNEY
        </p>
        <h2
          id="page-6-heading"
          className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]"
        >
          Education &amp; Milestones
        </h2>
      </header>

      {/* Vertical Dotted Timeline */}
      <div className="relative pl-5 sm:pl-8 space-y-3.5 sm:space-y-6 before:content-[''] before:absolute before:left-[9px] sm:before:left-[15px] before:top-3 before:bottom-3 before:border-l-2 before:border-dashed before:border-[#38BDF8]">
        {EDUCATION_MILESTONES.map((milestone, idx) => (
          <div key={milestone.id} className="relative">
            {/* Sky-Blue Milestone Node */}
            <div
              aria-hidden="true"
              className="absolute -left-5 sm:-left-8 top-3.5 sm:top-5 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#0284C7] border-2 sm:border-4 border-[#E0F2FE] flex items-center justify-center text-white shadow-sm"
            >
              {idx === 0 ? (
                <BookBookmarkIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              ) : (
                <GraduationAwardIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              )}
            </div>

            {/* Yellow Highlight Card */}
            <div
              className={`rounded-xl border p-3.5 sm:p-6 shadow-[0_6px_18px_-10px_rgba(2,132,199,0.2)] ${
                idx === 0
                  ? 'bg-[#FEF9C3]/85 border-[#7DD3FC]'
                  : 'bg-[#FFFDF5] border-[#7DD3FC]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2">
                <span className="font-mono-stamp text-[10px] sm:text-xs font-bold text-[#0284C7]">
                  {milestone.step} — {milestone.status}
                </span>
                <span className="font-mono-stamp text-[10px] sm:text-[11px] font-medium text-[#334155]">
                  {milestone.badge}
                </span>
              </div>

              <h3 className="mt-1 sm:mt-2 text-base sm:text-xl font-extrabold text-[#0F172A]">
                {milestone.title}
              </h3>

              <p className="mt-1 sm:mt-2 text-xs sm:text-base text-[#334155] leading-snug sm:leading-relaxed">
                {milestone.copy}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Reflection Banner */}
      <div className="rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] p-3.5 sm:p-5 flex items-center gap-3">
        <p className="text-xs sm:text-base font-semibold text-[#0F172A] leading-snug sm:leading-relaxed">
          &ldquo;Combining the discipline of Hifz, the analytical mindset of science studies, and
          hands-on software engineering.&rdquo;
        </p>
      </div>
    </section>
  );
};
