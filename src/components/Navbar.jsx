import React, { memo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { birthdayData } from '../data/birthdayData';

const NAV_LINKS = [
  { href: '#letter', label: 'Letter' },
  { href: '#memories', label: 'Memories' },
  { href: '#reasons', label: 'Reasons' },
  { href: '#song', label: 'Our Song' },
  { href: '#wish', label: 'Wish' },
  { href: '#secret', label: 'Secret' },
];

export const Navbar = memo(function Navbar({ visible }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!visible) return null;

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-30 flex justify-center px-4 pt-4"
      >
        <nav
          aria-label="Primary navigation"
          className={`flex w-full max-w-4xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'glass-rose shadow-soft'
              : 'bg-cream/55 backdrop-blur-sm border border-blush-pink/35'
          }`}
        >
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2 text-dark-text transition-colors hover:text-deep-rose-dark"
          >
            <Heart className="h-4 w-4 fill-dusty-rose/80 text-deep-rose" aria-hidden="true" />
            <span className="font-handwriting text-lg font-medium tracking-wide sm:text-xl">
              For {birthdayData.recipientName}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-muted-text transition-colors hover:bg-soft-pink/80 hover:text-dark-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-blush-pink/60 bg-cream/80 text-dark-text transition-colors hover:bg-soft-pink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-[72px] z-30 rounded-3xl glass-rose p-4 shadow-soft-lg md:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="flex items-center justify-center rounded-2xl bg-cream/80 px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-dark-text transition-colors hover:bg-soft-pink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});
