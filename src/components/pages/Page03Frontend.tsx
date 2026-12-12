import React, { useState } from 'react';
import { FRONTEND_CATEGORIES, SkillItem } from '../../data/portfolioData';
import { CodeWindowIcon } from '../Icons';

export const Page03Frontend: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    FRONTEND_CATEGORIES[0].items[0]
  );

  return (
    <section aria-labelledby="page-3-heading" className="space-y-3 sm:space-y-6">
      {/* Page Header */}
      <header className="space-y-0.5 sm:space-y-1.5">
        <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7]">
          03 · FRONTEND ENGINEERING
        </p>
        <div className="flex items-center gap-2">
          <h2
            id="page-3-heading"
            className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]"
          >
            Frontend Skills &amp; UI Craft
          </h2>
          <CodeWindowIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284C7] shrink-0" />
        </div>
        <p className="text-xs sm:text-base text-[#334155] leading-snug sm:leading-relaxed">
          &ldquo;Crafting responsive, accessible, and visually distinctive interfaces with clean
          component architecture and tactile micro-interactions.&rdquo;
        </p>
      </header>

      {/* Interactive Skill Categories */}
      <div className="space-y-2.5 sm:space-y-5">
        {FRONTEND_CATEGORIES.map((category) => (
          <div key={category.id} className="space-y-1.5 sm:space-y-2.5">
            <h3 className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#0284C7]">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-1.5 sm:grid sm:grid-cols-2 sm:gap-3">
              {category.items.map((skill) => {
                const isSelected = selectedSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-lg sm:rounded-xl border px-2.5 py-1.5 sm:p-3.5 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                      isSelected
                        ? 'bg-[#E0F2FE] border-[#0284C7] shadow-[0_3px_10px_-4px_rgba(2,132,199,0.28)] sm:-translate-y-0.5'
                        : 'bg-white/85 border-[#7DD3FC]/80 hover:border-[#0284C7] hover:bg-[#F0F9FF] sm:hover:-rotate-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-stamp text-[11px] sm:text-sm font-bold text-[#0F172A]">
                        {skill.name}
                      </span>
                      <span
                        className={`hidden sm:inline-block font-mono-stamp text-[10px] px-2 py-0.5 rounded ${
                          isSelected
                            ? 'bg-[#0284C7] text-white'
                            : 'bg-[#FEF9C3] text-[#0F172A] border border-[#7DD3FC]/60'
                        }`}
                      >
                        {isSelected ? 'Selected' : 'Inspect'}
                      </span>
                    </div>
                    <p className="hidden sm:block mt-1.5 text-xs text-[#334155] leading-snug">
                      {skill.focus}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Skill Inspector Strip + Handwritten Sticky Note */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 items-stretch pt-0.5 sm:pt-1">
        <div className="md:col-span-7 rounded-xl bg-white/90 border border-[#7DD3FC] p-3 sm:p-4 flex flex-col justify-center">
          <p className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
            {selectedSkill.name} — {selectedSkill.focus}
          </p>
          <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-[#0F172A] leading-snug sm:leading-relaxed">
            {selectedSkill.note}
          </p>
        </div>

        <div className="md:col-span-5 rounded-xl bg-[#FEF9C3] border border-dashed border-[#38BDF8] p-3 sm:p-4 sm:rotate-1 flex items-center">
          <p className="font-handwritten text-base sm:text-2xl text-[#0F172A] leading-tight sm:leading-snug">
            &ldquo;Design philosophy: Every button, card, and transition should feel intentional,
            responsive, and effortless to navigate.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
};
