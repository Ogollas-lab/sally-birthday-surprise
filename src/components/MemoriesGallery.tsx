import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { MEMORIES_PHOTOS, type MemoryPhoto } from '../data/memories';
import { GoldHeartFlourish, RoseCornerCluster, SparkleStar } from './Botanicals';

interface MemoriesGalleryProps {
  activeLightboxIndex: number | null;
  onOpenLightbox: (index: number) => void;
  onCloseLightbox: () => void;
  onChangeLightboxIndex: (index: number) => void;
}

const PhotoCard: React.FC<{
  photo: MemoryPhoto;
  index: number;
  isVisible: boolean;
  onClick: () => void;
}> = ({ photo, index, isVisible, onClick }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure
      className={`group relative mb-7 sm:mb-8 break-inside-avoid transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${Math.min(index * 95, 520)}ms` }}
    >
      {/* Subtle champagne washi tape accent */}
      <span
        className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 w-16 h-5 rounded-[2px] opacity-80 shadow-sm -rotate-1"
        style={{
          background:
            'linear-gradient(135deg, rgba(244, 224, 178, 0.88) 0%, rgba(226, 192, 126, 0.72) 100%)',
        }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onClick}
        className={`relative block w-full text-left bg-[#FFFDF9] p-3 sm:p-3.5 pb-5 sm:pb-6 rounded-[4px] border border-[#DFBE7F]/75 shadow-[0_14px_34px_rgba(110,42,64,0.11)] transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] focus-visible:ring-offset-2 ${photo.tiltClass} hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(120,38,66,0.18)]`}
        aria-label={`View photograph: ${photo.caption}`}
      >
        {/* Delicate inner champagne hairline frame */}
        <div className="relative overflow-hidden rounded-[2px] bg-[#FAF0F2] ring-1 ring-[#C89D54]/25">
          {imgFailed ? (
            <div className="aspect-[4/5] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FBE8ED] to-[#FAF1DF] text-[#7F213F]">
              <span className="font-serif-display italic text-lg">{photo.caption}</span>
            </div>
          ) : (
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.naturalWidth}
              height={photo.naturalHeight}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              style={{ objectPosition: photo.objectPosition ?? '50% 20%' }}
            />
          )}

          {/* Soft enlarge affordance: gently visible on touchscreens, fades in on hover on desktop */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E1724]/30 via-transparent to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-300 flex items-end justify-end p-2.5 sm:p-3"
            aria-hidden="true"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FFFDF9]/90 text-[#7F213F] shadow-md">
              <Expand className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
          </div>
        </div>

        {/* Luxury album caption beneath photo */}
        <figcaption className="mt-3.5 px-1 text-center">
          <p className="font-serif-display italic text-[1.06rem] sm:text-[1.12rem] leading-snug text-[#4C2A35]">
            {photo.caption}
          </p>
        </figcaption>
      </button>
    </figure>
  );
};

