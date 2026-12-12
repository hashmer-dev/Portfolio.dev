import React from 'react';

export interface NotebookTabItem {
  id: number;
  tabLabel: string;
  shortTitle: string;
}

interface NotebookTabsProps {
  currentPage: number;
  tabs: NotebookTabItem[];
  onSelectPage: (page: number) => void;
  variant: 'mobile' | 'desktop';
}

export const NotebookTabs: React.FC<NotebookTabsProps> = ({
  currentPage,
  tabs,
  onSelectPage,
  variant,
}) => {
  if (variant === 'mobile') {
    return (
      <nav
        aria-label="Notebook section tabs"
        className="no-print lg:hidden w-full max-w-[940px] mx-auto mb-1.5 shrink-0"
      >
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 px-0.5">
          {tabs.map((page, idx) => {
            const isActive = currentPage === page.id;
            const isYellowTint = idx % 2 === 1;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => onSelectPage(page.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Jump to ${page.shortTitle}`}
                className={`bookmark-tab shrink-0 min-h-[34px] px-2.5 py-1 rounded-t-lg rounded-b-sm border font-mono-stamp text-[11px] whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                  isActive
                    ? 'bg-[#0284C7] text-white border-[#0284C7] font-bold shadow-sm'
                    : isYellowTint
                      ? 'bg-[#FEF9C3] text-[#0F172A] border-[#7DD3FC]/70 hover:bg-[#FEF08A]'
                      : 'bg-[#E0F2FE] text-[#0F172A] border-[#7DD3FC]/70 hover:bg-[#BAE6FD]'
                }`}
              >
                {page.tabLabel}
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Notebook right-edge bookmark tabs"
      className="no-print hidden lg:flex flex-col gap-2.5 pt-10 -ml-[1px] z-20 shrink-0"
    >
      {tabs.map((page, idx) => {
        const isActive = currentPage === page.id;
        const isYellowTint = idx % 2 === 1;
        return (
          <button
            key={page.id}
            type="button"
            onClick={() => onSelectPage(page.id)}
            aria-current={isActive ? 'page' : undefined}
            aria-label={`Open ${page.shortTitle}`}
            className={`bookmark-tab text-left pl-4 pr-5 py-2.5 min-h-[44px] rounded-r-xl border-y border-r font-mono-stamp text-xs whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
              isActive
                ? 'bg-[#0284C7] text-white border-[#0284C7] font-bold translate-x-2 shadow-[4px_4px_12px_rgba(2,132,199,0.25)]'
                : isYellowTint
                  ? 'bg-[#FEF9C3] text-[#0F172A] border-[#7DD3FC]/80 hover:translate-x-1.5 hover:bg-[#FEF08A] shadow-[2px_2px_6px_rgba(2,132,199,0.1)]'
                  : 'bg-[#E0F2FE] text-[#0F172A] border-[#7DD3FC]/80 hover:translate-x-1.5 hover:bg-[#BAE6FD] shadow-[2px_2px_6px_rgba(2,132,199,0.1)]'
            }`}
          >
            {page.tabLabel}
          </button>
        );
      })}
    </nav>
  );
};
