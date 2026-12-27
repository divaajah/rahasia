import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flower2, Heart, Leaf, X } from 'lucide-react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

const ROMANCE_ICONS = [Heart, Flower2, Leaf];

function PhotoRomanceBurst() {
  const prefersReduced = useReducedMotionPref();

  if (prefersReduced) return null;

  const particles = Array.from({ length: 18 }, (_, index) => {
    const angle = (index / 18) * Math.PI * 2;
    const distance = 180 + (index % 4) * 55;

    return {
      id: index,
      Icon: ROMANCE_ICONS[index % ROMANCE_ICONS.length],
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: 16 + (index % 4) * 5,
      delay: (index % 6) * 0.035,
      duration: 1.35 + (index % 5) * 0.12,
      rotate: index % 2 === 0 ? 160 : -160,
    };
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      {particles.map(({ id, Icon, x, y, size, delay, duration, rotate }) => (
        <motion.span
          key={id}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.2, rotate: 0 }}
          animate={{
            x: [0, x * 0.72, x],
            y: [0, y * 0.72, y],
            opacity: [0, 1, 0.9, 0],
            scale: [0.2, 1.15, 0.85],
            rotate: [0, rotate * 0.55, rotate],
          }}
          transition={{
            duration,
            delay,
            times: [0, 0.25, 0.75, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-dusty-rose"
          style={{ width: size, height: size }}
        >
          <Icon
            className={id % 3 === 0 ? 'fill-dusty-rose/35' : ''}
            style={{ width: size, height: size }}
          />
        </motion.span>
      ))}
    </div>
  );
}

export function PhotoLightbox({ memories, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < memories.length;
  const current = isOpen ? memories[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % memories.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + memories.length) % memories.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, memories.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Memory photo: ${current.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-text/75 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <PhotoRomanceBurst key={current.id} />

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 bg-cream/90 text-dark-text shadow-md transition-transform hover:scale-105 hover:bg-cream sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + memories.length) % memories.length);
            }}
            aria-label="Previous memory"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 bg-cream/90 text-dark-text shadow-md transition-transform hover:scale-105 hover:bg-cream sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % memories.length);
            }}
            aria-label="Next memory"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 bg-cream/90 text-dark-text shadow-md transition-transform hover:scale-105 hover:bg-cream sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Polaroid Lightbox Card */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-warm-paper p-3.5 shadow-2xl sm:p-5"
          >
            <div className="relative aspect-[4/5] max-h-[62vh] w-full overflow-hidden rounded-xl bg-soft-pink">
              <img
                src={current.image}
                alt={current.caption}
                className="h-full w-full object-cover"
              />
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
