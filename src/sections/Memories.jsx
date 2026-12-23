import React, { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { birthdayData } from '../data/birthdayData';

const TAPE_STYLES = {
  left: 'left-5 -top-3 -rotate-[8deg]',
  center: 'left-1/2 -top-3 -translate-x-1/2 rotate-[2deg]',
  right: 'right-5 -top-3 rotate-[7deg]',
};

// Slight vertical offsets for authentic asymmetric scrapbook rhythm on desktop
const CARD_OFFSETS = [
  'md:translate-y-0',
  'md:translate-y-8',
  'md:translate-y-2',
  'md:translate-y-6',
  'md:-translate-y-2',
  'md:translate-y-10',
];

export const Memories = memo(function Memories() {
  const [activeIndex, setActiveIndex] = useState(null);
  const { memories } = birthdayData;

  return (
    <section
      id="memories"
      className="scrapbook-paper relative overflow-hidden px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-deep-rose-dark">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            Our Little Scrapbook
          </span>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-dark-text sm:text-5xl">
            Our Little Memories
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm font-light text-muted-text sm:text-base">
            Little snapshots I keep close to my heart. Tap any polaroid to open the memory.
          </p>
        </motion.div>

        {/* Asymmetric Polaroid Scrapbook Grid */}
        <div className="mt-16 grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:grid-cols-3">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 32, rotate: memory.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: memory.rotation }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: (index % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative mx-auto w-full max-w-[320px] ${CARD_OFFSETS[index % CARD_OFFSETS.length]}`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open memory: ${memory.caption}`}
                className="group relative block w-full rounded-[6px] bg-cream p-3 pb-7 text-left shadow-polaroid transition-all duration-500 ease-out hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.02] hover:shadow-polaroid-hover focus-visible:z-20 focus-visible:rotate-0"
              >
                {/* Translucent Washi Tape Strip */}
                <span
                  aria-hidden="true"
                  className={`washi-tape pointer-events-none absolute z-10 h-6 w-20 rounded-[2px] ${
                    TAPE_STYLES[memory.tapePosition] || TAPE_STYLES.center
                  }`}
                />

                {/* Photo frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-soft-pink">
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle hover caption overlay pill */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-dark-text/45 via-dark-text/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-cream/90 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-dark-text backdrop-blur-sm">
                      View Memory
                    </span>
                  </div>
                </div>

                {/* Polaroid caption & optional date */}
                <div className="mt-4 px-1 text-center">
                  <p className="font-handwriting text-xl leading-snug text-dark-text transition-colors group-hover:text-deep-rose-dark sm:text-[1.4rem]">
                    {memory.caption}
                  </p>
                  {memory.date && (
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-text/80">
                      {memory.date}
                    </p>
                  )}
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <PhotoLightbox
        memories={memories}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIdx) => setActiveIndex(nextIdx)}
      />
    </section>
  );
});
