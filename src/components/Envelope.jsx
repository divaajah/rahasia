import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';

export function Envelope({ isOpen, onToggle, letter }) {
  return (
    <div className="flex flex-col items-center">
      {/* Interactive Envelope Stage */}
      <div className="relative flex w-full max-w-[400px] flex-col items-center">
        <button
          type="button"
          onClick={() => !isOpen && onToggle()}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Envelope is opened' : 'Open your birthday letter envelope'}
          className={`group relative aspect-[3/2] w-full select-none rounded-2xl text-left transition-transform duration-500 ${
            isOpen ? 'cursor-default' : 'cursor-pointer hover:-translate-y-1.5'
          }`}
          style={{ perspective: '1200px' }}
        >
          {/* Ambient soft halo */}
          <div
            aria-hidden="true"
            className={`orb-blush absolute -inset-8 -z-10 rounded-full transition-opacity duration-700 ${
              isOpen ? 'opacity-90' : 'opacity-60 group-hover:opacity-95'
            }`}
          />

          {/* Envelope Back Interior */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl border border-dusty-rose/35 bg-gradient-to-b from-[#EAD0D6] to-[#E3C1CA] shadow-soft-lg">
            {/* Subtle decorative lining */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 25%, #FFF8F2 1px, transparent 1px), radial-gradient(circle at 80% 70%, #FFF8F2 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
          </div>

          {/* Sliding Mini Letter Sheet peeking out when opening */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              y: isOpen ? '-38%' : '6%',
              opacity: isOpen ? 1 : 0.92,
              scale: isOpen ? 0.96 : 0.92,
            }}
            transition={{
              duration: 0.9,
              delay: isOpen ? 0.35 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-[6%] bottom-[8%] top-[10%] z-10 flex flex-col justify-start rounded-xl border border-blush-pink/60 bg-warm-paper p-5 shadow-md"
          >
            <p className="font-handwriting text-xl text-deep-rose-dark sm:text-2xl">
              {letter.salutation}
            </p>
            <div className="mt-2.5 space-y-2 opacity-60">
              <div className="h-1.5 w-[88%] rounded-full bg-dusty-rose/40" />
              <div className="h-1.5 w-[94%] rounded-full bg-dusty-rose/30" />
              <div className="h-1.5 w-[72%] rounded-full bg-dusty-rose/35" />
            </div>
          </motion.div>

          {/* Left Fold Flap */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 rounded-2xl"
            style={{
              clipPath: 'polygon(0 0, 50% 54%, 0 100%)',
              background: 'linear-gradient(135deg, #F6E2E6 0%, #ECD0D8 100%)',
            }}
          />

          {/* Right Fold Flap */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 rounded-2xl"
            style={{
              clipPath: 'polygon(100% 0, 50% 54%, 100% 100%)',
              background: 'linear-gradient(225deg, #F6E2E6 0%, #EACCD5 100%)',
            }}
          />

          {/* Bottom Fold Flap */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 rounded-2xl"
            style={{
              clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
              background: 'linear-gradient(0deg, #FBF0F2 0%, #F2DCE1 100%)',
              filter: 'drop-shadow(0 -2px 6px rgba(167,108,123,0.12))',
            }}
          />

          {/* Subtle gold-rose edge lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-40"
          >
            <path
              d="M0 200 L150 96 L300 200"
              fill="none"
              stroke="#C998A6"
              strokeWidth="0.9"
            />
          </svg>

          {/* Animated Top Flap */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ rotateX: isOpen ? 180 : 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              zIndex: isOpen ? 5 : 30,
            }}
            className="absolute inset-x-0 top-0 h-[56%]"
          >
            <div
              className="h-full w-full rounded-t-2xl"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background: 'linear-gradient(180deg, #FDF4F6 0%, #EFD4DC 100%)',
                filter: 'drop-shadow(0 6px 10px rgba(167, 108, 123, 0.16))',
              }}
            />
          </motion.div>

          {/* Wax Seal Button Center */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.35, opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-1/2 top-[51%] z-30 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#C88496] via-deep-rose to-[#8B5564] shadow-wax transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/35 sm:h-12 sm:w-12">
                    <Heart className="h-5 w-5 fill-cream/90 text-cream" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Prompt hint beneath envelope */}
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.p
              key="closed-hint"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-muted-text"
            >
              Tap the wax seal to open
            </motion.p>
          ) : (
            <motion.button
              key="refold-btn"
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              onClick={onToggle}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-blush-pink/70 bg-cream/80 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-text transition-colors hover:bg-soft-pink hover:text-dark-text"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Fold the letter back
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
