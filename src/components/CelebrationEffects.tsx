import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface ConfettiCanvasHandle {
  burst: (options?: { count?: number; originY?: number; spread?: number; palette?: 'gold' | 'celebration' }) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  shape: 'rect' | 'circle' | 'ribbon';
  alpha: number;
  decay: number;
}

const GOLD_PALETTE = ['#D4AF63', '#EBD5A7', '#C89D54', '#F8E7BF', '#FFFFFF', '#E6B89C'];
const CELEBRATION_PALETTE = ['#D4AF63', '#EBD5A7', '#C89D54', '#DC7896', '#F4C5D3', '#B84266', '#FFF8EC', '#E9A8BA'];

/** Lightweight HTML5 canvas golden confetti & sparkle burst engine */
export const ConfettiCanvas = forwardRef<ConfettiCanvasHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tick = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const alive: Particle[] = [];
    for (const p of particlesRef.current) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14; // gentle gravity
      p.vx *= 0.99; // subtle air drag
      p.rotation += p.rotationSpeed;
      p.tilt += p.tiltSpeed;
      p.alpha -= p.decay;

      if (p.alpha > 0.02 && p.y < canvas.height + 40) {
        alive.push(p);
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          ctx.scale(Math.cos(p.tilt), 1);
          ctx.fillRect(-p.size * 0.3, -p.size * 0.9, p.size * 0.6, p.size * 1.8);
        } else {
          ctx.scale(Math.cos(p.tilt), 1);
          ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
        }
        ctx.restore();
      }
    }

    particlesRef.current = alive;
    if (alive.length > 0) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  useImperativeHandle(ref, () => ({
    burst({ count = 110, originY = 0.38, spread = 12, palette = 'celebration' } = {}) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const colors = palette === 'gold' ? GOLD_PALETTE : CELEBRATION_PALETTE;
      const shapes: Particle['shape'][] = ['rect', 'ribbon', 'circle'];
      const origins = [
        { x: canvas.width * 0.28, y: canvas.height * originY },
        { x: canvas.width * 0.5, y: canvas.height * (originY - 0.05) },
        { x: canvas.width * 0.72, y: canvas.height * originY },
      ];

      const isMobile = window.innerWidth < 640;
      const effectiveCount = isMobile ? Math.min(count, 72) : count;

      for (let i = 0; i < effectiveCount; i++) {
        const origin = origins[i % origins.length];
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.8;
        const speed = 4 + Math.random() * spread;
        particlesRef.current.push({
          x: origin.x + (Math.random() - 0.5) * 60,
          y: origin.y + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: 5 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.16,
          tilt: Math.random() * Math.PI,
          tiltSpeed: 0.06 + Math.random() * 0.08,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          alpha: 1,
          decay: 0.0045 + Math.random() * 0.0045,
        });
      }

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
      aria-hidden="true"
    />
  );
});

ConfettiCanvas.displayName = 'ConfettiCanvas';

const PETALS = [
  { left: '6%', size: 14, dur: '17s', delay: '-2s', dx: '42px', rot: '290deg', color: '#F2B9C8' },
  { left: '18%', size: 11, dur: '21s', delay: '-8s', dx: '-35px', rot: '340deg', color: '#F8D4DD' },
  { left: '31%', size: 13, dur: '19s', delay: '-12s', dx: '55px', rot: '260deg', color: '#EBD5A7' },
  { left: '47%', size: 10, dur: '23s', delay: '-5s', dx: '-28px', rot: '310deg', color: '#F4C5D3' },
  { left: '63%', size: 14, dur: '18s', delay: '-14s', dx: '48px', rot: '380deg', color: '#F0AFC0' },
  { left: '78%', size: 12, dur: '22s', delay: '-3s', dx: '-42px', rot: '280deg', color: '#F5E1BE' },
  { left: '91%', size: 15, dur: '20s', delay: '-10s', dx: '-30px', rot: '350deg', color: '#F2B9C8' },
  { left: '12%', size: 12, dur: '24s', delay: '-16s', dx: '34px', rot: '240deg', color: '#E69FB3' },
  { left: '84%', size: 10, dur: '19s', delay: '-6s', dx: '26px', rot: '300deg', color: '#F8D4DD' },
];

/** Soft drifting rose petals & subtle floating hearts ambient layer */
export const AmbientPetals: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
    {PETALS.map((p, idx) => (
      <div
        key={idx}
        className={`absolute -top-6 petal-drift ${idx >= 5 ? 'hidden sm:block' : ''}`}
        style={
          {
            left: p.left,
            '--drift-dur': p.dur,
            '--drift-delay': p.delay,
            '--drift-x': p.dx,
            '--drift-rot': p.rot,
          } as React.CSSProperties
        }
      >
        {idx % 3 === 2 ? (
          <svg
            width={p.size}
            height={p.size}
            viewBox="0 0 24 24"
            fill={p.color}
            opacity="0.55"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ) : (
          <svg
            width={p.size}
            height={p.size * 1.25}
            viewBox="0 0 20 26"
            fill={p.color}
            opacity="0.62"
          >
            <path d="M10 1C15 5 19 12 17 19C15.5 23.5 11 25 10 25C9 25 4.5 23.5 3 19C1 12 5 5 10 1Z" />
          </svg>
        )}
      </div>
    ))}
  </div>
);
