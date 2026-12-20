import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicControlProps {
  isPlaying: boolean;
  onToggle: () => void;
  compact?: boolean;
}

/** Explicit opt-in play/pause control for the peaceful instrumental worship piano */
export const MusicControl: React.FC<MusicControlProps> = ({
  isPlaying,
  onToggle,
  compact = false,
}) => (
  <button
    type="button"
    onClick={onToggle}
    aria-pressed={isPlaying}
    aria-label={isPlaying ? 'Pause background worship piano music' : 'Play background worship piano music'}
    className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[40px] rounded-full border transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] ${
      compact ? 'px-3 py-1.5 text-xs' : 'px-3 sm:px-4 py-2 text-xs sm:text-sm'
    } ${
      isPlaying
        ? 'bg-[#9B2C4E] text-[#FFFDF9] border-[#9B2C4E] shadow-sm'
        : 'bg-[#FFFDF9]/90 text-[#6B213A] border-[#DFBE7F] hover:bg-[#FDF2F4] hover:border-[#C89D54]'
    }`}
  >
    {isPlaying ? (
      <>
        <span className="inline-flex items-end gap-[2px] h-3 w-3 shrink-0" aria-hidden="true">
          <span className="w-[2.5px] h-full bg-[#F6E2B3] rounded-full wave-bar-1 origin-bottom" />
          <span className="w-[2.5px] h-full bg-[#F6E2B3] rounded-full wave-bar-2 origin-bottom" />
          <span className="w-[2.5px] h-full bg-[#F6E2B3] rounded-full wave-bar-3 origin-bottom" />
        </span>
        <Volume2 className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
        <span>Pause Music</span>
      </>
    ) : (
      <>
        <VolumeX className="w-3.5 h-3.5 shrink-0 text-[#B88A44]" />
        <span>Play Music</span>
      </>
    )}
  </button>
);
