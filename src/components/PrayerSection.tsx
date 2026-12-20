import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { GoldCornerFiligree, RoseCornerCluster, SparkleStar } from './Botanicals';
import { pianoEngine } from '../audio/pianoEngine';

interface PrayerSectionProps {
  onAmen?: () => void;
}

const PRAYER_LINES = [
  "Thank You for the beautiful gift of Sally's life.",
  'As she celebrates another year, may Your grace surround her, Your wisdom guide her and Your peace fill her heart.',
  'Strengthen her wherever she feels weary. Open doors that no one can shut. Give her courage for every new assignment and wisdom for every decision.',
  'May her ministry continue to bear fruit, may her dreams align with Your purpose and may this new chapter bring testimonies beyond her expectations.',
  'May she experience Your goodness in every area of her life.',
  'Let her days be filled with laughter, meaningful relationships, good health, divine favour and abundant blessings.',
];

const BLESSINGS = [
  {
    title: 'Grace',
    note: 'May God’s unfailing grace meet you in every season and make every crooked path straight.',
  },
  {
    title: 'Joy',
    note: 'May your days be crowned with genuine laughter, lightness of spirit, and quiet peace.',
  },
  {
    title: 'Ministry',
    note: 'May every seed you faithfully sow in love and service return with an abundant harvest.',
  },
  {
    title: 'Testimonies',
    note: 'May this new year bring joyful answers to prayers whispered softly in faith.',
  },
];

