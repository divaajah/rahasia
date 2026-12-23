import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Calendar } from 'lucide-react';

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
            className="relative w-full max-w-lg rounded-2xl bg-warm-paper p-3.5 pb-6 shadow-2xl sm:p-5 sm:pb-7"
          >
            <div className="relative aspect-[4/5] max-h-[62vh] w-full overflow-hidden rounded-xl bg-soft-pink">
              <img
                src={current.image}
                alt={current.caption}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 px-2 text-center">
              <div className="mb-2 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-text">
                {current.date && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3 w-3 text-deep-rose" />
                    {current.date}
                  </span>
                )}
                <span aria-hidden="true">•</span>
                <span className="tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(memories.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-handwriting text-2xl text-dark-text sm:text-3xl">
                {current.caption}
              </h3>

              {current.description && (
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-text">
                  {current.description}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
