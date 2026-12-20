import React from 'react';

interface SingleBalloonProps {
  id: string;
  colorTop: string;
  colorMid: string;
  colorBottom: string;
  highlight: string;
  stringColor: string;
  className?: string;
}

const SingleBalloon: React.FC<SingleBalloonProps> = ({
  id,
  colorTop,
  colorMid,
  colorBottom,
  highlight,
  stringColor,
  className = '',
}) => (
  <svg
    viewBox="0 0 90 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`select-none pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id={id} cx="35%" cy="28%" r="72%">
        <stop offset="0%" stopColor={colorTop} />
        <stop offset="48%" stopColor={colorMid} />
        <stop offset="100%" stopColor={colorBottom} />
      </radialGradient>
    </defs>
    {/* Delicate curving gold/silk ribbon string */}
    <path
      d="M45 96C41 114 52 126 46 144C41 159 48 172 44 188"
      stroke={stringColor}
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.7"
    />
    {/* Balloon knot */}
    <path d="M40 94L45 99L50 94L47 91H43L40 94Z" fill={colorBottom} />
    {/* Balloon body */}
    <path
      d="M45 8C67 8 81 26 81 49C81 73 61 91 45 93C29 91 9 73 9 49C9 26 23 8 45 8Z"
      fill={`url(#${id})`}
    />
    {/* Soft satin sheen */}
    <ellipse cx="29" cy="34" rx="9" ry="18" transform="rotate(-18 29 34)" fill={highlight} opacity="0.46" />
    <ellipse cx="25" cy="54" rx="3" ry="6" transform="rotate(-10 25 54)" fill={highlight} opacity="0.32" />
  </svg>
);

/** Decorative silk balloons framing the hero on desktop and subtly tucked on tablet */
export const HeroBalloons: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Left side cluster */}
    <div className="hidden sm:block absolute left-[1%] lg:left-[5%] top-[10%] w-16 md:w-20 lg:w-24 opacity-90 balloon-float-1">
      <SingleBalloon
        id="bal-rose-l"
        colorTop="#FCE3EA"
        colorMid="#E488A5"
        colorBottom="#B5476B"
        highlight="#FFFFFF"
        stringColor="#C89D54"
      />
    </div>
    <div className="hidden md:block absolute left-[6%] lg:left-[12%] top-[24%] w-14 md:w-16 lg:w-20 opacity-90 balloon-float-2">
      <SingleBalloon
        id="bal-gold-l"
        colorTop="#FFF6DC"
        colorMid="#E4C178"
        colorBottom="#B68737"
        highlight="#FFFDF7"
        stringColor="#C89D54"
      />
    </div>
    <div className="hidden lg:block absolute left-[2%] top-[44%] w-16 opacity-85 balloon-float-3">
      <SingleBalloon
        id="bal-pearl-l"
        colorTop="#FFFFFF"
        colorMid="#F7E4E8"
        colorBottom="#D9B0BA"
        highlight="#FFFFFF"
        stringColor="#D4AF63"
      />
    </div>

    {/* Right side cluster */}
    <div className="hidden sm:block absolute right-[1%] lg:right-[5%] top-[12%] w-16 md:w-20 lg:w-24 opacity-90 balloon-float-2">
      <SingleBalloon
        id="bal-gold-r"
        colorTop="#FFF6DC"
        colorMid="#DFB86B"
        colorBottom="#AE7E31"
        highlight="#FFFDF7"
        stringColor="#C89D54"
      />
    </div>
    <div className="hidden md:block absolute right-[6%] lg:right-[12%] top-[26%] w-14 md:w-16 lg:w-20 opacity-90 balloon-float-4">
      <SingleBalloon
        id="bal-rose-r"
        colorTop="#FDE2E9"
        colorMid="#DF809F"
        colorBottom="#A93C60"
        highlight="#FFFFFF"
        stringColor="#C89D54"
      />
    </div>
    <div className="hidden lg:block absolute right-[2.5%] top-[46%] w-16 opacity-85 balloon-float-1">
      <SingleBalloon
        id="bal-blush-r"
        colorTop="#FFF8F9"
        colorMid="#F4C5D3"
        colorBottom="#CE7E96"
        highlight="#FFFFFF"
        stringColor="#D4AF63"
      />
    </div>
  </div>
);