export const PrayerSection: React.FC<PrayerSectionProps> = ({ onAmen }) => {
  const [amenSaid, setAmenSaid] = useState(false);
  const [activeBlessing, setActiveBlessing] = useState<string | null>('Grace');

  const handleAmen = () => {
    setAmenSaid(true);
    pianoEngine.playChime('amen');
    onAmen?.();
  };

  return (
    <section
      id="prayer"
      className="relative scroll-mt-16 py-22 sm:py-30 px-4 sm:px-6 overflow-x-clip"
      style={{
        background:
          'linear-gradient(180deg, rgba(253,245,232,0.5) 0%, rgba(252,238,208,0.52) 50%, rgba(253,242,244,0.65) 100%)',
      }}
      aria-labelledby="prayer-heading"
    >
      {/* Peaceful golden sanctuary radiance */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] max-w-full h-[540px] rounded-full blur-3xl bokeh-breathe"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 214, 148, 0.45) 0%, rgba(252, 232, 214, 0.25) 55%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle twinkling golden light accents */}
      <SparkleStar
        className="pointer-events-none hidden sm:block absolute left-[10%] top-[18%] w-5 h-5 text-[#D4AF63]/70 sparkle-twinkle"
        style={{ '--sp-dur': '3.8s', '--sp-delay': '-0.6s' } as React.CSSProperties}
      />
      <SparkleStar
        className="pointer-events-none hidden sm:block absolute right-[12%] top-[24%] w-4 h-4 text-[#C89D54]/75 sparkle-twinkle"
        style={{ '--sp-dur': '4.4s', '--sp-delay': '-1.8s' } as React.CSSProperties}
      />
      <SparkleStar
        className="pointer-events-none hidden sm:block absolute left-[15%] bottom-[22%] w-4 h-4 text-[#DFBE7F]/80 sparkle-twinkle"
        style={{ '--sp-dur': '3.4s', '--sp-delay': '-1.1s' } as React.CSSProperties}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A87D37] font-medium mb-3">
            Blessing &amp; Faith
          </p>
          <h2
            id="prayer-heading"
            className="font-serif-display fluid-section-serif font-semibold text-[#5E2839] text-balance"
          >
            A Special Prayer for You
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3 text-[#C89D54]" aria-hidden="true">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C89D54]" />
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 3v18M7 9h10" strokeLinecap="round" />
            </svg>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C89D54]" />
          </div>
        </div>

        {/* Sanctuary Prayer Card */}
        <div className="relative bg-[#FFFDF8]/92 backdrop-blur-sm rounded-sm border border-[#DFBE7F]/85 shadow-[0_24px_56px_rgba(162,118,52,0.13)] px-5 py-9 sm:px-14 sm:py-14">
          <GoldCornerFiligree position="tl" />
          <GoldCornerFiligree position="tr" />
          <GoldCornerFiligree position="bl" />
          <GoldCornerFiligree position="br" />
          <RoseCornerCluster className="hidden lg:block pointer-events-none absolute -top-12 -right-14 w-32 opacity-85" />

          <div className="font-serif-display fluid-body-serif text-[#3E242D] text-center space-y-5 max-w-[60ch] mx-auto break-words">
            <p className="font-script text-[1.95rem] sm:text-4xl text-[#9A6F2B]">
              Dear Heavenly Father,
            </p>
            {PRAYER_LINES.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
            <p className="font-serif-display italic font-semibold text-xl sm:text-2xl text-[#8A2646] pt-2">
              In Jesus&apos; name, Amen.
            </p>
          </div>

          {/* Interactive Amen Moment */}
          <div className="mt-8 flex flex-col items-center">
            {amenSaid ? (
              <div className="para-reveal text-center flex flex-col items-center gap-1.5">
                <p className="inline-flex items-center gap-2 font-serif-display italic text-lg sm:text-xl text-[#8A2646]">
                  <Heart className="w-4 h-4 fill-[#B84266] text-[#B84266]" />
                  Amen. May His favour shine brightly upon your path all year long.
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAmen}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] max-w-full px-5 sm:px-7 py-2.5 text-sm font-medium text-[#6B4B19] bg-gradient-to-b from-[#FAF0D4] to-[#E9CB89] hover:from-[#FDF5DE] hover:to-[#E2BF73] border border-[#C89D54] rounded-full shadow-sm transition-all cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
              >
                <Sparkles className="w-4 h-4 text-[#9A6F2B] shrink-0" />
                <span>Receive This Prayer · Amen</span>
              </button>
            )}
          </div>
        </div>

        {/* Scripture Highlight — Proverbs 31:25 */}
        <blockquote className="mt-12 sm:mt-14 text-center max-w-2xl mx-auto px-4">
          <div className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-[#C89D54] to-transparent mb-6" />
          <p className="font-serif-display italic text-2xl sm:text-[1.95rem] leading-[1.45] text-[#6B213A] text-balance">
            &ldquo;She is clothed with strength and dignity; she can laugh at the days to come.&rdquo;
          </p>
          <footer className="mt-4 text-sm tracking-[0.18em] uppercase text-[#9A6F2B] font-medium">
            Proverbs 31:25
          </footer>
          <div className="w-24 h-px mx-auto bg-gradient-to-r from-transparent via-[#C89D54] to-transparent mt-6" />
        </blockquote>

        {/* Quiet Interactive Keepsake Blessings */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-[#DFBE7F]/45 text-center">
          <p className="text-xs sm:text-sm tracking-[0.16em] uppercase text-[#74545E] mb-5">
            Four Wishes Spoken Over Your New Year
          </p>
          <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-6 max-w-md sm:max-w-none mx-auto">
            {BLESSINGS.map((b) => {
              const selected = activeBlessing === b.title;
              return (
                <button
                  key={b.title}
                  type="button"
                  onClick={() => setActiveBlessing(b.title)}
                  className={`min-h-[44px] px-4 sm:px-5 py-2 text-sm font-medium rounded-full transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] ${
                    selected
                      ? 'bg-[#9B2C4E] text-white shadow-sm'
                      : 'bg-[#FFFDF9]/85 text-[#5E2839] border border-[#DFBE7F]/80 hover:border-[#C89D54]'
                  }`}
                >
                  {b.title}
                </button>
              );
            })}
          </div>
          <p
            key={activeBlessing}
            className="para-reveal font-serif-display italic text-xl sm:text-2xl text-[#4C2A35] max-w-xl mx-auto min-h-[3.5rem]"
          >
            {BLESSINGS.find((b) => b.title === activeBlessing)?.note}
          </p>
        </div>
      </div>
    </section>
  );
};
