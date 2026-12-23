import React, { memo, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Mic, MicOff, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { fireRomanticConfetti } from '../components/ConfettiEffect';
import { FloatingBalloons } from '../components/FloatingBalloons';
import { useMicBlow } from '../hooks/useMicBlow';
import { birthdayData } from '../data/birthdayData';

const CANDLE_POSITIONS = [110, 160, 210];

export const BirthdayCake = memo(function BirthdayCake() {
  // true = candle is lit, false = candle is blown out
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [wishMode, setWishMode] = useState(false);
  const [celebrated, setCelebrated] = useState(false);
  const [smokeTick, setSmokeTick] = useState([0, 0, 0]);

  const allOut = candlesLit.every((lit) => !lit);

  const celebrate = useCallback(() => {
    setCelebrated(true);
    fireRomanticConfetti({ originY: 0.56, intensity: 'grand' });
  }, []);

  const blowOutCandle = useCallback(
    (index) => {
      setCandlesLit((prev) => {
        if (!prev[index]) return prev;
        const next = [...prev];
        next[index] = false;
        setSmokeTick((ticks) => {
          const updated = [...ticks];
          updated[index] += 1;
          return updated;
        });
        if (next.every((lit) => !lit)) {
          setTimeout(celebrate, 320);
        }
        return next;
      });
    },
    [celebrate]
  );

  const blowOutNext = useCallback(() => {
    const nextIdx = candlesLit.findIndex((lit) => lit);
    if (nextIdx !== -1) {
      blowOutCandle(nextIdx);
    }
  }, [candlesLit, blowOutCandle]);

  const blowOutAll = useCallback(() => {
    if (allOut) return;
    setCandlesLit([false, false, false]);
    setSmokeTick((t) => t.map((n) => n + 1));
    setTimeout(celebrate, 320);
  }, [allOut, celebrate]);

  const relight = () => {
    setCandlesLit([true, true, true]);
    setCelebrated(false);
    setWishMode(true);
  };

  const mic = useMicBlow({
    onBlowDetected: blowOutNext,
    enabled: wishMode && !allOut,
  });

  return (
    <section
      id="wish"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-soft-pink/45 to-cream px-6 py-24 sm:py-32"
    >
      {/* Subtle zero-cost warm glow behind cake when candles are lit */}
      <FloatingBalloons perSide={2} />
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: allOut ? 0.18 : wishMode ? 0.9 : 0.6,
          scale: allOut ? 0.9 : 1.04,
        }}
        transition={{ duration: 0.75 }}
        className="orb-warm pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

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
            {birthdayData.cake.eyebrow}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-dark-text sm:text-5xl">
            {birthdayData.cake.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm font-light text-muted-text sm:text-base">
            {birthdayData.cake.subtitle}
          </p>
        </motion.div>

        {/* Interactive SVG Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="relative mx-auto mt-10 flex w-full max-w-[360px] flex-col items-center"
        >
          <svg
            viewBox="0 0 320 300"
            role="img"
            aria-label="Interactive birthday cake with three candles"
            className="h-auto w-full select-none overflow-visible drop-shadow-lg"
          >
            <defs>
              <linearGradient id="cakeFrosting" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFBF7" />
                <stop offset="100%" stopColor="#F5E4E8" />
              </linearGradient>
              <linearGradient id="cakeTierBottom" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F3D6DE" />
                <stop offset="100%" stopColor="#E6BAC6" />
              </linearGradient>
              <linearGradient id="candleGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E6CFA8" />
                <stop offset="50%" stopColor="#FFF8F2" />
                <stop offset="100%" stopColor="#D99AAE" />
              </linearGradient>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE8B0" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#F8C697" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#F8C697" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="flameCore" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#E98A68" />
                <stop offset="50%" stopColor="#F5C075" />
                <stop offset="100%" stopColor="#FFF8DE" />
              </linearGradient>
            </defs>

            {/* Ceramic Cake Stand */}
            <ellipse cx="160" cy="264" rx="112" ry="12" fill="#E8D8D8" opacity="0.55" />
            <rect x="148" y="232" width="24" height="28" rx="4" fill="#F2E7E5" />
            <ellipse cx="160" cy="260" rx="52" ry="9" fill="#FFF8F2" stroke="#E4CED4" strokeWidth="1.5" />
            <ellipse cx="160" cy="228" rx="118" ry="14" fill="#FFF8F2" stroke="#E4CED4" strokeWidth="1.5" />

            {/* Bottom Cake Tier */}
            <rect x="64" y="168" width="192" height="58" rx="14" fill="url(#cakeTierBottom)" />
            {/* Ribbon stripe on bottom tier */}
            <rect x="64" y="198" width="192" height="10" fill="#D99AAE" opacity="0.55" />
            {/* Soft frosting drips on bottom tier */}
            <path
              d="M64 176 Q78 192 92 178 Q106 196 120 176 Q136 190 150 176 Q168 198 184 177 Q200 192 216 177 Q234 196 256 176 L256 168 L64 168 Z"
              fill="#FFF8F2"
            />
            {/* Sugar pearls along base */}
            {[82, 102, 122, 142, 160, 178, 198, 218, 238].map((px) => (
              <circle key={px} cx={px} cy="222" r="3.4" fill="#FFF8F2" opacity="0.92" />
            ))}

            {/* Top Cake Tier */}
            <rect x="90" y="114" width="140" height="56" rx="12" fill="url(#cakeFrosting)" stroke="#ECD6DC" strokeWidth="1" />
            {/* Cream frosting drips on top tier */}
            <path
              d="M90 124 Q102 142 114 126 Q128 148 142 125 Q156 138 172 126 Q188 146 204 125 Q218 140 230 124 L230 116 L90 116 Z"
              fill="#F8E7EA"
            />
            {/* Top icing oval */}
            <ellipse cx="160" cy="116" rx="70" ry="12" fill="#FFFDFB" stroke="#ECD6DC" strokeWidth="1" />

            {/* Delicate blush berries / rose buds on top */}
            <circle cx="132" cy="118" r="5.5" fill="#D99AAE" />
            <circle cx="188" cy="118" r="5.5" fill="#D99AAE" />
            <circle cx="130" cy="116.5" r="1.5" fill="#FFF8F2" opacity="0.8" />
            <circle cx="186" cy="116.5" r="1.5" fill="#FFF8F2" opacity="0.8" />
            <circle cx="160" cy="122" r="3.5" fill="#E9BFCB" />

            {/* Three Interactive Tapered Candles */}
            {CANDLE_POSITIONS.map((cx, i) => {
              const isLit = candlesLit[i];
              return (
                <g
                  key={cx}
                  transform={`translate(${cx}, 64)`}
                  onClick={() => isLit && blowOutCandle(i)}
                  role="button"
                  tabIndex={isLit ? 0 : -1}
                  aria-label={isLit ? `Candle ${i + 1}, lit. Click to blow out.` : `Candle ${i + 1}, blown out.`}
                  onKeyDown={(e) => {
                    if (isLit && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      blowOutCandle(i);
                    }
                  }}
                  className={isLit ? 'cursor-pointer focus:outline-none' : ''}
                >
                  {/* Candle stick */}
                  <rect x="-5.5" y="4" width="11" height="48" rx="4" fill="url(#candleGrad)" stroke="#E3C8CF" strokeWidth="0.8" />
                  {/* Diagonal blush stripe */}
                  <path d="M-5 20 L5.5 14 M-5 32 L5.5 26 M-5 44 L5.5 38" stroke="#D99AAE" strokeWidth="1.6" opacity="0.55" />
                  {/* Wick */}
                  <line x1="0" y1="4" x2="0" y2="-4" stroke="#5A4047" strokeWidth="1.6" strokeLinecap="round" />

                  {/* Lit flame + soft halo */}
                  {isLit && (
                    <g transform="translate(0, -14)">
                      <circle cx="0" cy="2" r="24" fill="url(#flameGlow)" />
                      <g
                        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
                        className="animate-flame"
                      >
                        <path
                          d="M0 -12 C6 -4, 7 5, 0 10 C-7 5, -6 -4, 0 -12 Z"
                          fill="url(#flameCore)"
                        />
                        <path
                          d="M0 -4 C2.5 0, 2.5 5, 0 7.5 C-2.5 5, -2.5 0, 0 -4 Z"
                          fill="#FFFDF6"
                          opacity="0.9"
                        />
                      </g>
                    </g>
                  )}

                  {/* Smoke wisp when blown out */}
                  {!isLit && smokeTick[i] > 0 && (
                    <g key={smokeTick[i]} transform="translate(0, -6)">
                      <circle
                        cx="0"
                        cy="0"
                        r="6"
                        fill="#C8B6BC"
                        className="animate-smoke"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Interactive Controls & States */}
        <div className="mt-8 flex min-h-[128px] flex-col items-center justify-start">
          <AnimatePresence mode="wait">
            {!wishMode && !celebrated && (
              <motion.div
                key="start-wish"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <button
                  type="button"
                  onClick={() => setWishMode(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-deep-rose-dark px-9 py-4 text-sm font-medium tracking-[0.08em] text-cream shadow-soft-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-dark-text hover:shadow-glow"
                >
                  <Flame className="h-4 w-4 text-[#FFE3A6]" />
                  <span>Make a Wish</span>
                </button>
              </motion.div>
            )}

            {wishMode && !celebrated && (
              <motion.div
                key="blowing-mode"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center gap-4"
              >
                <p className="max-w-md text-sm leading-relaxed text-dark-text sm:text-base">
                  {birthdayData.cake.instruction}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={blowOutAll}
                    className="inline-flex items-center gap-2 rounded-full bg-deep-rose-dark px-6 py-3 text-sm font-medium text-cream shadow-soft transition-all hover:bg-dark-text"
                  >
                    <Wind className="h-4 w-4" />
                    <span>Blow Out Candles</span>
                  </button>

                  <button
                    type="button"
                    onClick={mic.isListening ? mic.stopListening : mic.startListening}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors ${
                      mic.isListening
                        ? 'border-deep-rose-dark bg-soft-pink text-deep-rose-dark'
                        : 'border-blush-pink bg-cream text-dark-text hover:bg-soft-pink'
                    }`}
                  >
                    {mic.isListening ? (
                      <>
                        <MicOff className="h-4 w-4" />
                        <span>Listening... Blow Gently</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4" />
                        <span>Use Mic to Blow</span>
                      </>
                    )}
                  </button>
                </div>

                {mic.micError && (
                  <p className="text-xs text-deep-rose-dark">{mic.micError}</p>
                )}
              </motion.div>
            )}

            {celebrated && (
              <motion.div
                key="wish-granted"
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <p className="font-script text-4xl text-deep-rose-dark sm:text-5xl">
                  {birthdayData.cake.successTitle}
                </p>
                <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-muted-text sm:text-base">
                  {birthdayData.cake.successSubtitle}
                </p>
                <button
                  type="button"
                  onClick={relight}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-blush-pink/80 bg-cream px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-text transition-colors hover:bg-soft-pink hover:text-dark-text"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Relight Candles</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
});
