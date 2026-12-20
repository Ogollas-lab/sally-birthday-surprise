import React from 'react';
import { RoseCornerCluster } from './Botanicals';

interface GiftBoxProps {
  isOpen: boolean;
  onOpen: () => void;
}

/** Interactive luxury rose-pink keepsake gift box with champagne-gold satin ribbon */
export const GiftBox: React.FC<GiftBoxProps> = ({ isOpen, onOpen }) => {
  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Golden rising light beam revealed on open */}
      {isOpen && (
        <div
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-56 gift-rays-open"
          style={{
            background:
              'radial-gradient(ellipse at bottom, rgba(246, 222, 162, 0.85) 0%, rgba(244, 197, 211, 0.35) 45%, transparent 75%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Floating hearts burst when gift opens */}
      {isOpen && (
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-48 h-24 z-20" aria-hidden="true">
          {[
            { left: '22%', hx: '-26px', delay: '0s', size: 18, color: '#DC6B8E' },
            { left: '42%', hx: '-8px', delay: '0.18s', size: 22, color: '#D4AF63' },
            { left: '56%', hx: '12px', delay: '0.08s', size: 16, color: '#E88AA8' },
            { left: '72%', hx: '30px', delay: '0.26s', size: 20, color: '#C89D54' },
            { left: '50%', hx: '4px', delay: '0.34s', size: 15, color: '#B84266' },
          ].map((h, i) => (
            <svg
              key={i}
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              fill={h.color}
              className="absolute bottom-0 heart-burst"
              style={
                {
                  left: h.left,
                  animationDelay: h.delay,
                  '--hx': h.hx,
                } as React.CSSProperties
              }
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ))}
        </div>
      )}

      {/* Flanking botanical rose clusters */}
      <RoseCornerCluster className="hidden md:block pointer-events-none absolute -left-14 lg:-left-20 bottom-1 w-32 lg:w-40 opacity-90 z-10" />
      <RoseCornerCluster
        flip
        className="hidden md:block pointer-events-none absolute -right-14 lg:-right-20 bottom-1 w-32 lg:w-40 opacity-90 z-10"
      />

      <button
        type="button"
        onClick={onOpen}
        aria-label={isOpen ? 'Birthday gift box opened' : 'Click to open your special birthday gift box'}
        className={`relative z-10 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] focus-visible:ring-offset-4 rounded-2xl transition-transform duration-300 ${
          !isOpen ? 'gift-idle hover:scale-[1.03]' : ''
        }`}
      >
        <svg
          viewBox="0 0 280 250"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-48 sm:w-64 md:w-72 h-auto drop-shadow-[0_22px_34px_rgba(142,40,72,0.2)]"
        >
          <defs>
            <linearGradient id="boxFrontLeft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E4668E" />
              <stop offset="55%" stopColor="#C8436D" />
              <stop offset="100%" stopColor="#9E2A4E" />
            </linearGradient>
            <linearGradient id="boxFrontRight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#B83860" />
              <stop offset="100%" stopColor="#841F3E" />
            </linearGradient>
            <linearGradient id="boxInsideGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF7DE" />
              <stop offset="100%" stopColor="#F2CE82" />
            </linearGradient>
            <linearGradient id="satinGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAEDC8" />
              <stop offset="45%" stopColor="#DFB86B" />
              <stop offset="100%" stopColor="#B08132" />
            </linearGradient>
            <linearGradient id="satinGoldVert" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F7E5B4" />
              <stop offset="55%" stopColor="#D3A550" />
              <stop offset="100%" stopColor="#A67629" />
            </linearGradient>
            <linearGradient id="lidTopGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F285A8" />
              <stop offset="100%" stopColor="#C9456E" />
            </linearGradient>
          </defs>

          {/* Soft floor shadow */}
          <ellipse cx="140" cy="232" rx="92" ry="13" fill="#6E283F" opacity="0.18" />

          {/* Box base interior rim (visible glow when lid lifts) */}
          <polygon points="62,130 140,104 218,130 140,156" fill={isOpen ? 'url(#boxInsideGlow)' : '#781E3B'} />

          {/* Left base wall */}
          <polygon points="62,130 140,156 140,232 62,202" fill="url(#boxFrontLeft)" />
          {/* Right base wall */}
          <polygon points="218,130 140,156 140,232 218,202" fill="url(#boxFrontRight)" />

          {/* Vertical gold satin ribbon on left face */}
          <polygon points="94,141 110,146 110,221 94,215" fill="url(#satinGoldVert)" />
          {/* Vertical gold satin ribbon on right face */}
          <polygon points="170,146 186,141 186,215 170,221" fill="url(#satinGoldVert)" opacity="0.92" />

          {/* Gold foil hairline border accents on base */}
          <path d="M62 202L140 232L218 202" stroke="#E8C984" strokeWidth="1.2" opacity="0.6" />

          {/* Subtle golden sparkle emerging inside when opened */}
          {isOpen && (
            <g className="sparkle-twinkle">
              <circle cx="140" cy="118" r="14" fill="#FFF7DE" opacity="0.85" />
              <path
                d="M140 94L143 110L159 113L143 116L140 132L137 116L121 113L137 110L140 94Z"
                fill="#FFFFFF"
              />
            </g>
          )}

          {/* Animated Lid Group */}
          <g className={`gift-lid ${isOpen ? 'gift-lid-open' : ''}`}>
            {/* Lid left side */}
            <polygon points="50,114 140,144 140,168 50,136" fill="url(#boxFrontLeft)" />
            {/* Lid right side */}
            <polygon points="230,114 140,144 140,168 230,136" fill="url(#boxFrontRight)" />
            {/* Lid top surface */}
            <polygon points="50,114 140,84 230,114 140,144" fill="url(#lidTopGrad)" />

            {/* Crossed satin gold ribbons across lid top */}
            <polygon points="84,102 104,96 196,126 176,132" fill="url(#satinGold)" />
            <polygon points="176,96 196,102 104,132 84,126" fill="url(#satinGold)" opacity="0.95" />

            {/* Lid rim ribbons */}
            <polygon points="88,127 104,132 104,155 88,149" fill="url(#satinGoldVert)" />
            <polygon points="176,132 192,127 192,149 176,155" fill="url(#satinGoldVert)" opacity="0.92" />

            {/* Subtle gold lid top outline */}
            <polygon points="50,114 140,84 230,114 140,144" stroke="#F4DFB0" strokeWidth="1" fill="none" opacity="0.7" />
          </g>

          {/* Sculpted satin champagne-gold bow */}
          <g className={`gift-bow ${isOpen ? 'gift-bow-open' : ''}`}>
            {/* Ribbon tails */}
            <path d="M132 110C114 114 102 126 94 138L108 135C116 125 126 116 136 114Z" fill="#C89D54" />
            <path d="M148 110C166 114 178 126 186 138L172 135C164 125 154 116 144 114Z" fill="#B58433" />
            {/* Left loop */}
            <path
              d="M140 104C116 74 78 72 86 98C92 116 122 112 140 104Z"
              fill="url(#satinGold)"
              stroke="#B58433"
              strokeWidth="0.9"
            />
            <path
              d="M130 101C114 86 96 86 98 96C100 105 118 106 130 101Z"
              fill="#B28031"
              opacity="0.38"
            />
            {/* Right loop */}
            <path
              d="M140 104C164 74 202 72 194 98C188 116 158 112 140 104Z"
              fill="url(#satinGold)"
              stroke="#B58433"
              strokeWidth="0.9"
            />
            <path
              d="M150 101C166 86 184 86 182 96C180 105 162 106 150 101Z"
              fill="#B28031"
              opacity="0.38"
            />
            {/* Upper center loops for lush couture look */}
            <path
              d="M140 101C124 64 102 58 109 78C113 92 128 97 140 101Z"
              fill="#F8E7BE"
              stroke="#C89D54"
              strokeWidth="0.8"
            />
            <path
              d="M140 101C156 64 178 58 171 78C167 92 152 97 140 101Z"
              fill="#ECCF8B"
              stroke="#C89D54"
              strokeWidth="0.8"
            />
            {/* Bow center satin knot */}
            <ellipse cx="140" cy="102" rx="12" ry="9" fill="url(#satinGold)" stroke="#A67629" strokeWidth="1" />
          </g>
        </svg>
      </button>

      {!isOpen && (
        <p className="mt-2 font-serif-display italic text-base sm:text-lg text-[#7F213F]">
          Tap the gift box to unwrap your letter
        </p>
      )}
    </div>
  );
};
