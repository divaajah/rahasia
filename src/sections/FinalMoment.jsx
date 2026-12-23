import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { FloatingHearts } from '../components/FloatingHearts';
import { FloatingBalloons } from '../components/FloatingBalloons';
import { SparkleEffect } from '../components/SparkleEffect';
import { birthdayData } from '../data/birthdayData';

export const FinalMoment = memo(function FinalMoment({ onReplay }) {
  return (
    <footer
      id="final"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8E7EA] via-[#F2D5DD] to-[#FFF8F2] px-6 pb-28 pt-24 sm:pb-24 sm:pt-32"
    >
      <FloatingBalloons perSide={3} />
      <FloatingHearts count={8} />
      <SparkleEffect count={10} />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Favorite Photo Keepsake Frame */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-12 max-w-lg"
        >
          <div
            aria-hidden="true"
            className="orb-cream pointer-events-none absolute -inset-8 -z-10 rounded-full"
          />
          <figure className="rounded-3xl border border-cream bg-warm-paper p-3 pb-5 shadow-soft-lg sm:p-4 sm:pb-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-soft-pink">
              <img
                src={birthdayData.favoritePhoto.image}
                alt={birthdayData.favoritePhoto.caption}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 font-handwriting text-xl text-muted-text sm:text-2xl">
              {birthdayData.favoritePhoto.caption}
            </figcaption>
          </figure>
        </motion.div>

        {/* Closing Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="font-serif text-4xl font-medium leading-tight tracking-tight text-dark-text sm:text-5xl md:text-6xl"
        >
          {birthdayData.finalHeading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.22 }}
          className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-muted-text sm:text-lg"
        >
          {birthdayData.finalSubtitle}
        </motion.p>

        {/* Closing Signature */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="mt-8 flex flex-col items-center"
        >
          <p className="font-serif text-xl italic text-dark-text sm:text-2xl">
            {birthdayData.closingMessage}
          </p>
          <div className="mt-4 flex items-center gap-2 text-deep-rose-dark">
            <Heart className="h-4 w-4 fill-dusty-rose" aria-hidden="true" />
            <span className="font-script text-4xl sm:text-5xl">
              {birthdayData.senderName}
            </span>
            <Heart className="h-4 w-4 fill-dusty-rose" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Replay CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onReplay}
            className="group inline-flex items-center gap-3 rounded-full bg-deep-rose-dark px-8 py-4 text-sm font-medium tracking-[0.08em] text-cream shadow-soft-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-dark-text hover:shadow-glow active:translate-y-0"
          >
            <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
            <span>Replay Our Little Story</span>
          </button>
        </motion.div>

        <p className="mt-12 text-[11px] uppercase tracking-[0.22em] text-muted-text/70">
          Made with love for {birthdayData.recipientName}
        </p>
      </div>
    </footer>
  );
});
