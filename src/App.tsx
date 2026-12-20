import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Gift, Menu, Sparkles, X } from 'lucide-react';
import { pianoEngine } from './audio/pianoEngine';
import { HeroBalloons } from './components/Balloons';
import { BirthdayCake } from './components/BirthdayCake';
import { GoldHeartFlourish, SparkleStar } from './components/Botanicals';
import { AmbientPetals, ConfettiCanvas, type ConfettiCanvasHandle } from './components/CelebrationEffects';
import { FinalCelebration } from './components/FinalCelebration';
import { LetterSection } from './components/LetterSection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { MusicControl } from './components/MusicControl';
import { PrayerSection } from './components/PrayerSection';
import { FEATURED_TOGETHER_PHOTO_ID, MEMORIES_PHOTOS } from './data/memories';

export default function App() {
  const [giftOpened, setGiftOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const confettiRef = useRef<ConfettiCanvasHandle | null>(null);
  const timersRef = useRef<number[]>([]);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  const navItems = [
    { id: 'welcome', label: 'Welcome' },
    { id: 'letter', label: 'The Letter' },
    { id: 'memories', label: 'Memories' },
    { id: 'prayer', label: 'Prayer' },
    { id: 'celebration', label: 'Celebration' },
  ];

  const featuredPhotoIndex = Math.max(
    0,
    MEMORIES_PHOTOS.findIndex((p) => p.id === FEATURED_TOGETHER_PHOTO_ID)
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      pianoEngine.pause();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const toggleMusic = useCallback(async () => {
    if (musicPlaying) {
      pianoEngine.pause();
      setMusicPlaying(false);
    } else {
      const started = await pianoEngine.start();
      setMusicPlaying(started);
    }
  }, [musicPlaying]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const triggerConfetti = useCallback(
    (palette: 'gold' | 'celebration' = 'celebration', count = 130) => {
      confettiRef.current?.burst({ count, originY: 0.42, spread: 13, palette });
    },
    []
  );

  const handleOpenGift = useCallback(() => {
    if (!giftOpened) {
      setGiftOpened(true);
      pianoEngine.playChime('gift');
      triggerConfetti('celebration', 145);
      scheduleTimer(() => {
        confettiRef.current?.burst({ count: 70, originY: 0.3, spread: 10, palette: 'gold' });
      }, 420);
    } else {
      triggerConfetti('gold', 75);
    }
  }, [giftOpened, scheduleTimer, triggerConfetti]);

  const handleHeroSurpriseClick = () => {
    scrollToSection('letter');
    scheduleTimer(() => {
      handleOpenGift();
    }, 520);
  };

  const handleReplayGift = () => {
    setGiftOpened(false);
    scheduleTimer(() => {
      scrollToSection('letter');
    }, 80);
  };

  const handleReplayFromStart = () => {
    setGiftOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAllCandlesBlownOut = () => {
    triggerConfetti('gold', 110);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#9B2C4E] focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Golden confetti burst overlay & ambient floating petals/hearts */}
      <ConfettiCanvas ref={confettiRef} />
      <AmbientPetals />

      {/* Sleek three-zone top navigation bar (compact height on mobile, safe-area aware) */}
      <header
        className={`fixed top-0 inset-x-0 z-40 safe-top safe-x transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#DFBE7F]/45 shadow-[0_6px_24px_rgba(120,45,70,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
          <a
            href="#welcome"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('welcome');
            }}
            className="font-serif-display text-[1.05rem] sm:text-xl font-semibold text-[#7F213F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded"
          >
            For Sally Njangi
          </a>

          <nav
            aria-label="Birthday celebration sections"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#6E4F58]"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="hover:text-[#9B2C4E] transition-colors whitespace-nowrap shrink-0 border-b border-transparent hover:border-[#C89D54] pb-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <MusicControl isPlaying={musicPlaying} onToggle={toggleMusic} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFBE7F] bg-[#FFFDF9]/90 text-[#7F213F] hover:bg-[#FDF2F4] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean mobile dropdown navigation drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#DFBE7F]/40 bg-[#FFFDF9]/98 backdrop-blur-md px-4 py-3 shadow-lg"
          >
            <div className="flex flex-col divide-y divide-[#DFBE7F]/25">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="py-3 min-h-[44px] flex items-center text-[0.95rem] font-medium text-[#5E2839] hover:text-[#9B2C4E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="relative z-20">
        {/* SECTION 1: Main Birthday Landing Page */}
        <section
          id="welcome"
          className="hero-landscape-compact relative min-h-[100svh] flex flex-col items-center justify-center pt-20 pb-14 sm:pt-24 sm:pb-22 px-4 sm:px-6 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse at top, #FBE4EC 0%, #FFF7F0 48%, #FDF2F4 100%)',
          }}
        >
          {/* Floating silk blush & gold balloons framing the viewport */}
          <HeroBalloons />

          {/* Twinkling champagne gold sparkles */}
          <SparkleStar
            className="pointer-events-none hidden sm:block absolute left-[18%] top-[18%] w-5 h-5 text-[#D4AF63]/80 sparkle-twinkle"
            style={{ '--sp-dur': '3.5s', '--sp-delay': '0s' } as React.CSSProperties}
          />
          <SparkleStar
            className="pointer-events-none hidden sm:block absolute right-[18%] top-[20%] w-4 h-4 text-[#C89D54]/75 sparkle-twinkle"
            style={{ '--sp-dur': '4.2s', '--sp-delay': '-1.4s' } as React.CSSProperties}
          />
          <SparkleStar
            className="pointer-events-none hidden md:block absolute left-[24%] bottom-[24%] w-4 h-4 text-[#E6B89C]/90 sparkle-twinkle"
            style={{ '--sp-dur': '3.9s', '--sp-delay': '-0.9s' } as React.CSSProperties}
          />
          <SparkleStar
            className="pointer-events-none hidden md:block absolute right-[23%] bottom-[26%] w-5 h-5 text-[#DFBE7F]/85 sparkle-twinkle"
            style={{ '--sp-dur': '3.1s', '--sp-delay': '-2.2s' } as React.CSSProperties}
          />

          <div className="relative z-10 w-full max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A87D37] font-medium mb-3">
              A Celebration of Grace &amp; Purpose
            </p>

            {/* Primary Script Headline */}
            <h1 className="font-script fluid-hero-title text-[#9B2C4E] drop-shadow-[0_2px_12px_rgba(184,66,102,0.14)] text-balance">
              Happy Birthday, Lady Pastor Sally!
            </h1>

            <GoldHeartFlourish className="mt-2 mb-3" />

            {/* Gold Satin Ribbon Name Banner (homage to inspiration card) */}
            <div className="relative inline-flex items-center justify-center mb-5 max-w-full">
              <span
                className="hidden sm:block w-5 h-7 -mr-2 bg-[#B58638] transform -skew-y-6 rounded-l-sm opacity-90 shrink-0"
                aria-hidden="true"
              />
              <span className="ribbon-gold relative z-10 px-5 sm:px-9 py-1.5 rounded-sm font-serif-display italic font-semibold text-base sm:text-xl text-[#4B2718] tracking-wide">
                Lady Pastor Sally Njangi
              </span>
              <span
                className="hidden sm:block w-5 h-7 -ml-2 bg-[#B58638] transform skew-y-6 rounded-r-sm opacity-90 shrink-0"
                aria-hidden="true"
              />
            </div>

            {/* Personalised Subtitle */}
            <p className="font-serif-display italic text-[1.125rem] sm:text-2xl text-[#5D293A] leading-snug max-w-xl mx-auto mb-5 sm:mb-6 text-balance">
              Today, we celebrate a beautiful soul, a woman of purpose, grace and faith.
            </p>

            {/* Interactive Birthday Cake Centerpiece */}
            <div className="my-2 sm:my-4">
              <BirthdayCake onAllBlownOut={handleAllCandlesBlownOut} />
            </div>

            {/* Personalised Greeting */}
            <p className="mt-5 font-serif-display fluid-body-serif text-[#4C2A35] max-w-[56ch] mx-auto px-1">
              Today is not just another day. It is a beautiful opportunity to celebrate the gift of your life and the blessing you are to those around you.
            </p>

            {/* Prominent Glowing Primary CTA */}
            <div className="mt-7 sm:mt-8 relative inline-flex justify-center max-w-full px-1">
              <span
                className="pointer-events-none absolute -inset-2 rounded-full blur-xl animate-aura"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(224,132,162,0.55) 0%, rgba(223,190,127,0.6) 100%)',
                }}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={handleHeroSurpriseClick}
                className="btn-surprise relative z-10 inline-flex items-center justify-center gap-2 sm:gap-2.5 min-h-[50px] max-w-full px-5 sm:px-9 py-3.5 sm:py-4 text-[0.9375rem] sm:text-lg font-medium text-white rounded-full cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] focus-visible:ring-offset-2"
              >
                <Gift className="w-5 h-5 shrink-0" />
                <span>Open Your Special Surprise</span>
                <span aria-hidden="true" className="shrink-0">🎁</span>
              </button>
            </div>

            {/* Subtle acoustic atmosphere invitation (never autoplays) */}
            <p className="mt-5 text-xs text-[#74545E] flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C89D54]" />
              <span>For the fullest experience, tap &ldquo;Play Music&rdquo; above for gentle piano.</span>
            </p>
          </div>
        </section>

        {/* Subtle divider ribbon between Hero & Gift Stage */}
        <div
          className="h-px w-full bg-gradient-to-r from-transparent via-[#DFBE7F]/70 to-transparent"
          aria-hidden="true"
        />

        {/* SECTION 2: Interactive Gift Box & Unfolding Heartfelt Letter */}
        <LetterSection
          giftOpened={giftOpened}
          onOpenGift={handleOpenGift}
          onReplayGift={handleReplayGift}
          onContinueToPrayer={() => scrollToSection('memories')}
        />

        {/* SECTION 3: Beautiful Moments, Beautiful Memories Photo Gallery */}
        <MemoriesGallery
          activeLightboxIndex={activeLightboxIndex}
          onOpenLightbox={setActiveLightboxIndex}
          onCloseLightbox={() => setActiveLightboxIndex(null)}
          onChangeLightboxIndex={setActiveLightboxIndex}
        />

        {/* SECTION 4: A Special Birthday Prayer & Proverbs 31:25 */}
        <PrayerSection
          onAmen={() => triggerConfetti('gold', 85)}
        />

        {/* SECTION 5: Final Celebration Screen with Featured Photograph Together */}
        <FinalCelebration
          onCelebrateAgain={() => {
            pianoEngine.playChime('gift');
            triggerConfetti('celebration', 175);
          }}
          onReplayFromStart={handleReplayFromStart}
          onViewFeaturedPhoto={() => setActiveLightboxIndex(featuredPhotoIndex)}
        />
      </main>
    </div>
  );
}
