import React, { useEffect, useState } from 'react';
import { WorldCountryInfo } from '../data/worldTimeData';
import {
  ClockTimeIcon,
  HandDrawnSwoosh,
  MapPinIcon,
  MoonNightIcon,
  SunDayIcon,
  WorldPinIcon,
} from './Icons';

interface WorldTimePageProps {
  pageNumber: number;
  totalPages: number;
  country: WorldCountryInfo;
}

interface LiveCapitalTime {
  timeString: string;
  dateString: string;
  offsetLabel: string;
  isDaytime: boolean;
}

function getLiveCapitalTime(ianaTimezone: string, now: Date): LiveCapitalTime {
  const timeString = new Intl.DateTimeFormat('en-US', {
    timeZone: ianaTimezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);

  const dateString = new Intl.DateTimeFormat('en-US', {
    timeZone: ianaTimezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  const tzParts = new Intl.DateTimeFormat('en-US', {
    timeZone: ianaTimezone,
    timeZoneName: 'shortOffset',
  }).formatToParts(now);
  const offsetLabel = tzParts.find((p) => p.type === 'timeZoneName')?.value ?? 'UTC';

  const hourStr = new Intl.DateTimeFormat('en-US', {
    timeZone: ianaTimezone,
    hour: 'numeric',
    hour12: false,
  }).format(now);
  const hour24 = Number(hourStr) % 24;
  const isDaytime = hour24 >= 6 && hour24 < 19;

  return { timeString, dateString, offsetLabel, isDaytime };
}

export const WorldTimePage: React.FC<WorldTimePageProps> = ({
  pageNumber,
  totalPages,
  country,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const live = getLiveCapitalTime(country.ianaTimezone, now);
  const paddedPage = String(pageNumber).padStart(2, '0');
  const paddedTotal = String(totalPages).padStart(2, '0');

  return (
    <section
      aria-labelledby={`world-country-${country.id}`}
      className="space-y-3 sm:space-y-5"
    >
      {/* Country Header */}
      <header className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-stamp text-[10px] sm:text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {paddedPage} OF {paddedTotal} · {country.region}
          </p>
          <span
            className={`inline-flex items-center gap-1 font-mono-stamp text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
              live.isDaytime
                ? 'bg-[#FEF9C3] border-[#FDE047] text-[#854D0E]'
                : 'bg-[#E0F2FE] border-[#7DD3FC] text-[#075985]'
            }`}
          >
            {live.isDaytime ? (
              <SunDayIcon className="w-3 h-3" />
            ) : (
              <MoonNightIcon className="w-3 h-3" />
            )}
            <span>{live.isDaytime ? 'Daytime in Capital' : 'Nighttime in Capital'}</span>
          </span>
        </div>

        <div className="inline-block max-w-full">
          <h2
            id={`world-country-${country.id}`}
            className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-none"
          >
            {country.name}
          </h2>
          <div className="mt-1 w-full max-w-[240px] sm:max-w-[300px]">
            <HandDrawnSwoosh className="w-full h-2 sm:h-2.5" />
          </div>
        </div>
        <p className="font-handwritten text-base sm:text-xl text-[#64748B]">
          {country.subtitle}
        </p>
      </header>

      {/* Two Primary Cards: Live Capital Clock & Total Timezones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
        {/* Live Capital Time Card */}
        <div className="relative rounded-xl bg-[#E0F2FE]/80 border border-[#7DD3FC] p-3 sm:p-5 shadow-[0_6px_18px_-8px_rgba(2,132,199,0.22)]">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-2 right-6 w-14 h-4 washi-tape-yellow rotate-2 rounded-sm"
          />
          <div className="flex items-center justify-between gap-2 text-[#0284C7]">
            <div className="flex items-center gap-1.5">
              <MapPinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="font-mono-stamp text-[10px] sm:text-[11px] font-bold tracking-wider uppercase">
                Capital: {country.capital}
              </span>
            </div>
            <span className="font-mono-stamp text-[10px] sm:text-[11px] font-semibold px-1.5 py-0.5 rounded bg-white/80 border border-[#7DD3FC]">
              {live.offsetLabel}
            </span>
          </div>

          <div className="mt-1.5 sm:mt-3 flex items-baseline justify-between gap-2">
            <div className="flex items-center gap-2">
              <ClockTimeIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] shrink-0" />
              <p className="font-mono-stamp text-xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                {live.timeString}
              </p>
            </div>
            <span className="font-mono-stamp text-[11px] sm:text-xs font-medium text-[#334155]">
              {live.dateString}
            </span>
          </div>
        </div>

        {/* Total Timezones Card */}
        <div className="relative rounded-xl bg-[#FEF9C3]/85 border border-[#7DD3FC] p-3 sm:p-5 shadow-[0_6px_18px_-8px_rgba(217,179,80,0.28)]">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-2 left-6 w-14 h-4 washi-tape-sky -rotate-2 rounded-sm"
          />
          <div className="flex items-center gap-1.5 text-[#0284C7]">
            <WorldPinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="font-mono-stamp text-[10px] sm:text-[11px] font-bold tracking-wider uppercase">
              Total Timezones
            </span>
          </div>
          <p className="mt-1 sm:mt-2 text-sm sm:text-lg font-extrabold text-[#0F172A] leading-snug">
            {country.totalTimezones}
          </p>
          <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-[#334155] leading-snug">
            {country.timezoneSummary}
          </p>
        </div>
      </div>

      {/* Facts Card */}
      <div className="relative rounded-xl bg-white/85 border border-dashed border-[#38BDF8] p-3 sm:p-5 shadow-[0_8px_22px_-12px_rgba(2,132,199,0.2)]">
        <div
          aria-hidden="true"
          className="absolute -top-2 right-5 sm:right-8 w-14 sm:w-20 h-3.5 sm:h-4 washi-tape-sky rotate-1 rounded-sm"
        />
        <div className="flex items-center justify-between mb-1.5 sm:mb-2.5">
          <h3 className="font-mono-stamp text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#0284C7]">
            Facts &amp; Notes
          </h3>
          <span className="font-handwritten text-sm sm:text-lg text-[#64748B]">
            Place I want to visit
          </span>
        </div>

        <ul className="space-y-1.5 sm:space-y-2">
          {country.facts.map((fact, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs sm:text-sm text-[#334155] leading-snug sm:leading-relaxed"
            >
              <span className="font-mono-stamp text-[10px] sm:text-xs font-bold text-[#0284C7] mt-0.5 shrink-0">
                0{idx + 1}.
              </span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
