import React, { useState } from 'react';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { pianoEngine } from '../audio/pianoEngine';

interface BirthdayCakeProps {
  onAllBlownOut?: () => void;
}

const CANDLES = [
  { id: 0, x: 146, topY: 70, color: '#F29BB3', stripe: '#FFFDF8' },
  { id: 1, x: 168, topY: 59, color: '#E0BA6D', stripe: '#FFF9E8' },
  { id: 2, x: 190, topY: 52, color: '#DC7596', stripe: '#FFF6F8' },
  { id: 3, x: 212, topY: 48, color: '#E7C57E', stripe: '#FFFDF5' },
  { id: 4, x: 234, topY: 52, color: '#F094B0', stripe: '#FFFDF8' },
  { id: 5, x: 256, topY: 59, color: '#DFBA6E', stripe: '#FFF9E8' },
  { id: 6, x: 278, topY: 70, color: '#D76F90', stripe: '#FFF6F8' },
];

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ onAllBlownOut }) => {
  const [litCandles, setLitCandles] = useState<boolean[]>(() => CANDLES.map(() => true));
  const [wishMade, setWishMade] = useState(false);

  const litCount = litCandles.filter(Boolean).length;

  const extinguishOne = (index: number) => {
    if (!litCandles[index]) return;
    const next = litCandles.map((lit, i) => (i === index ? false : lit));
    setLitCandles(next);

    if (next.every((lit) => !lit)) {
      setWishMade(true);
      pianoEngine.playChime('wish');
      onAllBlownOut?.();
    }
  };

  const blowOutAll = () => {
    if (litCount === 0) return;
    setLitCandles(CANDLES.map(() => false));
    setWishMade(true);
    pianoEngine.playChime('wish');
    onAllBlownOut?.();
  };

  const relightAll = () => {
    setLitCandles(CANDLES.map(() => true));
    setWishMade(false);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[440px] cake-landscape-compact mx-auto select-none">
        {/* Soft warm ambient glow behind lit candles */}
        <div
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-72 h-40 rounded-full blur-3xl transition-opacity duration-700 ${
            litCount > 0 ? 'opacity-85' : 'opacity-20'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(255, 224, 150, 0.7) 0%, rgba(244, 180, 198, 0.3) 55%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 424 316"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto relative z-10 drop-shadow-[0_18px_32px_rgba(125,45,70,0.14)]"
          role="img"
          aria-label="Birthday cake with seven interactive glowing candles"
        >
          <defs>
            <linearGradient id="cakeCreamGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F8E9DD" />
              <stop offset="28%" stopColor="#FFFDF9" />
              <stop offset="72%" stopColor="#FFF8F0" />
              <stop offset="100%" stopColor="#EED9C9" />
            </linearGradient>
            <linearGradient id="cakeBlushTier" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EAB8C7" />
              <stop offset="30%" stopColor="#FDEAF0" />
              <stop offset="70%" stopColor="#F7D5E0" />
              <stop offset="100%" stopColor="#DF9FB3" />
            </linearGradient>
            <linearGradient id="berryDripGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D66286" />
              <stop offset="65%" stopColor="#BC456A" />
              <stop offset="100%" stopColor="#9E3154" />
            </linearGradient>
            <linearGradient id="standPorcelain" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E9D6B7" />
              <stop offset="25%" stopColor="#FFFDF9" />
              <stop offset="55%" stopColor="#F8EFE2" />
              <stop offset="85%" stopColor="#DFC69E" />
              <stop offset="100%" stopColor="#C8A56E" />
            </linearGradient>
            <radialGradient id="candleGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF6C4" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#F7BD5A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F7BD5A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="flameOuter" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#D96B27" />
              <stop offset="45%" stopColor="#F6AF3E" />
              <stop offset="100%" stopColor="#FFF4B5" />
            </linearGradient>
            <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B88A44" />
              <stop offset="35%" stopColor="#EBD5A7" />
              <stop offset="65%" stopColor="#C89D54" />
              <stop offset="100%" stopColor="#9B6F2B" />
            </linearGradient>
          </defs>

          {/* Soft tabletop shadow */}
          <ellipse cx="212" cy="296" rx="140" ry="12" fill="#8C485C" opacity="0.14" />

          {/* Porcelain & champagne-gold pedestal stand */}
          <path d="M138 294C138 282 170 276 212 276C254 276 286 282 286 294H138Z" fill="url(#standPorcelain)" />
          <path d="M188 278C194 266 196 256 196 248H228C228 256 230 266 236 278H188Z" fill="url(#standPorcelain)" />
          <ellipse cx="212" cy="249" rx="158" ry="16" fill="url(#standPorcelain)" stroke="#CFA968" strokeWidth="1.2" />
          <ellipse cx="212" cy="246" rx="152" ry="12" fill="#FFFDF9" opacity="0.7" />

          {/* Base Cake Tier (Wide Ivory Cream) */}
          <path
            d="M84 182C84 182 84 234 84 237C84 249 141 255 212 255C283 255 340 249 340 237V182H84Z"
            fill="url(#cakeCreamGrad)"
          />
          {/* Gold leaf delicate bottom ribbon trim */}
          <path
            d="M84 233C118 244 162 248 212 248C262 248 306 244 340 233"
            stroke="url(#goldTrim)"
            strokeWidth="3.5"
            fill="none"
          />
          <ellipse cx="212" cy="182" rx="128" ry="20" fill="#FFF7EF" />

          {/* Pearl border around lower tier base */}
          {Array.from({ length: 17 }).map((_, i) => {
            const t = (i / 16) * Math.PI;
            const px = 212 - Math.cos(t) * 124;
            const py = 242 + Math.sin(t) * 11;
            return <circle key={`pearl-${i}`} cx={px} cy={py} r="4.2" fill="#FFFBF5" stroke="#E0C398" strokeWidth="0.7" />;
          })}

          {/* Rose-berry drip icing on base tier */}
          <path
            d="M84 182C84 196 141 204 212 204C283 204 340 196 340 182
               L340 197C334 202 329 200 326 196C322 192 319 206 314 211C308 215 304 200 298 201
               C291 202 287 224 281 224C275 224 273 204 265 204C257 204 252 218 246 218
               C240 218 236 205 228 205C220 205 218 228 212 228C206 228 204 205 196 205
               C188 205 184 217 178 217C171 217 166 204 159 204C151 204 148 225 141 225
               C134 225 130 202 123 201C116 200 112 214 106 210C100 205 97 192 92 197C88 200 84 197 84 182Z"
            fill="url(#berryDripGrad)"
          />

          {/* Decorative blush roses nestled on base tier */}
          {[
            { cx: 102, cy: 185, s: 1 },
            { cx: 322, cy: 185, s: 1 },
            { cx: 142, cy: 196, s: 0.78 },
            { cx: 282, cy: 196, s: 0.78 },
          ].map((r, i) => (
            <g key={`tier-rose-${i}`} transform={`translate(${r.cx} ${r.cy}) scale(${r.s})`}>
              <ellipse cx="-10" cy="4" rx="8" ry="4" transform="rotate(-25 -10 4)" fill="#8CA080" opacity="0.9" />
              <ellipse cx="10" cy="4" rx="8" ry="4" transform="rotate(25 10 4)" fill="#8CA080" opacity="0.9" />
              <circle cx="0" cy="0" r="10.5" fill="#EA9DB3" />
              <circle cx="0" cy="-0.5" r="7" fill="#F8CDD9" />
              <path d="M-4 -1C-2 -5 4 -4 4 0C4 3 0 4 -2 2" stroke="#B84B6D" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>
          ))}

          {/* Top Cake Tier (Soft Blush Silk) */}
          <path
            d="M122 114V176C122 187 162 193 212 193C262 193 302 187 302 176V114H122Z"
            fill="url(#cakeBlushTier)"
          />
          <ellipse cx="212" cy="114" rx="90" ry="16" fill="#FFF8F4" />

          {/* Champagne gold sash around top tier */}
          <path
            d="M122 170C150 180 180 184 212 184C244 184 274 180 302 170"
            stroke="url(#goldTrim)"
            strokeWidth="2.8"
            fill="none"
          />

          {/* White whipped buttercream top crown drips */}
          <path
            d="M122 114C122 125 162 132 212 132C262 132 302 125 302 114
               L302 126C296 130 291 128 286 125C281 122 278 139 272 139C266 139 262 128 256 128
               C249 128 245 147 238 147C231 147 228 131 221 131C214 131 212 142 206 142
               C199 142 196 130 188 130C181 130 177 148 170 148C163 148 160 128 152 128
               C145 128 141 139 135 138C129 137 125 128 122 126V114Z"
            fill="#FFFDF9"
          />

          {/* Tiny golden sugar sprinkles on top tier */}
          {[
            [144, 154], [166, 162], [192, 156], [216, 166], [242, 158], [268, 162], [286, 152],
            [128, 224], [164, 232], [198, 228], [234, 234], [268, 226], [306, 222],
          ].map(([sx, sy], i) => (
            <circle key={`spr-${i}`} cx={sx} cy={sy} r={i % 2 === 0 ? 2.4 : 1.8} fill={i % 3 === 0 ? '#D4AF63' : '#DC7596'} opacity="0.82" />
          ))}

          {/* Top cream rosettes */}
          {[140, 160, 180, 200, 224, 244, 264, 284].map((rx, i) => (
            <circle
              key={`rosette-${i}`}
              cx={rx}
              cy={115 + Math.abs(i - 3.5) * 1.4}
              r="7.5"
              fill={i % 2 === 0 ? '#FFFDF9' : '#FBE4EC'}
              stroke="#E9C9D3"
              strokeWidth="0.6"
            />
          ))}

          {/* Seven individually interactive candles */}
          {CANDLES.map((candle, idx) => {
            const isLit = litCandles[idx];
            const candleBottom = 111 - Math.abs(idx - 3) * 0.6;
            const candleHeight = candleBottom - candle.topY;

            return (
              <g
                key={candle.id}
                onClick={() => extinguishOne(idx)}
                className={isLit ? 'cursor-pointer' : 'cursor-default'}
                role="button"
                tabIndex={isLit ? 0 : -1}
                aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                onKeyDown={(e) => {
                  if (isLit && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    extinguishOne(idx);
                  }
                }}
              >
                {/* Invisible wider & taller hit target for effortless mobile tapping without overlapping neighbors */}
                <rect x={candle.x - 11} y={candle.topY - 34} width="22" height={candleHeight + 42} fill="transparent" />

                {/* Candle body */}
                <rect
                  x={candle.x - 4.5}
                  y={candle.topY}
                  width="9"
                  height={candleHeight}
                  rx="2.5"
                  fill={candle.color}
                />
                {/* Diagonal luxury candy stripes */}
                <path
                  d={`M${candle.x - 4.5} ${candle.topY + 11}L${candle.x + 4.5} ${candle.topY + 5}
                      M${candle.x - 4.5} ${candle.topY + 23}L${candle.x + 4.5} ${candle.topY + 17}
                      M${candle.x - 4.5} ${candle.topY + 35}L${candle.x + 4.5} ${candle.topY + 29}`}
                  stroke={candle.stripe}
                  strokeWidth="2.2"
                  strokeOpacity="0.82"
                />
                {/* Candle wick */}
                <line
                  x1={candle.x}
                  y1={candle.topY}
                  x2={candle.x}
                  y2={candle.topY - 6}
                  stroke="#4C2A35"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Active glowing flame or wispy smoke */}
                {isLit ? (
                  <g>
                    <circle
                      cx={candle.x}
                      cy={candle.topY - 14}
                      r="17"
                      fill="url(#candleGlow)"
                      className="halo-anim"
                      style={{ animationDelay: `${idx * 0.25}s` }}
                    />
                    <g className="flame-anim" style={{ animationDelay: `${idx * 0.17}s` }}>
                      <path
                        d={`M${candle.x} ${candle.topY - 27}
                            C${candle.x + 6} ${candle.topY - 18} ${candle.x + 6} ${candle.topY - 8} ${candle.x} ${candle.topY - 6}
                            C${candle.x - 6} ${candle.topY - 8} ${candle.x - 6} ${candle.topY - 18} ${candle.x} ${candle.topY - 27}Z`}
                        fill="url(#flameOuter)"
                      />
                      <path
                        d={`M${candle.x} ${candle.topY - 20}
                            C${candle.x + 2.6} ${candle.topY - 14} ${candle.x + 2.6} ${candle.topY - 9} ${candle.x} ${candle.topY - 8}
                            C${candle.x - 2.6} ${candle.topY - 9} ${candle.x - 2.6} ${candle.topY - 14} ${candle.x} ${candle.topY - 20}Z`}
                        fill="#FFFDF2"
                      />
                    </g>
                  </g>
                ) : (
                  <g className="smoke-anim">
                    <circle cx={candle.x} cy={candle.topY - 10} r="3.5" fill="#C9BCC0" opacity="0.5" />
                    <circle cx={candle.x + 3} cy={candle.topY - 18} r="4.5" fill="#D9CED1" opacity="0.35" />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Subtle interactive candle controls */}
      <div className="mt-3 flex flex-col items-center gap-2 px-2 w-full">
        {wishMade ? (
          <div className="flex flex-col items-center gap-2.5 para-reveal max-w-md">
            <p className="font-serif-display italic text-[1.0625rem] sm:text-xl text-[#8A2646] flex items-center justify-center gap-2 text-center leading-snug">
              <Sparkles className="w-4 h-4 text-[#C89D54] shrink-0" />
              <span>May every prayer and wish in your heart come true, Sally.</span>
              <Sparkles className="w-4 h-4 text-[#C89D54] shrink-0" />
            </p>
            <button
              type="button"
              onClick={relightAll}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] text-sm font-medium text-[#7F213F] hover:text-[#4C2A35] underline underline-offset-4 decoration-[#C89D54]/70 transition-colors cursor-pointer whitespace-nowrap px-4 py-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              Relight Candles
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={blowOutAll}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] max-w-full px-4 sm:px-5 py-2.5 text-[0.875rem] font-medium text-[#7F213F] bg-[#FFFDF9]/92 border border-[#DFBE7F] rounded-full shadow-sm hover:bg-[#FDF2F4] hover:border-[#C89D54] transition-all cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
            >
              <Flame className="w-4 h-4 text-[#C89D54] shrink-0" />
              <span>Make a Wish &amp; Blow Out Candles</span>
            </button>
            <span className="text-xs text-[#74545E]">
              or tap any glowing candle
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
