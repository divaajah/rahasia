import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { MusicPlayer } from './components/MusicPlayer';
import { FloatingBalloons } from './components/FloatingBalloons';
import { SectionDivider } from './components/SectionDivider';
import { Welcome } from './sections/Welcome';
import { BirthdayHero } from './sections/BirthdayHero';
import { BirthdayLetter } from './sections/BirthdayLetter';
import { Memories } from './sections/Memories';
import { Reasons } from './sections/Reasons';
import { OurSong } from './sections/OurSong';
import { BirthdayCake } from './sections/BirthdayCake';
import { SecretMessage } from './sections/SecretMessage';
import { LoveQuestion } from './sections/LoveQuestion';
import { FinalMoment } from './sections/FinalMoment';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { birthdayData } from './data/birthdayData';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const audio = useAudioPlayer(birthdayData.music.source);

  // Lock scroll while the secret entrance screen is active
  useEffect(() => {
    if (!hasEntered) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [hasEntered]);

  const handleEnter = useCallback(() => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setHasEntered(false);
    }, 450);
  }, []);

  return (
    <div className="relative min-h-screen bg-cream text-dark-text">
      {/* Subtle film grain texture across the experience */}
      <div className="grain-overlay" aria-hidden="true" />
      <FloatingBalloons position="fixed" perSide={3} className="z-[5]" />

      {/* Section 1: The Secret Entrance */}
      <AnimatePresence mode="wait">
        {!hasEntered && <Welcome key="welcome" onEnter={handleEnter} />}
      </AnimatePresence>

      {/* Main Birthday Storytelling Journey */}
      <Navbar visible={hasEntered} />

      <motion.main
        initial={false}
        animate={{
          opacity: hasEntered ? 1 : 0,
          scale: hasEntered ? 1 : 0.985,
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!hasEntered}
      >
        {/* Section 2: Birthday Hero */}
        <BirthdayHero />

        <SectionDivider className="py-2" />

        {/* Section 3: A Letter From My Heart */}
        <BirthdayLetter />

        <SectionDivider className="bg-cream py-2" />

        {/* Section 4: Our Little Memories */}
        <Memories />

        <SectionDivider className="bg-cream py-2" />

        {/* Section 5: Little Things I Love About You */}
        <Reasons />

        <SectionDivider className="bg-cream py-2" />

        {/* Section 6: Our Song */}
        <OurSong audio={audio} />

        <SectionDivider className="bg-cream py-2" />

        {/* Section 7: Make a Wish */}
        <BirthdayCake />

        <SectionDivider className="bg-cream py-2" />

        {/* Section 8: The Secret Message */}
        <SecretMessage />

        <SectionDivider className="bg-cream py-2" />

        {/* Section 9: Love Question */}
        <LoveQuestion />

        {/* Section 10: Final Moment */}
        <FinalMoment onReplay={handleReplay} />
      </motion.main>

      {/* Persistent floating mini music player */}
      <MusicPlayer audio={audio} visible={hasEntered} />
    </div>
  );
}
