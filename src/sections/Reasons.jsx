import React, { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Coffee,
  Flower2,
  Heart,
  Smile,
  Sparkles,
  Sun,
  ChevronDown,
} from 'lucide-react';
import { birthdayData } from '../data/birthdayData';

const ICON_MAP = {
  smile: Smile,
  sparkles: Sparkles,
  heart: Heart,
  coffee: Coffee,
  sun: Sun,
  flower: Flower2,
};

export const Reasons = memo(function Reasons() {
  const [expandedId, setExpandedId] = useState(null);
  const { reasons } = birthdayData;

  const toggleCard = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="reasons"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-soft-pink/30 to-cream px-6 py-24 sm:py-32"
    >
      {/* Zero-cost subtle decorative glow */}
      <div
        aria-hidden="true"
        className="orb-blush pointer-events-none absolute right-[-6%] top-[18%] h-[24rem] w-[24rem] rounded-full"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-deep-rose-dark">
            <Heart className="h-3.5 w-3.5 fill-dusty-rose/60" aria-hidden="true" />
            From My Point of View
          </span>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-dark-text sm:text-5xl">
            Little Things I Love About You
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm font-light text-muted-text sm:text-base">
            There are a hundred more, honestly. Tap any card to read a little extra note.
          </p>
        </motion.div>

        {/* Interactive Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = ICON_MAP[reason.icon] || Heart;
            const isExpanded = expandedId === reason.id;

            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleCard(reason.id)}
                  aria-expanded={isExpanded}
                  className={`group flex h-full w-full flex-col rounded-3xl border p-7 text-left transition-all duration-300 ${
                    isExpanded
                      ? 'border-dusty-rose/80 bg-cream shadow-soft-lg -translate-y-1'
                      : 'border-blush-pink/60 bg-cream/75 shadow-soft hover:-translate-y-1.5 hover:border-dusty-rose/70 hover:bg-cream hover:shadow-soft-lg'
                  }`}
                >
                  {/* Top icon & number */}
                  <div className="flex w-full items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                        isExpanded
                          ? 'bg-deep-rose-dark text-cream'
                          : 'bg-soft-pink text-deep-rose-dark group-hover:bg-blush-pink/70'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-lg italic text-dusty-rose">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Title & teaser */}
                  <h3 className="mt-6 font-serif text-2xl font-medium text-dark-text">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-muted-text">
                    {reason.teaser}
                  </p>

                  {/* Expanded deeper note */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 border-t border-blush-pink/55 pt-4">
                          <p className="font-serif text-[1.08rem] italic leading-relaxed text-dark-text/90">
                            &ldquo;{reason.note}&rdquo;
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Subtle expand indicator */}
                  <div className="mt-auto flex items-center gap-1.5 pt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-deep-rose-dark/80">
                    <span>{isExpanded ? 'Close note' : 'Read more'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
                      }`}
                    />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
