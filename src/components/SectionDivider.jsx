import React, { memo } from 'react';
import { motion } from 'framer-motion';

export const SectionDivider = memo(function SectionDivider({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 px-6 ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-16 origin-right bg-gradient-to-r from-transparent to-dusty-rose/60 sm:w-28"
      />
      <svg
        viewBox="0 0 28 20"
        className="h-4 w-6 shrink-0 text-deep-rose/60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M14 16.5C14 16.5 6 11.7 6 6.8C6 4.4 7.9 2.5 10.2 2.5C11.8 2.5 13.2 3.4 14 4.8C14.8 3.4 16.2 2.5 17.8 2.5C20.1 2.5 22 4.4 22 6.8C22 11.7 14 16.5 14 16.5Z" />
        <circle cx="2.5" cy="10" r="1" fill="currentColor" stroke="none" />
        <circle cx="25.5" cy="10" r="1" fill="currentColor" stroke="none" />
      </svg>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-16 origin-left bg-gradient-to-l from-transparent to-dusty-rose/60 sm:w-28"
      />
    </div>
  );
});
