import React, { useId } from 'react';

interface FlourishProps {
  className?: string;
}

/** Delicate champagne-gold heart flourish inspired by classic celebration cards */
export const GoldHeartFlourish: React.FC<FlourishProps> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `goldFlourishGrad-${uid}`;

  return (
    <svg
      viewBox="0 0 220 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-48 h-7 mx-auto ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4AF63" stopOpacity="0" />
          <stop offset="30%" stopColor="#C89D54" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#DFBE7F" stopOpacity="1" />
          <stop offset="70%" stopColor="#C89D54" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M8 18C38 18 62 18 82 18C88 18 93 15 97 10"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M212 18C182 18 158 18 138 18C132 18 127 15 123 10"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M110 26.5C110 26.5 96 17.5 96 10.5C96 6.8 98.9 4.5 102.2 4.5C105.5 4.5 108.4 6.6 110 9.4C111.6 6.6 114.5 4.5 117.8 4.5C121.1 4.5 124 6.8 124 10.5C124 17.5 110 26.5 110 26.5Z"
        stroke="#B88A44"
        strokeWidth="1.5"
        fill="#F6E6C6"
        fillOpacity="0.55"
      />
      <circle cx="84" cy="18" r="2" fill="#D4AF63" />
      <circle cx="136" cy="18" r="2" fill="#D4AF63" />
    </svg>
  );
};

