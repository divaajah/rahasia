import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function GiftBox({ isOpen, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={isOpen}
      aria-label={isOpen ? 'Gift box is open' : 'Open the secret gift box'}
      className={`group relative mx-auto flex h-56 w-56 items-end justify-center focus-visible:outline-offset-8 sm:h-64 sm:w-64 ${
        isOpen ? 'cursor-default' : 'cursor-pointer'
      }`}
    >
      {/* Warm golden-rose radial glow emerging from inside */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          scale: isOpen ? 1.65 : 0.85,
          opacity: isOpen ? 0.95 : 0.35,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="orb-warm pointer-events-none absolute bottom-6 h-56 w-56 rounded-full"
      />

      {/* Little floating sparkles when opening */}
      {isOpen && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 12, scale: 0.7 }}
          animate={{ opacity: [0, 1, 0], y: -70, scale: 1.25 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="pointer-events-none absolute bottom-28 z-20 flex gap-3 text-deep-rose"
        >
          <Sparkles className="h-6 w-6 text-[#D8B474]" />
          <Sparkles className="h-5 w-5 -translate-y-4 text-dusty-rose" />
          <Sparkles className="h-6 w-6 text-[#D8B474]" />
        </motion.div>
      )}

      {/* Ground shadow */}
      <div
        aria-hidden="true"
        className="absolute bottom-1 h-5 w-44 rounded-full bg-dark-text/10 blur-md sm:w-52"
      />

      <motion.div
        className="relative flex flex-col items-center"
        animate={
          isOpen
            ? { y: 4 }
            : {
                y: [0, -5, 0],
                rotate: [0, -1.2, 1.2, 0],
              }
        }
        transition={
          isOpen
            ? { duration: 0.4 }
            : {
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
      >
        {/* Gift Box Lid + Bow */}
        <motion.div
          initial={false}
          animate={
            isOpen
              ? { y: -78, x: 26, rotate: 24, opacity: 0.92 }
              : { y: 0, x: 0, rotate: 0, opacity: 1 }
          }
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          className="relative z-20 flex flex-col items-center"
        >
          {/* Silk Bow */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 48"
            className="-mb-2 h-11 w-28 drop-shadow-sm sm:h-12 sm:w-32"
          >
            <path
              d="M60 36 C42 10, 12 8, 18 28 C22 40, 46 38, 60 36 Z"
              fill="#D99AAE"
              stroke="#A76C7B"
              strokeWidth="1.5"
            />
            <path
              d="M60 36 C78 10, 108 8, 102 28 C98 40, 74 38, 60 36 Z"
              fill="#CE8BA1"
              stroke="#A76C7B"
              strokeWidth="1.5"
            />
            <path
              d="M60 34 C48 22, 26 20, 30 31"
              fill="none"
              stroke="#F8E7EA"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M60 34 C72 22, 94 20, 90 31"
              fill="none"
              stroke="#F8E7EA"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
            <rect
              x="51"
              y="26"
              width="18"
              height="16"
              rx="6"
              fill="#A76C7B"
            />
          </svg>

          {/* Lid Bar */}
          <div className="relative flex h-10 w-44 items-center justify-center rounded-xl border border-blush-pink/80 bg-gradient-to-b from-cream to-soft-pink shadow-md sm:h-11 sm:w-52">
            {/* Vertical ribbon on lid */}
            <div className="h-full w-7 bg-gradient-to-b from-dusty-rose to-deep-rose/90 shadow-inner" />
          </div>
        </motion.div>

        {/* Gift Box Body */}
        <div className="relative z-10 -mt-1 flex h-32 w-40 items-center justify-center overflow-hidden rounded-b-2xl rounded-t-sm border border-blush-pink/80 bg-gradient-to-b from-[#FCEEF1] to-[#F5DDE3] shadow-soft-lg transition-shadow duration-300 group-hover:shadow-glow sm:h-36 sm:w-48">
          {/* Inner dark top lip shadow when lid opens */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: isOpen ? 0.25 : 0.08 }}
            className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-deep-rose to-transparent"
          />

          {/* Vertical ribbon */}
          <div className="h-full w-7 bg-gradient-to-r from-[#C88497] via-dusty-rose to-[#C88497] shadow-inner" />

          {/* Horizontal satin band */}
          <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gradient-to-b from-[#D99AAE]/85 via-[#C88497]/90 to-[#B9788A]/85" />

          {/* Tiny soft diagonal shimmer on hover */}
          {!isOpen && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-cream/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
        </div>
      </motion.div>
    </button>
  );
}
