import React from 'react';
import { Expand, PartyPopper, RotateCcw, Heart } from 'lucide-react';
import { FEATURED_TOGETHER_PHOTO } from '../data/memories';
import { GoldHeartFlourish, RoseCornerCluster, SparkleStar } from './Botanicals';

interface FinalCelebrationProps {
  onCelebrateAgain: () => void;
  onReplayFromStart: () => void;
  onViewFeaturedPhoto: () => void;
}

export const FinalCelebration: React.FC<FinalCelebrationProps> = ({
  onCelebrateAgain,
  onReplayFromStart,
  onViewFeaturedPhoto,
}) => {
  return (
    <section
      id="celebration"
      className="relative scroll-mt-16 py-24 sm:py-32 px-4 sm:px-6 overflow-hidden text-center"
      style={{
        background:
          'linear-gradient(165deg, #6E1C36 0%, #8C2647 42%, #5A182D 100%)',
      }}
      aria-labelledby="final-celebration-heading"
    >
      {/* Warm golden & blush bokeh celebration lights */}
      <div
        className="pointer-events-none absolute -top-24 left-[12%] w-80 h-80 rounded-full blur-3xl bokeh-breathe"
        style={{ background: 'radial-gradient(circle, rgba(244, 206, 128, 0.35), transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-[10%] w-96 h-96 rounded-full blur-3xl bokeh-breathe"
        style={{
          background: 'radial-gradient(circle, rgba(235, 160, 184, 0.32), transparent 70%)',
          animationDelay: '-2.8s',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] rounded-full blur-3xl opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(223, 190, 127, 0.35), transparent 72%)' }}
        aria-hidden="true"
      />

      {/* Twinkling golden sparkles */}
      {[
        { left: '8%', top: '20%', size: 'w-5 h-5', dur: '3.2s', delay: '0s' },
        { left: '19%', top: '68%', size: 'w-3.5 h-3.5', dur: '4.1s', delay: '-1.3s' },
        { left: '84%', top: '24%', size: 'w-5 h-5', dur: '3.7s', delay: '-0.8s' },
        { left: '91%', top: '64%', size: 'w-4 h-4', dur: '2.9s', delay: '-2.1s' },
        { left: '72%', top: '14%', size: 'w-3 h-3', dur: '4.5s', delay: '-1.7s' },
        { left: '28%', top: '14%', size: 'w-3.5 h-3.5', dur: '3.6s', delay: '-0.5s' },
      ].map((sp, i) => (
        <SparkleStar
          key={i}
          className={`pointer-events-none absolute text-[#F3DCB0] sparkle-twinkle ${sp.size}`}
          style={
            {
              left: sp.left,
              top: sp.top,
              '--sp-dur': sp.dur,
              '--sp-delay': sp.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Corner botanical roses */}
      <RoseCornerCluster className="hidden md:block pointer-events-none absolute -bottom-2 -left-4 w-36 lg:w-48 opacity-65 lg:opacity-85 z-0" />
      <RoseCornerCluster
        flip
        className="hidden md:block pointer-events-none absolute -bottom-2 -right-4 w-36 lg:w-48 opacity-65 lg:opacity-85 z-0"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <p className="text-xs sm:text-sm tracking-[0.24em] uppercase text-[#F3DCB0] font-medium mb-4">
          With All Our Love &amp; Honour
        </p>

        <h2
          id="final-celebration-heading"
          className="font-serif-display font-semibold fluid-finale-title tracking-[0.04em] text-[#FFF8EC] text-balance"
        >
          HAPPY BIRTHDAY, SALLY NJANGI!
        </h2>

        <div className="my-6">
          <GoldHeartFlourish className="opacity-90" />
        </div>

        <p className="font-serif-display italic text-xl sm:text-2xl md:text-[1.7rem] text-[#FCEBF0] leading-relaxed max-w-xl mx-auto">
          May this new chapter of your life be your most beautiful one yet.
        </p>

        <p className="mt-6 text-base sm:text-lg tracking-[0.08em] text-[#F5DFAF] font-medium">
          Keep shining. Keep believing. Keep inspiring.
        </p>

        <p className="mt-5 font-serif-display italic text-lg sm:text-xl text-[#F7DCE4] max-w-lg mx-auto">
          May God&apos;s goodness and mercy follow you all the days of your life.
        </p>

        {/* Special Featured Photograph Together */}
        <figure className="mt-12 sm:mt-14 max-w-md mx-auto">
          <div className="relative">
            {/* Soft golden halo behind portrait frame */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-xl blur-2xl opacity-55"
              style={{
                background:
                  'radial-gradient(circle, rgba(244, 214, 148, 0.55) 0%, rgba(235, 160, 184, 0.25) 55%, transparent 78%)',
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={onViewFeaturedPhoto}
              aria-label="Enlarge featured photograph of us together"
              className="group relative block w-full bg-[#FFFDF9] p-3 sm:p-4 rounded-[5px] border-2 border-[#EBD5A7]/85 shadow-[0_26px_60px_rgba(24,4,12,0.45)] transition-transform duration-300 ease-out hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF0D4] focus-visible:ring-offset-4 focus-visible:ring-offset-[#6E1C36]"
            >
              <div className="relative overflow-hidden rounded-[2px] ring-1 ring-[#C89D54]/40 bg-[#FAF0F2]">
                <img
                  src={FEATURED_TOGETHER_PHOTO.src}
                  alt={FEATURED_TOGETHER_PHOTO.alt}
                  width={FEATURED_TOGETHER_PHOTO.naturalWidth}
                  height={FEATURED_TOGETHER_PHOTO.naturalHeight}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                  className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FFFDF9]/92 text-[#7F213F] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-300 shadow-md"
                  aria-hidden="true"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>
          </div>

          <figcaption className="mt-7 font-serif-display italic text-lg sm:text-[1.24rem] leading-[1.78] text-[#FCEEF2] max-w-lg mx-auto">
            &ldquo;Of all the beautiful people one gets to meet in life, some become blessings we never take for granted. Thank you for being one of those people, Sally. Here&apos;s to more laughter, wisdom, beautiful memories and God&apos;s goodness. ❤️&rdquo;
          </figcaption>
        </figure>

        <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onCelebrateAgain}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] w-full sm:w-auto px-7 sm:px-8 py-3.5 text-[0.9375rem] sm:text-base font-medium text-[#5A182D] bg-gradient-to-b from-[#FAF0D4] to-[#E5C175] hover:from-[#FFF8E6] hover:to-[#DFB45F] rounded-full shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF0D4]"
          >
            <PartyPopper className="w-5 h-5 shrink-0" />
            Shower Golden Confetti
          </button>

          <button
            type="button"
            onClick={onReplayFromStart}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-3.5 text-sm font-medium text-[#FFF8EC] border border-[#EBD5A7]/55 hover:border-[#EBD5A7] hover:bg-white/10 rounded-full transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF0D4]"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            Replay Experience
          </button>
        </div>

        {/* Central closing sentiment */}
        <footer className="mt-16 pt-8 border-t border-[#EBD5A7]/25 max-w-xl mx-auto">
          <p className="font-script text-3xl sm:text-4xl text-[#F5DFAF] mb-2">
            With love and gratitude
          </p>
          <p className="text-sm sm:text-base text-[#F2D6DF] flex items-center justify-center gap-1.5 flex-wrap">
            <Heart className="w-3.5 h-3.5 fill-[#F0A4BA] text-[#F0A4BA] shrink-0" />
            <span>Sally, you are appreciated, you are celebrated, and your life is a beautiful blessing.</span>
          </p>
        </footer>
      </div>
    </section>
  );
};
