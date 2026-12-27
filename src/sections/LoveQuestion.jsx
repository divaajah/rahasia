import React, { memo, useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { fireRomanticConfetti } from '../components/ConfettiEffect';
import { birthdayData } from '../data/birthdayData';

export const LoveQuestion = memo(function LoveQuestion() {
  const [answeredYes, setAnsweredYes] = useState(false);
  const [noPosition, setNoPosition] = useState(null);
  const areaRef = useRef(null);
  const noButtonRef = useRef(null);
  const { loveQuestion } = birthdayData;

  const moveNoButton = useCallback(() => {
    const area = areaRef.current;
    const button = noButtonRef.current;
    if (!area || !button) return;

    const maxX = Math.max(0, area.clientWidth - button.offsetWidth);
    const maxY = Math.max(0, area.clientHeight - button.offsetHeight);

    setNoPosition({
      x: Math.floor(Math.random() * (maxX + 1)),
      y: Math.floor(Math.random() * (maxY + 1)),
    });
  }, []);

  const handleYes = () => {
    setAnsweredYes(true);
    fireRomanticConfetti({ originY: 0.68, intensity: 'normal' });
  };

  const preventNoClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    moveNoButton();
  };

  return (
    <section
      id="love-question"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F2] via-[#F8E7EA] to-[#F5DCE3] px-6 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <Heart className="mx-auto h-7 w-7 fill-dusty-rose/40 text-deep-rose-dark" />
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-dark-text sm:text-5xl">
            {loveQuestion.question}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!answeredYes ? (
            <motion.div
              key="love-buttons"
              ref={areaRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="relative mt-10 h-44 w-full"
            >
              <button
                type="button"
                onClick={handleYes}
                style={{
                  left: '50%',
                  top: 40,
                  transform: 'translateX(calc(-100% - 18px))',
                }}
                className="absolute rounded-full bg-deep-rose-dark px-8 py-3 text-sm font-medium text-cream shadow-soft transition-colors hover:bg-dark-text"
              >
                {loveQuestion.yesLabel}
              </button>

              <motion.span
                ref={noButtonRef}
                role="button"
                aria-disabled="true"
                tabIndex={-1}
                onPointerEnter={moveNoButton}
                onPointerDown={preventNoClick}
                onTouchStart={preventNoClick}
                onClick={preventNoClick}
                onFocus={moveNoButton}
                onKeyDown={preventNoClick}
                onContextMenu={preventNoClick}
                animate={{
                  left: noPosition ? noPosition.x : 'calc(50% + 18px)',
                  top: noPosition ? noPosition.y : 40,
                }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="absolute cursor-not-allowed select-none rounded-full border border-blush-pink bg-cream px-8 py-3 text-sm font-medium text-dark-text"
              >
                {loveQuestion.noLabel}
              </motion.span>
            </motion.div>
          ) : (
            <motion.div
              key="love-answer"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-10 max-w-xl rounded-3xl border border-blush-pink/70 bg-cream/85 p-8 shadow-soft-lg"
            >
              <Heart className="mx-auto h-8 w-8 fill-dusty-rose/60 text-deep-rose-dark" />
              <p className="mt-4 font-serif text-2xl italic leading-relaxed text-dark-text sm:text-3xl">
                {loveQuestion.yesResponse}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
});