export const PhotoLightbox: React.FC<{
  index: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}> = ({ index, onClose, onChangeIndex }) => {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const total = MEMORIES_PHOTOS.length;

  useEffect(() => {
    if (index === null) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [index, total, onClose, onChangeIndex]);

  if (index === null) return null;

  const photo = MEMORIES_PHOTOS[index];
  const goPrev = () => onChangeIndex((index - 1 + total) % total);
  const goNext = () => onChangeIndex((index + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 50) goPrev();
    else if (delta < -50) goNext();
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2A111A]/94 backdrop-blur-md p-3 sm:p-6 safe-top safe-x"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${photo.caption}`}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar: Counter & Close Button */}
      <div
        className="absolute top-0 inset-x-0 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 z-20 safe-top safe-x"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-sm font-medium text-[#F6E2B3] tabular-nums tracking-wider">
          {index + 1} / {total}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFDF9]/18 hover:bg-[#FFFDF9]/28 text-[#FFF8EC] border border-[#EBD5A7]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD5A7]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Previous Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        aria-label="Previous photograph"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#2A111A]/60 sm:bg-[#FFFDF9]/15 hover:bg-[#FFFDF9]/28 text-[#FFF8EC] border border-[#EBD5A7]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD5A7]"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Full Natural-Aspect Photograph Frame */}
      <div
        key={photo.id}
        className="para-reveal relative max-w-[92vw] sm:max-w-[82vw] max-h-[86svh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#FFFDF9] p-1.5 sm:p-3 rounded-[4px] border border-[#DFBE7F]/80 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
          <img
            src={photo.src}
            alt={photo.alt}
            decoding="async"
            referrerPolicy="no-referrer"
            className="lightbox-img-fit max-h-[calc(100svh-12rem)] sm:max-h-[calc(100svh-13.5rem)] max-w-[calc(100vw-6.5rem)] sm:max-w-[74vw] w-auto h-auto object-contain block rounded-[2px]"
          />
        </div>
        <p className="mt-3 sm:mt-4 font-serif-display italic text-[1rem] sm:text-xl text-[#FCEFF2] text-center max-w-xl px-4 leading-snug">
          {photo.caption}
        </p>
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        aria-label="Next photograph"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#2A111A]/60 sm:bg-[#FFFDF9]/15 hover:bg-[#FFFDF9]/28 text-[#FFF8EC] border border-[#EBD5A7]/45 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD5A7]"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom Thumbnail Strip (shown only when screen width & height prevent any overlap) */}
      <div
        className="lightbox-thumbs absolute bottom-4 left-1/2 -translate-x-1/2 items-center gap-2 z-20 px-3 py-2 rounded-full bg-[#2A111A]/65 border border-[#EBD5A7]/25"
        onClick={(e) => e.stopPropagation()}
      >
        {MEMORIES_PHOTOS.map((thumb, i) => (
          <button
            key={thumb.id}
            type="button"
            onClick={() => onChangeIndex(i)}
            aria-label={`View photo ${i + 1}`}
            className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBD5A7] ${
              i === index
                ? 'border-[#EBD5A7] scale-110 shadow-md'
                : 'border-transparent opacity-55 hover:opacity-90'
            }`}
          >
            <img
              src={thumb.src}
              alt=""
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              style={{ objectPosition: thumb.objectPosition ?? '50% 20%' }}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({
  activeLightboxIndex,
  onOpenLightbox,
  onCloseLightbox,
  onChangeLightboxIndex,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative scroll-mt-16 py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip"
      style={{
        background:
          'linear-gradient(180deg, #FDF4F6 0%, #FFFBF5 50%, #FBF3E8 100%)',
      }}
      aria-labelledby="memories-heading"
    >
      {/* Subtle botanical & champagne radiance */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-24 w-[760px] max-w-full h-[460px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(246, 206, 218, 0.55) 0%, rgba(248, 232, 196, 0.4) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />
      <RoseCornerCluster className="hidden lg:block pointer-events-none absolute top-12 left-4 w-36 opacity-70" />
      <RoseCornerCluster
        flip
        className="hidden lg:block pointer-events-none absolute top-12 right-4 w-36 opacity-70"
      />
      <SparkleStar
        className="pointer-events-none hidden sm:block absolute left-[14%] top-[28%] w-4 h-4 text-[#C89D54]/65 sparkle-twinkle"
        style={{ '--sp-dur': '3.9s', '--sp-delay': '-0.5s' } as React.CSSProperties}
      />
      <SparkleStar
        className="pointer-events-none hidden sm:block absolute right-[13%] bottom-[20%] w-4 h-4 text-[#D4AF63]/75 sparkle-twinkle"
        style={{ '--sp-dur': '4.3s', '--sp-delay': '-1.6s' } as React.CSSProperties}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading & Personalised Introduction */}
        <header className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#A87D37] font-medium mb-3">
            A Keepsake Album
          </p>
          <h2
            id="memories-heading"
            className="font-script fluid-section-script text-[#9B2C4E] text-balance"
          >
            Beautiful Moments, Beautiful Memories ❤️
          </h2>
          <GoldHeartFlourish className="mt-2 mb-5" />
          <p className="font-serif-display fluid-body-serif text-[#4C2A35]">
            Some moments become beautiful memories, and some people make those memories even more special. I am grateful for the moments we have shared, the laughter, the conversations and the beautiful friendship we continue to build.
          </p>
        </header>

        {/* Balanced natural-aspect scrapbook photo album layout (0% cropping or distortion) */}
        <div className="columns-1 sm:columns-2 lg:hidden gap-7">
          {MEMORIES_PHOTOS.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              index={index}
              isVisible={inView}
              onClick={() => onOpenLightbox(index)}
            />
          ))}
        </div>

        <div className="hidden lg:grid lg:grid-cols-3 gap-8 items-start">
          {[
            [0, 3, 1], // 1.06 + 1.19 + 1.24 = 3.49 (leads with photo together!)
            [4, 6],    // 1.78 + 1.78 = 3.56
            [2, 5],    // 1.33 + 1.99 = 3.32
          ].map((colIndices, colIdx) => (
            <div key={colIdx} className="flex flex-col">
              {colIndices.map((photoIdx) => {
                const photo = MEMORIES_PHOTOS[photoIdx];
                return (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    index={photoIdx}
                    isVisible={inView}
                    onClick={() => onOpenLightbox(photoIdx)}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs sm:text-sm text-[#74545E]">
          Tap any photograph to view it full-screen · Swipe or use arrow keys to browse
        </p>
      </div>

      {/* Full-screen interactive Lightbox */}
      <PhotoLightbox
        index={activeLightboxIndex}
        onClose={onCloseLightbox}
        onChangeIndex={onChangeLightboxIndex}
      />
    </section>
  );
};
