import React, { memo, useMemo } from 'react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export const FloatingHearts = memo(function FloatingHearts({
  count = 8,
  className = '',
  tone = 'rose',
}) {
  const prefersReduced = useReducedMotionPref();

  const hearts = useMemo(() => {
    const colors =
      tone === 'light'
        ? ['#FFF8F2', '#F8E7EA', '#E9BFCB']
        : ['#E9BFCB', '#D99AAE', '#F8E7EA', '#C78596'];

    return Array.from({ length: count }, (_, i) => {
      const seed = (i + 1) * 37.7;
      return {
        id: i,
        left: ((seed * 19) % 92) + 4,
        size: 12 + ((i * 7) % 13),
        duration: 12 + ((i * 3.5) % 8),
        delay: (i * 1.1) % 6,
        drift: (i % 2 === 0 ? 1 : -1) * (10 + ((i * 5) % 14)),
        opacity: 0.34 + ((i * 11) % 22) / 100,
        color: colors[i % colors.length],
      };
    });
  }, [count, tone]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`decor-layer pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          viewBox="0 0 24 24"
          fill={heart.color}
          className="anim-heart"
          style={{
            position: 'absolute',
            left: `${heart.left}%`,
            bottom: '-32px',
            width: heart.size,
            height: heart.size,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            '--hd': `${heart.drift}px`,
            '--ho': heart.opacity,
          }}
        >
          <path d="M12 20.5c-.3 0-8-4.9-8-10.7 0-3 2.3-5.3 5.1-5.3 1.7 0 2.9.9 3.6 2.1.7-1.2 1.9-2.1 3.6-2.1 2.8 0 5.1 2.3 5.1 5.3 0 5.8-7.7 10.7-8 10.7H12z" />
        </svg>
      ))}
    </div>
  );
});
