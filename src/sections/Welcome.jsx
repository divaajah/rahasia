import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FloatingHearts } from '../components/FloatingHearts';
import { FloatingBalloons } from '../components/FloatingBalloons';
import { SparkleEffect } from '../components/SparkleEffect';
import { birthdayData } from '../data/birthdayData';

export function Welcome({ onEnter }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onEnter();
    }, 600);
  };

  return (
    <motion.section
      key="welcome-entrance"
      aria-label="The Secret Entrance"
      initial={{ opacity: 0 }}
      animate={
        isOpening
          ? { opacity: 0, scale: 1.05 }
          : { opacity: 1, scale: 1 }
      }
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF8F2] via-[#F8E7EA] to-[#F1D5DD] px-6 py-12"
    >
      {/* Zero-cost radial ambient blooms (no heavy blur filter rasterization) */}
      <div
        aria-hidden="true"
        className="orb-blush anim-orb pointer-events-none absolute -left-28 -top-28 h-[26rem] w-[26rem] rounded-full sm:h-[34rem] sm:w-[34rem]"
      />
      <div
        aria-hidden="true"
        className="orb-rose anim-orb pointer-events-none absolute -bottom-28 -right-28 h-[26rem] w-[26rem] rounded-full sm:h-[36rem] sm:w-[36rem]"
        style={{ animationDelay: '-4s' }}
      />
      <div
        aria-hidden="true"
        className="orb-cream pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      <FloatingBalloons perSide={3} />
      <FloatingHearts count={9} />
      <SparkleEffect count={10} />

      {/* Center Content */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Eyebrow with delicate lines */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-deep-rose/50 sm:w-12" />
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-deep-rose-dark sm:text-xs">
            {birthdayData.entrance.eyebrow}
          </span>
          <span className="h-px w-8 bg-deep-rose/50 sm:w-12" />
        </motion.div>

        {/* Main romantic greeting */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl font-medium tracking-tight text-dark-text sm:text-6xl md:text-7xl"
        >
          <span className="italic">{birthdayData.entrance.heading}</span>
        </motion.h1>

        {/* Subtle subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-md text-base font-light leading-relaxed text-muted-text sm:text-lg"
        >
          {birthdayData.entrance.subtitle}
        </motion.p>

        {/* Signature CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={handleOpen}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-deep-rose-dark px-9 py-4 text-sm font-medium tracking-[0.08em] text-cream shadow-soft-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-dark-text hover:shadow-glow active:translate-y-0 active:scale-[0.98] sm:px-10 sm:py-4 sm:text-[15px]"
          >
            {/* Shimmer sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cream/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
            />
            <Heart className="h-4 w-4 fill-blush-pink text-blush-pink transition-transform duration-300 group-hover:scale-125" />
            <span>{birthdayData.entrance.buttonLabel}</span>
          </button>
        </motion.div>

        {/* Soft bottom whisper */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-12 font-handwriting text-xl text-deep-rose-dark/85 sm:text-2xl"
        >
          {birthdayData.tagline}
        </motion.p>
      </div>
    </motion.section>
  );
}
