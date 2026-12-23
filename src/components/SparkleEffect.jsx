import React, { memo, useMemo } from 'react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export const SparkleEffect = memo(function SparkleEffect({ count = 10, className = '' }) {
  const prefersReduced = useReducedMotionPref();

  const sparkles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: ((i * 29 + 13) % 92) + 4,
      top: ((i * 41 + 9) % 88) + 6,
      size: 8 + ((i * 5) % 10),
      duration: 2.8 + ((i * 0.85) % 2.6),
      delay: (i * 0.6) % 4,
      color: i % 3 === 0 ? '#E6CFA8' : i % 3 === 1 ? '#D99AAE' : '#FFF8F2',
    }));
  }, [count]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`decor-layer pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {sparkles.map((sp) => (
        <svg
          key={sp.id}
          viewBox="0 0 24 24"
          fill={sp.color}
          className="anim-sparkle"
          style={{
            position: 'absolute',
            left: `${sp.left}%`,
            top: `${sp.top}%`,
            width: sp.size,
            height: sp.size,
            animationDuration: `${sp.duration}s`,
            animationDelay: `${sp.delay}s`,
          }}
        >
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
        </svg>
      ))}
    </div>
  );
});
