import React, { memo } from 'react';
import { motion } from 'framer-motion';
import {
  Coffee,
  Flower2,
  Heart,
  Smile,
  Sparkles,
  Sun,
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
  const { reasons } = birthdayData;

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
        </motion.div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = ICON_MAP[reason.icon] || Heart;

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
                <div
                  className="group flex h-full w-full flex-col rounded-3xl border border-blush-pink/60 bg-cream/75 p-7 text-left shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-dusty-rose/70 hover:bg-cream hover:shadow-soft-lg"
                >
                  {/* Top icon & number */}
                  <div className="flex w-full items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-soft-pink text-deep-rose-dark transition-colors duration-300 group-hover:bg-blush-pink/70">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-lg italic text-dusty-rose">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-6 font-serif text-2xl font-medium text-dark-text">
                    {reason.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