/** Refined layered watercolor-style rose cluster for stationery and celebration corners */
export const RoseCornerCluster: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const roseOuterId = `roseOuter-${uid}`;
  const roseCreamId = `roseCream-${uid}`;
  const sageLeafId = `sageLeaf-${uid}`;

  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={roseOuterId} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#F5CDD7" />
          <stop offset="65%" stopColor="#DF8EA4" />
          <stop offset="100%" stopColor="#B84B6D" />
        </radialGradient>
        <radialGradient id={roseCreamId} cx="48%" cy="40%" r="56%">
          <stop offset="0%" stopColor="#FFFBF4" />
          <stop offset="65%" stopColor="#F4DFC8" />
          <stop offset="100%" stopColor="#D7B28E" />
        </radialGradient>
        <linearGradient id={sageLeafId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A6B79B" />
          <stop offset="100%" stopColor="#6B7E62" />
        </linearGradient>
      </defs>

      {/* Botanical leaves */}
      <path d="M56 76C30 70 10 82 6 102C28 106 50 96 58 80Z" fill={`url(#${sageLeafId})`} opacity="0.88" />
      <path d="M12 96C26 91 40 85 52 80" stroke="#53664A" strokeWidth="1" opacity="0.55" />
      <path d="M74 96C72 118 82 132 98 136C104 118 94 100 78 94Z" fill={`url(#${sageLeafId})`} opacity="0.82" />
      <path d="M98 62C116 40 140 30 162 34C150 56 126 68 102 68Z" fill={`url(#${sageLeafId})`} opacity="0.85" />
      <path d="M110 64C128 52 142 44 156 38" stroke="#53664A" strokeWidth="1" opacity="0.5" />
      <path d="M36 46C22 28 24 12 36 4C50 18 52 38 42 50Z" fill="#B5C4AA" opacity="0.72" />

      {/* Champagne gold delicate sprig */}
      <path d="M88 68C116 80 144 82 170 74" stroke="#C89D54" strokeWidth="1.2" opacity="0.7" />
      <circle cx="132" cy="79" r="3" fill="#DFBE7F" />
      <circle cx="150" cy="78" r="2.5" fill="#EBD5A7" />
      <circle cx="168" cy="74" r="2" fill="#C89D54" />

      {/* Cream tea rose (right accent) */}
      <g transform="translate(110 88)">
        <ellipse cx="0" cy="0" rx="21" ry="18" fill={`url(#${roseCreamId})`} />
        <path d="M-12 -4C-10 -14 10 -14 13 -3C14 8 4 14 -6 11C-14 8 -14 2 -12 -4Z" fill="#F9E9D4" opacity="0.92" />
        <path d="M-7 -2C-4 -9 6 -8 8 -1C9 5 2 8 -4 6C-8 4 -8 1 -7 -2Z" fill="#E4C19D" opacity="0.65" />
        <path d="M-3 -1C-1 -5 4 -4 4 0C4 3 0 4 -2 2" stroke="#C69868" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Blush rosebud (top left) */}
      <g transform="translate(52 40) rotate(-18)">
        <ellipse cx="0" cy="0" rx="15" ry="13" fill={`url(#${roseOuterId})`} opacity="0.94" />
        <path d="M-7 -2C-5 -9 6 -9 8 -1C9 6 2 9 -4 6" stroke="#FCE5EC" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M-3 -1C-1 -4 3 -4 3 0" stroke="#9B2C4E" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.55" />
      </g>

      {/* Main lush blush rose */}
      <g transform="translate(68 74)">
        <circle cx="0" cy="0" r="30" fill={`url(#${roseOuterId})`} />
        <path d="M-23 -8C-24 -22 4 -30 20 -16C30 -7 28 16 14 24C0 32 -22 24 -25 8C-26 2 -25 -3 -23 -8Z" fill="#E89DB1" opacity="0.65" />
        <path d="M-16 -7C-13 -20 12 -20 17 -5C21 9 8 20 -6 16C-17 13 -19 1 -16 -7Z" fill="#F3BAC9" opacity="0.88" />
        <path d="M-10 -5C-7 -13 8 -13 11 -3C14 6 5 12 -4 9C-11 7 -12 -1 -10 -5Z" fill="#FCE1E8" opacity="0.9" />
        <path d="M-6 -2C-4 -7 5 -7 6 -1C7 4 1 6 -3 4C-5 3 -6 0 -6 -2Z" fill="#C9597A" opacity="0.72" />
        <path d="M-3 -1C-1 -4 3 -3 3 0C3 2 0 3 -2 1" stroke="#8C2344" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.6" />
      </g>

      {/* Delicate pearl baby's breath dots */}
      <circle cx="30" cy="60" r="2.2" fill="#FFFDF9" stroke="#E5D5C1" strokeWidth="0.6" />
      <circle cx="24" cy="68" r="1.8" fill="#FFFDF9" stroke="#E5D5C1" strokeWidth="0.6" />
      <circle cx="136" cy="52" r="2.2" fill="#FFFDF9" stroke="#E5D5C1" strokeWidth="0.6" />
      <circle cx="144" cy="60" r="1.7" fill="#FFFDF9" stroke="#E5D5C1" strokeWidth="0.6" />
    </svg>
  );
};

/** Refined single-line gold corner filigree for framed stationery */
export const GoldCornerFiligree: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const transformMap = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-x-[-1] scale-y-[-1]',
  };
  const posMap = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3',
    bl: 'bottom-3 left-3',
    br: 'bottom-3 right-3',
  };

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute w-9 h-9 sm:w-11 sm:h-11 text-[#C89D54]/70 ${posMap[position]} ${transformMap[position]}`}
      aria-hidden="true"
    >
      <path d="M2 44V14C2 7.37258 7.37258 2 14 2H44" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 38V15C7 10.5817 10.5817 7 15 7H38" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.65" />
      <path d="M12 2L14 6L18 8L14 10L12 14L10 10L6 8L10 6L12 2Z" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
};

/** Small twinkling four-point gold sparkle icon */
export const SparkleStar: React.FC<{ className?: string; style?: React.CSSProperties }> = ({
  className = '',
  style,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <path
      d="M12 1.5C12.7 7.8 16.2 11.3 22.5 12C16.2 12.7 12.7 16.2 12 22.5C11.3 16.2 7.8 12.7 1.5 12C7.8 11.3 11.3 7.8 12 1.5Z"
      fill="currentColor"
    />
  </svg>
);
