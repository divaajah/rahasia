import React, { memo, useId, useMemo } from 'react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

const BALLOON_PALETTES = [
  { top: '#FAD0DD', mid: '#E88AA8', deep: '#C95F81', knot: '#B34D6E' }, // Rose Pink
  { top: '#FFF0C9', mid: '#ECC775', deep: '#D09F42', knot: '#B78831' }, // Warm Gold
  { top: '#E8DCFA', mid: '#C1A1E6', deep: '#9770C9', knot: '#815AB3' }, // Soft Lavender
  { top: '#FFE0D1', mid: '#F2A382', deep: '#D97854', knot: '#C26442' }, // Coral Peach
  { top: '#D4EBFA', mid: '#8FC2E8', deep: '#5F9AC7', knot: '#4C84B0' }, // Sky Blue
  { top: '#D6F0E4', mid: '#91CBB2', deep: '#62A88B', knot: '#4E9175' }, // Mint Sage
  { top: '#FFF9F0', mid: '#EED6B8', deep: '#D4B08A', knot: '#BA946E' }, // Champagne Cream
  { top: '#F5C4D5', mid: '#DA7F9E', deep: '#B85678', knot: '#9E4463' }, // Berry Blush
];

const BalloonItem = memo(function BalloonItem({ balloon, side }) {
  const gradId = useId().replace(/:/g, '');
  const style = {
    position: 'absolute',
    bottom: '-170px',
    width: balloon.width,
    ...(side === 'left' ? { left: `${balloon.offset}%` } : { right: `${balloon.offset}%` }),
    animationDuration: `${balloon.duration}s`,
    animationDelay: `${balloon.delay}s`,
    '--sway': `${balloon.sway}px`,
    '--r0': `${balloon.rotateStart}deg`,
    '--r1': `${balloon.rotateStart + 5}deg`,
    '--r2': `${balloon.rotateStart - 4}deg`,
  };

  return (
    <div aria-hidden="true" style={style} className="anim-balloon">
      <svg viewBox="0 0 80 156" className="h-auto w-full overflow-visible" fill="none">
        <defs>
          <radialGradient id={gradId} cx="34%" cy="28%" r="68%">
            <stop offset="0%" stopColor={balloon.palette.top} />
            <stop offset="52%" stopColor={balloon.palette.mid} />
            <stop offset="100%" stopColor={balloon.palette.deep} />
          </radialGradient>
        </defs>

        {/* Gently curling string */}
        <path
          d={`M40 86 C ${40 - balloon.curve} 104, ${40 + balloon.curve} 122, ${40 - balloon.curve * 0.4} 142 C ${40 - balloon.curve * 0.8} 148, ${40 + balloon.curve * 0.3} 152, 40 156`}
          stroke="#8B5564"
          strokeOpacity="0.48"
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Balloon body */}
        <path
          d="M40 8 C60 8 72 24 72 44 C72 64 56 80 40 82 C24 80 8 64 8 44 C8 24 20 8 40 8 Z"
          fill={`url(#${gradId})`}
        />

        {/* Tiny tie knot */}
        <path
          d="M36 81 L44 81 L42 87 Q40 88 38 87 Z"
          fill={balloon.palette.knot}
        />

        {/* Soft specular gloss highlight */}
        <ellipse
          cx="28"
          cy="28"
          rx="6.8"
          ry="11.5"
          transform="rotate(24 28 28)"
          fill="#FFFFFF"
          fillOpacity="0.54"
        />
        <circle cx="24" cy="43" r="2.4" fill="#FFFFFF" fillOpacity="0.4" />
      </svg>
    </div>
  );
});

/**
 * Colorful GPU-composited floating balloons confined strictly to left & right edge rails.
 * Uses pure CSS translate3d keyframes + React.memo for effortless 60fps performance.
 */
export const FloatingBalloons = memo(function FloatingBalloons({
  perSide = 3,
  className = '',
  position = 'absolute',
}) {
  const prefersReduced = useReducedMotionPref();

  const { leftBalloons, rightBalloons } = useMemo(() => {
    const laneOffsets = [4, 38, 18, 52, 8, 42];
    const buildSide = (sideIdx) =>
      Array.from({ length: perSide }, (_, i) => ({
        id: `${sideIdx}-${i}`,
        palette: BALLOON_PALETTES[(i * 2 + sideIdx * 3) % BALLOON_PALETTES.length],
        offset: laneOffsets[i % laneOffsets.length],
        width: 52 + ((i * 11 + sideIdx * 7) % 22),
        duration: 13 + ((i * 2.8 + sideIdx * 2.1) % 6),
        delay: i * 2.8 + sideIdx * 0.6,
        sway: (i % 2 === 0 ? 1 : -1) * (6 + ((i * 3) % 7)),
        rotateStart: (i % 2 === 0 ? -1 : 1) * (2 + (i % 4)),
        curve: (i % 2 === 0 ? 1 : -1) * (7 + (i % 5)),
      }));

    return {
      leftBalloons: buildSide(0),
      rightBalloons: buildSide(1),
    };
  }, [perSide]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`decor-layer pointer-events-none ${position === 'fixed' ? 'fixed' : 'absolute'} inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute inset-y-0 left-0 w-16 opacity-60 sm:w-36 sm:opacity-90 md:w-44 lg:w-52 lg:opacity-100">
        {leftBalloons.map((balloon) => (
          <BalloonItem key={balloon.id} balloon={balloon} side="left" />
        ))}
      </div>

      <div className="absolute inset-y-0 right-0 w-16 opacity-60 sm:w-36 sm:opacity-90 md:w-44 lg:w-52 lg:opacity-100">
        {rightBalloons.map((balloon) => (
          <BalloonItem key={balloon.id} balloon={balloon} side="right" />
        ))}
      </div>
    </div>
  );
});
