import React, { useEffect, useState } from 'react';
import { Gift, RotateCcw, ArrowDown } from 'lucide-react';
import { GiftBox } from './GiftBox';
import { GoldCornerFiligree, GoldHeartFlourish, RoseCornerCluster } from './Botanicals';

interface LetterSectionProps {
  giftOpened: boolean;
  onOpenGift: () => void;
  onReplayGift: () => void;
  onContinueToPrayer: () => void;
}

const LETTER_PARAGRAPHS = [
  'Today, I want to take a moment to celebrate you.',
  'Some people make the world a little brighter simply by being who they are, and you are one of those special people.',
  'I celebrate your beautiful heart, your strength, your grace and the dedication with which you serve God and touch the lives of others.',
  'May you never lose sight of how valuable you are. May the kindness you share return to you in countless beautiful ways.',
  'I pray that this new chapter brings you unexpected joy, beautiful opportunities, renewed strength and countless reasons to smile.',
  'May God continue to guide your steps, strengthen your faith, enlarge your territory and fulfil the beautiful plans He has for your life.',
  'Today, I hope you feel celebrated, appreciated, cherished and reminded that your life is a blessing.',
];

export const LetterSection: React.FC<LetterSectionProps> = ({
  giftOpened,
  onOpenGift,
  onReplayGift,
  onContinueToPrayer,
}) => {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!giftOpened) {
      setVisibleCount(0);
      return;
    }

    // Progressively unfold each heartfelt paragraph after the gift lid opens
    const startDelay = window.setTimeout(() => {
      setVisibleCount(1);
    }, 350);

    const interval = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= LETTER_PARAGRAPHS.length + 2) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 620);

    return () => {
      window.clearTimeout(startDelay);
      window.clearInterval(interval);
    };
  }, [giftOpened]);

  const isFullyRevealed = visibleCount >= LETTER_PARAGRAPHS.length + 2;

  return (
    <section
      id="letter"
      className="relative scroll-mt-16 py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip"
      aria-labelledby="letter-section-heading"
    >
      {/* Subtle blush radial glow behind gift stage */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-16 w-[620px] max-w-full h-[380px] rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(246, 206, 218, 0.72) 0%, rgba(248, 232, 196, 0.45) 48%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#A87D37] font-medium mb-3">
            The Main Surprise
          </p>
          <h2
            id="letter-section-heading"
            className="font-script fluid-section-script text-[#9B2C4E] text-balance"
          >
            {giftOpened ? 'A Letter From the Heart' : 'Your Special Gift Awaits'}
          </h2>
          <GoldHeartFlourish className="mt-2" />
        </div>

        {/* Centerpiece interactive gift box */}
        <div className="mb-12 sm:mb-14">
          <GiftBox isOpen={giftOpened} onOpen={onOpenGift} />
        </div>

        {/* Unfolding premium stationery letter */}
        {giftOpened ? (
          <div className="letter-unfold relative max-w-[740px] mx-auto">
            {/* Subtle corner rose embellishments hugging the stationery card */}
            <RoseCornerCluster className="hidden lg:block pointer-events-none absolute -top-10 -left-12 w-32 z-20 opacity-95" />
            <RoseCornerCluster
              flip
              className="hidden lg:block pointer-events-none absolute -bottom-10 -right-12 w-32 z-20 opacity-95"
            />

            <article className="paper-texture relative rounded-sm border border-[#DFBE7F]/80 shadow-[0_28px_64px_rgba(95,38,56,0.12)] px-5 py-9 sm:px-14 sm:py-14 md:px-16 md:py-16">
              {/* Inner delicate gold stationery border */}
              <div
                className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-[#C89D54]/30"
                aria-hidden="true"
              />
              <GoldCornerFiligree position="tl" />
              <GoldCornerFiligree position="tr" />
              <GoldCornerFiligree position="bl" />
              <GoldCornerFiligree position="br" />

              {/* Wax Seal Monogram Crest */}
              <div className="relative z-10 flex justify-center -mt-16 sm:-mt-20 mb-6">
                <div
                  className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full flex items-center justify-center shadow-[0_10px_24px_rgba(140,34,64,0.3)] border-2 border-[#EBD5A7]"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, #D96B8D 0%, #9E2A4E 65%, #731B37 100%)',
                  }}
                  aria-hidden="true"
                >
                  <span className="font-script text-3xl sm:text-4xl text-[#FAF0D7] leading-none pt-1">
                    S
                  </span>
                </div>
              </div>

              <header className="text-center mb-8 sm:mb-10">
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#7F213F] tracking-wide">
                  A Letter From the Heart
                </h3>
                <div className="mt-3 mx-auto w-20 h-px bg-gradient-to-r from-transparent via-[#C89D54] to-transparent" />
              </header>

              <div className="font-serif-display fluid-body-serif text-[#3E242D] space-y-5 sm:space-y-6 break-words">
                <p className="font-script text-[1.95rem] sm:text-4xl text-[#9B2C4E] mb-2">
                  Dear Sally,
                </p>

                {LETTER_PARAGRAPHS.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`transition-all duration-700 ${
                      visibleCount > index
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-3 pointer-events-none'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}

                <div
                  className={`pt-4 transition-all duration-700 ${
                    visibleCount >= LETTER_PARAGRAPHS.length + 1
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3'
                  }`}
                >
                  <p className="font-script text-3xl sm:text-4xl text-[#9B2C4E]">
                    Happy Birthday, Sally!
                  </p>
                </div>

                <div
                  className={`pt-2 transition-all duration-700 ${
                    visibleCount >= LETTER_PARAGRAPHS.length + 2
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3'
                  }`}
                >
                  <p className="italic text-[#6E4F58] text-lg sm:text-xl">
                    With love, appreciation and warmest wishes.
                  </p>
                </div>
              </div>

              {/* Letter actions */}
              <div className="relative z-10 mt-10 pt-7 border-t border-[#DFBE7F]/45 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {!isFullyRevealed && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(LETTER_PARAGRAPHS.length + 2)}
                    className="min-h-[44px] text-sm font-medium text-[#7F213F] hover:text-[#4C2A35] underline underline-offset-4 decoration-[#C89D54] px-3 py-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded"
                  >
                    Show Full Letter
                  </button>
                )}

                <button
                  type="button"
                  onClick={onContinueToPrayer}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 py-2.5 text-sm font-medium text-white bg-[#9B2C4E] hover:bg-[#7F213F] rounded-full shadow-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
                >
                  See Our Beautiful Memories
                  <ArrowDown className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onReplayGift}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] text-sm font-medium text-[#6E4F58] hover:text-[#7F213F] px-3 py-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  Replay Gift
                </button>
              </div>
            </article>
          </div>
        ) : (
          <div className="text-center mt-4 px-2">
            <button
              type="button"
              onClick={onOpenGift}
              className="btn-surprise inline-flex items-center justify-center gap-2.5 min-h-[48px] max-w-full px-6 sm:px-8 py-3.5 sm:py-4 text-[0.9375rem] sm:text-base font-medium text-white rounded-full cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] focus-visible:ring-offset-2"
            >
              <Gift className="w-5 h-5 shrink-0" />
              <span>Unwrap Your Letter From the Heart</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
