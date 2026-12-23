import React, { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { GiftBox } from '../components/GiftBox';
import { FloatingHearts } from '../components/FloatingHearts';
import { fireRomanticConfetti } from '../components/ConfettiEffect';
import { birthdayData } from '../data/birthdayData';

export const SecretMessage = memo(function SecretMessage() {
  const [isOpen, setIsOpen] = useState(false);
  const { secret, senderName } = birthdayData;

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    fireRomanticConfetti({ originY: 0.55, intensity: 'normal' });
  };

  return (
    <section
      id="secret"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-[#F5DCE3]/75 to-[#F8E7EA] px-6 py-24 sm:py-32"
    >
      {/* Extra floating hearts bloom when unwrapped */}
      <FloatingHearts count={isOpen ? 10 : 5} />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-deep-rose-dark">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {secret.teaserEyebrow}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-dark-text sm:text-5xl">
            {secret.teaserHeading}
          </h2>
          {!isOpen && (
            <p className="mx-auto mt-3 max-w-md text-sm font-light text-muted-text sm:text-base">
              {secret.hint}
            </p>
          )}
        </motion.div>

        {/* Interactive Gift Box */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mt-10"
        >
          <GiftBox isOpen={isOpen} onOpen={handleOpen} />
        </motion.div>

        {/* Cinematic Revealed Secret Message */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="secret-reveal-card"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="glass-rose relative mx-auto mt-10 max-w-2xl rounded-4xl p-8 shadow-soft-lg sm:p-12"
            >
              <div className="mb-5 flex justify-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-soft-pink text-deep-rose-dark shadow-sm">
                  <Heart className="h-5 w-5 fill-dusty-rose/80 text-deep-rose-dark" />
                </span>
              </div>

              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-deep-rose-dark">
                {secret.label}
              </span>

              <p className="mt-5 font-serif text-xl italic leading-[1.85] text-dark-text sm:text-2xl">
                &ldquo;{secret.message}&rdquo;
              </p>

              <p className="mt-6 font-handwriting text-2xl text-deep-rose-dark sm:text-3xl">
                {secret.footnote} — {senderName}
              </p>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-blush-pink/80 bg-cream/80 px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-text transition-colors hover:bg-soft-pink hover:text-dark-text"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Wrap it back</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
});
