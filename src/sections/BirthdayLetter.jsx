import React, { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather } from 'lucide-react';
import { Envelope } from '../components/Envelope';
import { birthdayData } from '../data/birthdayData';

export const BirthdayLetter = memo(function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const { letter, senderName } = birthdayData;

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-soft-pink/35 to-cream px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-deep-rose-dark">
            <Feather className="h-3.5 w-3.5" aria-hidden="true" />
            {letter.label}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-dark-text sm:text-5xl">
            {letter.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm font-light text-muted-text sm:text-base">
            Every word here was written slowly, thinking of you.
          </p>
        </motion.div>

        {/* Interactive Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14"
        >
          <Envelope
            isOpen={isOpen}
            onToggle={() => setIsOpen((prev) => !prev)}
            letter={letter}
          />
        </motion.div>

        {/* Expanded Love Letter Card */}
        <AnimatePresence>
          {isOpen && (
            <motion.article
              key="love-letter-sheet"
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="letter-paper relative mx-auto mt-10 max-w-2xl rounded-3xl border border-blush-pink/70 p-8 shadow-soft-lg sm:p-12 md:p-14"
            >
              {/* Soft corner accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 h-6 w-6 rounded-tl-xl border-l border-t border-dusty-rose/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 rounded-br-xl border-b border-r border-dusty-rose/45"
              />

              {/* Salutation */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45 }}
                className="font-handwriting text-3xl text-deep-rose-dark sm:text-4xl"
              >
                {letter.salutation}
              </motion.p>

              {/* Staggered Paragraphs */}
              <div className="mt-6 space-y-5 font-serif text-lg leading-[1.9] text-dark-text/95 sm:text-[1.22rem]">
                {letter.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.72 + idx * 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Signature */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.75 + letter.paragraphs.length * 0.42,
                }}
                className="mt-10 border-t border-blush-pink/55 pt-6 text-right"
              >
                <p className="font-serif text-lg italic text-muted-text">
                  {letter.closing}
                </p>
                <p className="mt-2 font-script text-4xl text-deep-rose-dark sm:text-5xl">
                  {senderName}
                </p>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
});
