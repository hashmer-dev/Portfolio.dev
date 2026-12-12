import React, { useState } from 'react';
import {
  ARCHITECTURE_NODES,
  BACKEND_CATEGORIES,
  SkillItem,
} from '../../data/portfolioData';
import { ServerStackIcon } from '../Icons';

export const Page04Backend: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    BACKEND_CATEGORIES[0].items[0]
  );
  const [activeArchNode, setActiveArchNode] = useState<string>('backend');

  const selectedNodeInfo =
    ARCHITECTURE_NODES.find((n) => n.id === activeArchNode) || ARCHITECTURE_NODES[1];

  return (
    <section aria-labelledby="page-4-heading" className="space-y-3 sm:space-y-6">
      {/* Page Header */}
      <header className="space-y-0.5 sm:space-y-1.5">
        <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7]">
          04 · BACKEND &amp; AI SYSTEMS
        </p>
        <div className="flex items-center gap-2">
          <h2
            id="page-4-heading"
            className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]"
          >
            Backend Skills, Cloud &amp; AI Integration
          </h2>
          <ServerStackIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284C7] shrink-0" />
        </div>
        <p className="text-xs sm:text-base text-[#334155] leading-snug sm:leading-relaxed">
          &ldquo;Building secure server logic, real-time cloud data pipelines, and intelligent AI
          workflows behind the scenes.&rdquo;
        </p>
      </header>

      {/* Interactive Backend Skill Categories */}
      <div className="space-y-2.5 sm:space-y-5">
        {BACKEND_CATEGORIES.map((category) => (
          <div key={category.id} className="space-y-1.5 sm:space-y-2.5">
            <h3 className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#0284C7]">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-1.5 sm:grid sm:grid-cols-3 sm:gap-3">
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
                        : 'bg-white/85 border-[#7DD3FC]/80 hover:border-[#0284C7] hover:bg-[#F0F9FF]'
                    }`}
                  >
                    <p className="font-mono-stamp text-[11px] sm:text-sm font-bold text-[#0F172A] leading-snug">
                      {skill.name}
                    </p>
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

      {/* Selected Skill Inspector */}
      <div className="rounded-xl bg-[#FEF9C3]/75 border border-[#7DD3FC] p-3 sm:p-4">
        <p className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
          {selectedSkill.name} — {selectedSkill.focus}
        </p>
        <p className="mt-1 text-xs sm:text-sm text-[#0F172A] leading-snug sm:leading-relaxed">
          {selectedSkill.note}
        </p>
      </div>

      {/* Stylized Architecture Diagram Mini-Widget */}
      <div className="rounded-xl bg-[#FFFDF5] border border-dashed border-[#0284C7]/60 p-3 sm:p-5 space-y-2 sm:space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-stamp text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            System Pipeline Sketch
          </span>
          <span className="font-handwritten text-sm sm:text-lg text-[#64748B]">
            Tap any block to inspect
          </span>
        </div>

        <div className="grid grid-cols-3 sm:flex sm:flex-row items-center justify-between gap-1.5 sm:gap-2.5">
          {ARCHITECTURE_NODES.map((node, index) => {
            const active = activeArchNode === node.id;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setActiveArchNode(node.id)}
                  aria-pressed={active}
                  className={`w-full sm:flex-1 py-2 px-1.5 sm:px-3 min-h-[38px] sm:min-h-[44px] rounded-lg border font-mono-stamp text-[10px] sm:text-xs font-bold transition-all cursor-pointer truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    active
                      ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-sm'
                      : 'bg-[#E0F2FE] text-[#0F172A] border-[#7DD3FC] hover:bg-[#BAE6FD]'
                  }`}
                >
                  {node.label}
                </button>
                {index < ARCHITECTURE_NODES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline font-mono-stamp text-base font-bold text-[#0284C7]"
                  >
                    ⇄
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <p className="text-[11px] sm:text-sm text-[#334155] font-medium leading-snug">
          <span className="font-mono-stamp text-[10px] sm:text-xs text-[#0284C7] font-semibold mr-1.5 sm:mr-2">
            {selectedNodeInfo.label}:
          </span>
          {selectedNodeInfo.detail}
        </p>
      </div>
    </section>
  );
};
