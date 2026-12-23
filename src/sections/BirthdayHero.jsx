import React, { memo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { FloatingHearts } from '../components/FloatingHearts';
import { FloatingBalloons } from '../components/FloatingBalloons';
import { SparkleEffect } from '../components/SparkleEffect';
import { birthdayData } from '../data/birthdayData';

function formatBirthdayDate(isoDate) {
  if (!isoDate) return '';
  try {
    const [year, month, day] = isoDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export const BirthdayHero = memo(function BirthdayHero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const yContent = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const yFlorals = useTransform(scrollYProgress, [0, 1], [0, -48]);

  const scrollToLetter = () => {
    document.querySelector('#letter')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F8E7EA] via-[#FFF8F2] to-[#FFF8F2] px-6 pb-20 pt-28"
    >
      {/* Zero-cost luminous background orbs */}
      <div
        aria-hidden="true"
        className="orb-blush pointer-events-none absolute left-[-10%] top-[10%] h-[24rem] w-[24rem] rounded-full sm:h-[32rem] sm:w-[32rem]"
      />
      <div
        aria-hidden="true"
        className="orb-rose pointer-events-none absolute bottom-[6%] right-[-10%] h-[26rem] w-[26rem] rounded-full sm:h-[34rem] sm:w-[34rem]"
      />

      {/* Delicate floating botanical line-art flowers (scroll-linked parallax) */}
      <motion.div
        aria-hidden="true"
        style={{ y: yFlorals }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.svg
          viewBox="0 0 120 120"
          className="absolute left-[4%] top-[18%] h-20 w-20 text-dusty-rose/35 sm:h-28 sm:w-28"
          animate={{ rotate: [0, 6, 0], y: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M60 60 C45 30, 20 35, 30 60 C40 75, 55 68, 60 60 Z" />
          <path d="M60 60 C30 75, 35 100, 60 90 C75 80, 68 65, 60 60 Z" />
          <path d="M60 60 C75 90, 100 85, 90 60 C80 45, 65 52, 60 60 Z" />
          <path d="M60 60 C90 45, 85 20, 60 30 C45 40, 52 55, 60 60 Z" />
          <circle cx="60" cy="60" r="6" fill="#E9BFCB" fillOpacity="0.45" />
        </motion.svg>

        <motion.svg
          viewBox="0 0 120 120"
          className="absolute bottom-[16%] right-[5%] h-24 w-24 text-dusty-rose/35 sm:h-32 sm:w-32"
          animate={{ rotate: [0, -7, 0], y: [0, 12, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M60 60 C42 26, 18 42, 34 62 C44 74, 56 66, 60 60 Z" />
          <path d="M60 60 C26 78, 42 102, 62 86 C74 76, 66 64, 60 60 Z" />
          <path d="M60 60 C78 94, 102 78, 86 58 C76 46, 64 54, 60 60 Z" />
          <path d="M60 60 C94 42, 78 18, 58 34 C46 44, 54 56, 60 60 Z" />
          <circle cx="60" cy="60" r="5" fill="#E6CFA8" fillOpacity="0.55" />
        </motion.svg>
      </motion.div>

      <FloatingBalloons perSide={3} />
      <FloatingHearts count={6} />
      <SparkleEffect count={8} />

      {/* Main Content */}
      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-10 flex max-w-3xl flex-col items-center text-center"
      >
        {/* Date & Optional Age Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-blush-pink/70 bg-cream/75 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-deep-rose-dark shadow-sm backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-deep-rose" aria-hidden="true" />
          <span>{formatBirthdayDate(birthdayData.birthdayDate)}</span>
          {birthdayData.age && (
            <>
              <span aria-hidden="true" className="text-dusty-rose">•</span>
              <span>Turning {birthdayData.age}</span>
            </>
          )}
        </motion.div>

        {/* Primary Birthday Greeting */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl font-medium leading-[1.08] tracking-tight text-dark-text sm:text-6xl md:text-7xl"
        >
          {birthdayData.heroMessage}
        </motion.h1>

        {/* Elegant Handwritten Recipient Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 flex flex-col items-center"
        >
          <span className="font-script text-5xl text-deep-rose-dark sm:text-6xl md:text-7xl">
            {birthdayData.recipientName}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 18"
            className="-mt-1 h-4 w-44 text-dusty-rose/70 sm:w-56"
            fill="none"
          >
            <path
              d="M6 12 Q110 1 214 10"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72 }}
          className="mt-6 max-w-xl text-base font-light leading-relaxed text-muted-text sm:text-lg md:text-xl"
        >
          {birthdayData.heroSubheading}
        </motion.p>

        {/* Tagline note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 0.9, delay: 0.92 }}
          className="mt-3 font-handwriting text-xl text-deep-rose sm:text-2xl"
        >
          &ldquo;{birthdayData.tagline}&rdquo;
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.05 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={scrollToLetter}
            className="group inline-flex items-center gap-2.5 rounded-full border border-deep-rose/35 bg-cream/90 px-8 py-3.5 text-sm font-medium tracking-[0.08em] text-dark-text shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-deep-rose-dark hover:bg-deep-rose-dark hover:text-cream"
          >
            <span>{birthdayData.heroButtonLabel}</span>
            <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </motion.div>

      {/* Delicate Scroll Indicator */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.26em] text-muted-text/80">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-deep-rose/70 to-transparent"
        />
      </motion.div>
    </section>
  );
});
