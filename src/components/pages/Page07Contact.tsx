import React, { useState } from 'react';
import { CONTACT_LINKS } from '../../data/portfolioData';
import {
  CopyIcon,
  ExternalArrowIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '../Icons';

interface Page07ContactProps {
  onShowToast: (message: string) => void;
}

export const Page07Contact: React.FC<Page07ContactProps> = ({ onShowToast }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      onShowToast(`Copied ${CONTACT_LINKS.email} to clipboard!`);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      onShowToast(`Email address: ${CONTACT_LINKS.email}`);
    }
  };

  return (
    <section aria-labelledby="page-7-heading" className="space-y-3.5 sm:space-y-6">
      {/* Page Header */}
      <header className="space-y-0.5 sm:space-y-1.5">
        <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7]">
          07 · GET IN TOUCH
        </p>
        <h2
          id="page-7-heading"
          className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight [text-wrap:balance]"
        >
          Contact Me
        </h2>
        <p className="text-xs sm:text-base text-[#334155] leading-snug sm:leading-relaxed">
          &ldquo;Have an idea for a web app, an AI project, or just want to say salam and connect?
          Reach out directly through any of my channels below.&rdquo;
        </p>
      </header>

      {/* Three Large Tactile Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4">
        {/* Card 1: GitHub */}
        <a
          href={CONTACT_LINKS.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl bg-white/90 border border-[#7DD3FC] p-3 sm:p-5 flex flex-row md:flex-col items-center md:items-stretch justify-between gap-3 md:gap-5 transition-all duration-150 hover:-translate-y-0.5 md:hover:-translate-y-1 hover:border-[#0284C7] hover:shadow-[0_10px_24px_-10px_rgba(2,132,199,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <div className="flex items-center md:block gap-3 md:space-y-3 min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] text-[#0284C7] flex items-center justify-center group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
              <GitHubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-lg font-bold text-[#0F172A]">GitHub</h3>
              <p className="font-mono-stamp text-[11px] sm:text-xs text-[#64748B] mt-0.5 truncate">
                {CONTACT_LINKS.githubHandle}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0284C7] group-hover:translate-x-0.5 transition-transform shrink-0">
            <span className="sm:hidden">Repos</span>
            <span className="hidden sm:inline">Explore Repositories</span>
            <ExternalArrowIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
        </a>

        {/* Card 2: LinkedIn */}
        <a
          href={CONTACT_LINKS.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl bg-white/90 border border-[#7DD3FC] p-3 sm:p-5 flex flex-row md:flex-col items-center md:items-stretch justify-between gap-3 md:gap-5 transition-all duration-150 hover:-translate-y-0.5 md:hover:-translate-y-1 hover:border-[#0284C7] hover:shadow-[0_10px_24px_-10px_rgba(2,132,199,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <div className="flex items-center md:block gap-3 md:space-y-3 min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] text-[#0284C7] flex items-center justify-center group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
              <LinkedInIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-lg font-bold text-[#0F172A]">LinkedIn</h3>
              <p className="font-mono-stamp text-[11px] sm:text-xs text-[#64748B] mt-0.5 truncate">
                {CONTACT_LINKS.linkedinName}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0284C7] group-hover:translate-x-0.5 transition-transform shrink-0">
            <span className="sm:hidden">Connect</span>
            <span className="hidden sm:inline">Connect on LinkedIn</span>
            <ExternalArrowIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
        </a>

        {/* Card 3: Interactive Dual-Action Email */}
        <div className="rounded-xl bg-[#FEF9C3]/75 border border-[#7DD3FC] p-3 sm:p-5 flex flex-col justify-between gap-3 sm:gap-5 transition-all duration-150 hover:-translate-y-0.5 md:hover:-translate-y-1 hover:border-[#0284C7] hover:shadow-[0_10px_24px_-10px_rgba(2,132,199,0.25)]">
          <div className="flex items-center md:block gap-3 md:space-y-3 min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-[#E0F2FE] border border-[#7DD3FC] text-[#0284C7] flex items-center justify-center">
              <MailIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-lg font-bold text-[#0F172A]">Email</h3>
              <p className="font-mono-stamp text-[11px] sm:text-xs text-[#334155] mt-0.5 truncate">
                {CONTACT_LINKS.email}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:flex md:flex-col gap-2">
            <a
              href={`mailto:${CONTACT_LINKS.email}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] sm:min-h-[44px] rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              <span>Send Email</span>
              <ExternalArrowIcon className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] sm:min-h-[44px] rounded-lg border text-xs font-bold transition-all whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                copied
                  ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0284C7]'
                  : 'bg-white border-[#7DD3FC] text-[#0F172A] hover:bg-[#E0F2FE]'
              }`}
            >
              {copied ? (
                <span>✓ Copied!</span>
              ) : (
                <>
                  <CopyIcon className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Final Notebook Closing Rubber Stamp */}
      <div className="pt-1 sm:pt-4 flex justify-center">
        <div className="relative inline-flex items-center justify-center px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-xl border-2 border-dashed border-[#0284C7]/75 bg-[#E0F2FE]/35 -rotate-1">
          <div className="text-center space-y-0.5">
            <p className="font-mono-stamp text-[9px] sm:text-xs font-bold tracking-widest text-[#0284C7]">
              CRAFTED WITH CARE BY MUHAMMAD ABDULLAH HASHMI
            </p>
            <p className="font-mono-stamp text-[9px] sm:text-[11px] font-semibold tracking-widest text-[#0369A1]">
              LAHORE, PAKISTAN • HASHMER.DEV
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
