import React from 'react';

interface BeeSvgProps {
  className?: string;
  flip?: boolean;
  delayClass?: string;
}

const FlyingBee: React.FC<BeeSvgProps> = ({ className = '', flip = false }) => (
  <svg
    viewBox="0 0 88 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? '-scale-x-100' : ''} drop-shadow-[0_6px_8px_rgba(43,23,12,0.22)]`}
    aria-hidden="true"
  >
    {/* Back translucent wing */}
    <g className="animate-wing-flap-back" style={{ transformOrigin: '38px 25px' }}>
      <ellipse
        cx="31"
        cy="15"
        rx="14"
        ry="8.5"
        transform="rotate(-24 31 15)"
        fill="rgba(255,253,245,0.78)"
        stroke="#A16207"
        strokeWidth="1.4"
      />
    </g>

    {/* Front translucent wing */}
    <g className="animate-wing-flap-front" style={{ transformOrigin: '44px 25px' }}>
      <ellipse
        cx="49"
        cy="13"
        rx="16"
        ry="9.5"
        transform="rotate(20 49 13)"
        fill="rgba(255,255,255,0.9)"
        stroke="#92400E"
        strokeWidth="1.5"
      />
      <path
        d="M42 15C47 12 52 11 58 11"
        stroke="rgba(180,83,9,0.25)"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </g>

    {/* Little stinger */}
    <path d="M16 36L5 38.5L16 41Z" fill="#2B1810" />

    {/* Plump amber bee body */}
    <ellipse
      cx="42"
      cy="37"
      rx="26"
      ry="17"
      fill="#FACC15"
      stroke="#2B1810"
      strokeWidth="2.4"
    />

    {/* Soft belly highlight */}
    <ellipse cx="44" cy="29" rx="16" ry="5" fill="#FEF08A" opacity="0.7" />

    {/* Fuzzy espresso stripes */}
    <path
      d="M27 23.5C24.5 31 24.5 43 27 50.5"
      stroke="#2B1810"
      strokeWidth="6.2"
      strokeLinecap="round"
    />
    <path
      d="M40 20.5C38 30 38 44 40 53.5"
      stroke="#2B1810"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M53 22.5C51.5 30.5 51.5 43.5 53 51.5"
      stroke="#2B1810"
      strokeWidth="5.6"
      strokeLinecap="round"
    />

    {/* Cute face / head */}
    <circle cx="62" cy="34.5" r="3" fill="#2B1810" />
    <circle cx="63" cy="33.5" r="1.1" fill="#FFFFFF" />
    <circle cx="59.5" cy="40.5" r="2.2" fill="#F97316" opacity="0.45" />
    <path
      d="M61 42.5C63.2 44.2 65.8 43.8 67 41.8"
      stroke="#2B1810"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Curved antennae */}
    <path
      d="M60 22C62 14 66 10 70 10"
      stroke="#2B1810"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="71" cy="10" r="2.2" fill="#2B1810" />
    <path
      d="M55 21C56 12 58 7 62 6"
      stroke="#2B1810"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="63" cy="6" r="2" fill="#2B1810" />

    {/* Tiny tucked legs */}
    <path
      d="M34 52L31 58M44 53.5L42 59.5M53 51.5L52 57"
      stroke="#2B1810"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const TrafficCone: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Ground shadow */}
    <ellipse cx="32" cy="65" rx="25" ry="5" fill="rgba(43,23,12,0.18)" />
    {/* Base plate */}
    <path
      d="M8 61L18 52H46L56 61C57 62 56.5 64 55 64H9C7.5 64 7 62 8 61Z"
      fill="#C2410C"
      stroke="#431407"
      strokeWidth="2"
    />
    {/* Cone body */}
    <path
      d="M27 11C28 8 36 8 37 11L49 56H15L27 11Z"
      fill="#EA580C"
      stroke="#431407"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Reflective cream stripes */}
    <path d="M23.2 26H40.8L43.2 35H20.8L23.2 26Z" fill="#FEF3C7" stroke="#431407" strokeWidth="1.4" />
    <path d="M18.6 42.5H45.4L47.2 49H16.8L18.6 42.5Z" fill="#FEF3C7" stroke="#431407" strokeWidth="1.4" />
    {/* Highlight */}
    <path
      d="M29.5 14L22 52"
      stroke="rgba(255,255,255,0.32)"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const ComingSoonBeesScene: React.FC<{
  title: string;
  tagline: string;
}> = ({ title, tagline }) => {
  return (
    <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center px-3 sm:px-8 py-4 sm:py-6 overflow-hidden">
      {/* Subtle dashed flight-trail curves etched across the parchment */}
      <svg
        viewBox="0 0 800 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M40 280 C 120 120, 260 60, 410 130 S 660 240, 760 90"
          stroke="#92400E"
          strokeWidth="1.8"
          strokeDasharray="6 9"
          className="animate-trail-dash"
        />
        <path
          d="M60 110 C 180 260, 320 380, 480 290 S 680 120, 750 280"
          stroke="#B45309"
          strokeWidth="1.5"
          strokeDasharray="5 10"
          className="animate-trail-dash-reverse"
        />
        <ellipse
          cx="400"
          cy="220"
          rx="270"
          ry="135"
          stroke="#D97706"
          strokeWidth="1.2"
          strokeDasharray="4 10"
          opacity="0.6"
        />
      </svg>

      {/* Animated floating pollen / honey sparkles */}
      <span
        aria-hidden="true"
        className="animate-pollen-float-1 absolute top-[18%] left-[16%] w-2 h-2 rounded-full bg-[#F59E0B]/70 shadow-[0_0_8px_#F59E0B]"
      />
      <span
        aria-hidden="true"
        className="animate-pollen-float-2 absolute top-[26%] right-[18%] w-1.5 h-1.5 rounded-full bg-[#FACC15]/85 shadow-[0_0_8px_#FACC15]"
      />
      <span
        aria-hidden="true"
        className="animate-pollen-float-3 absolute bottom-[22%] left-[24%] w-2 h-2 rounded-full bg-[#D97706]/60 shadow-[0_0_8px_#D97706]"
      />
      <span
        aria-hidden="true"
        className="animate-pollen-float-1 absolute bottom-[28%] right-[22%] w-2.5 h-2.5 rounded-full bg-[#FDE047]/75 shadow-[0_0_10px_#FACC15]"
      />

      {/* Top Title Header */}
      <div className="relative z-10 text-center mb-3 sm:mb-5">
        <span className="inline-block font-mono-stamp text-[10px] sm:text-xs font-bold tracking-widest uppercase text-[#92400E] bg-[#FEF3C7]/90 border border-[#D97706]/60 rounded-md px-2.5 py-0.5 mb-1.5">
          {tagline}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#2B1810] leading-tight">
          {title}
        </h1>
      </div>

      {/* Main Stage: Under Construction Wooden Sign + Barricade + Cones + Bees */}
      <div className="relative z-10 w-full max-w-[540px] flex flex-col items-center justify-center pt-5 pb-2">
        {/* BEE 1: Sweeping large figure-8 around the whole sign */}
        <div className="animate-bee-orbit-1 pointer-events-none absolute -top-2 left-2 sm:left-6 z-30">
          <FlyingBee className="w-11 sm:w-14 h-auto" />
        </div>

        {/* BEE 2: Hovering right near the top-right corner of the sign */}
        <div className="animate-bee-hover-sign pointer-events-none absolute -top-3 right-3 sm:right-8 z-30">
          <FlyingBee className="w-9 sm:w-12 h-auto" flip />
        </div>

        {/* BEE 3: Zooming diagonally across the lower front */}
        <div className="animate-bee-orbit-2 pointer-events-none absolute bottom-6 left-0 sm:left-4 z-30">
          <FlyingBee className="w-9 sm:w-11 h-auto" />
        </div>

        {/* BEE 4: Small background bee swooping behind/beside right */}
        <div className="animate-bee-orbit-3 pointer-events-none absolute top-[46%] -right-2 sm:right-1 z-30">
          <FlyingBee className="w-7 sm:w-9 h-auto" flip />
        </div>

        {/* BEE 5: Playful little bee orbiting up high */}
        <div className="animate-bee-bob-top pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-30">
          <FlyingBee className="w-8 sm:w-10 h-auto" />
        </div>

        {/* Hanging Chains & Wooden Under Construction Sign Board */}
        <div className="animate-sign-sway origin-top relative flex flex-col items-center w-full max-w-[380px] sm:max-w-[440px]">
          {/* Brass Top Hook Bar */}
          <div className="flex items-center justify-between w-[62%] px-2 -mb-1 relative z-20">
            <div className="flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FCD34D] to-[#92400E] border border-[#451A03] shadow-sm" />
              <div className="w-1 h-4 bg-gradient-to-b from-[#78350F] to-[#451A03]" />
            </div>
            <div className="flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FCD34D] to-[#92400E] border border-[#451A03] shadow-sm" />
              <div className="w-1 h-4 bg-gradient-to-b from-[#78350F] to-[#451A03]" />
            </div>
          </div>

          {/* Pulsing Caution Lamps on Top Corners of the Sign */}
          <div className="relative w-full">
            <span
              aria-hidden="true"
              className="animate-beacon-pulse absolute -top-3 left-5 sm:left-8 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#F59E0B] border-2 border-[#451A03] z-20 flex items-center justify-center"
            >
              <span className="w-2 h-2 rounded-full bg-[#FEF9C3]" />
            </span>
            <span
              aria-hidden="true"
              className="animate-beacon-pulse-delayed absolute -top-3 right-5 sm:right-8 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#F59E0B] border-2 border-[#451A03] z-20 flex items-center justify-center"
            >
              <span className="w-2 h-2 rounded-full bg-[#FEF9C3]" />
            </span>

            {/* Hazard-Striped Construction Sign Frame */}
            <div className="rounded-2xl border-[3px] border-[#2B1810] bg-[#2B1810] p-1.5 sm:p-2 shadow-[0_18px_32px_-10px_rgba(43,23,12,0.42)]">
              {/* Top Hazard Tape Band */}
              <div
                aria-hidden="true"
                className="h-3.5 sm:h-4 rounded-t-lg border-b-2 border-[#2B1810] overflow-hidden"
                style={{
                  background:
                    'repeating-linear-gradient(-45deg, #FACC15 0px, #FACC15 12px, #2B1810 12px, #2B1810 24px)',
                }}
              />

              {/* Sign Main Center Plate */}
              <div className="bg-gradient-to-b from-[#FEF08A] via-[#FDE047] to-[#F59E0B] px-4 sm:px-7 py-5 sm:py-7 text-center relative overflow-hidden">
                {/* Subtle diagonal shine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-[#78350F]/15"
                />

                {/* Corner Brass Bolts */}
                <span className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full bg-[#78350F] border border-[#2B1810] shadow-inner" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#78350F] border border-[#2B1810] shadow-inner" />
                <span className="absolute bottom-2 left-2 w-2.5 h-2.5 rounded-full bg-[#78350F] border border-[#2B1810] shadow-inner" />
                <span className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full bg-[#78350F] border border-[#2B1810] shadow-inner" />

                {/* Warning Triangle Badge */}
                <div className="relative z-10 inline-flex items-center justify-center mb-1.5 sm:mb-2">
                  <svg
                    viewBox="0 0 48 44"
                    className="w-9 h-9 sm:w-11 sm:h-11 drop-shadow-sm"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M24 4L44 39H4L24 4Z"
                      fill="#2B1810"
                      stroke="#2B1810"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M24 10L39 36H9L24 10Z"
                      fill="#FEF08A"
                    />
                    <path
                      d="M24 17V27"
                      stroke="#2B1810"
                      strokeWidth="3.4"
                      strokeLinecap="round"
                    />
                    <circle cx="24" cy="32" r="2.1" fill="#2B1810" />
                  </svg>
                </div>

                <p className="relative z-10 font-mono-stamp text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#451A03]">
                  Under Construction
                </p>

                <h2 className="relative z-10 mt-1 font-handwritten text-4xl sm:text-6xl font-bold text-[#2B1810] leading-none drop-shadow-[0_1px_0_rgba(255,255,255,0.5)]">
                  Coming Soon
                </h2>

                <div className="relative z-10 mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B1810] text-[#FEF08A] font-mono-stamp text-[9px] sm:text-[11px] font-bold tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15] animate-ping" />
                  <span>Bees at Work</span>
                </div>
              </div>

              {/* Bottom Hazard Tape Band */}
              <div
                aria-hidden="true"
                className="h-3.5 sm:h-4 rounded-b-lg border-t-2 border-[#2B1810] overflow-hidden"
                style={{
                  background:
                    'repeating-linear-gradient(45deg, #FACC15 0px, #FACC15 12px, #2B1810 12px, #2B1810 24px)',
                }}
              />
            </div>
          </div>

          {/* A-Frame Wooden Legs beneath the Sign */}
          <div aria-hidden="true" className="flex items-start justify-between w-[80%] -mt-0.5">
            <div className="w-3.5 sm:w-4 h-7 sm:h-9 bg-gradient-to-b from-[#6B3A1B] to-[#3E2416] border-x-2 border-b-2 border-[#2B1810] rounded-b-sm -rotate-6 origin-top" />
            <div className="w-3.5 sm:w-4 h-7 sm:h-9 bg-gradient-to-b from-[#6B3A1B] to-[#3E2416] border-x-2 border-b-2 border-[#2B1810] rounded-b-sm rotate-6 origin-top" />
          </div>
        </div>

        {/* Left & Right Traffic Cones resting on Ground Line */}
        <div className="w-full max-w-[440px] flex items-end justify-between px-1 sm:px-3 -mt-6 sm:-mt-8 pointer-events-none relative z-20">
          <TrafficCone className="w-10 sm:w-14 h-auto animate-cone-settle" />
          <TrafficCone className="w-10 sm:w-14 h-auto animate-cone-settle-delayed" />
        </div>

        {/* Subtle Wooden Ground Shadow Bar */}
        <div
          aria-hidden="true"
          className="w-[88%] max-w-[460px] h-2 rounded-full bg-[#452410]/18 blur-[3px] -mt-1"
        />
      </div>

      {/* Warm Parchment Note Below Sign */}
      <div className="relative z-10 mt-3 sm:mt-5 max-w-md text-center rounded-xl bg-[#FFFDF9]/85 border border-dashed border-[#B45309]/55 px-4 py-2.5 sm:px-5 sm:py-3 shadow-sm">
        <p className="text-xs sm:text-sm font-medium text-[#3B2314] leading-relaxed">
          Our busy bees are still building and polishing this <strong className="font-bold text-[#2B1810]">Chat App</strong>. Check back soon for the full launch!
        </p>
      </div>
    </div>
  );
};
