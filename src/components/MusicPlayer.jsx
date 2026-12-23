import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { birthdayData } from '../data/birthdayData';
import { formatTime } from '../hooks/useAudioPlayer';

export function EqualizerBars({ isPlaying, barCount = 4, className = '' }) {
  const heights = [0.55, 1, 0.72, 0.9, 0.6];
  return (
    <div
      aria-hidden="true"
      className={`flex items-end gap-[3px] ${className}`}
    >
      {Array.from({ length: barCount }, (_, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-deep-rose"
          animate={
            isPlaying
              ? {
                  height: ['28%', `${Math.round(heights[i % heights.length] * 100)}%`, '38%', '85%', '28%'],
                }
              : { height: '24%' }
          }
          transition={
            isPlaying
              ? {
                  duration: 0.9 + (i % 3) * 0.22,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.1,
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

/**
 * Persistent compact floating music player pill so music stays accessible
 * and keeps playing smoothly while scrolling through every section.
 */
export function MusicPlayer({ audio, visible }) {
  if (!visible) return null;

  const progress = audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-4 right-4 z-30 max-w-[calc(100vw-2rem)] sm:bottom-6 sm:right-6"
      >
        <div className="glass-rose flex items-center gap-3 rounded-full p-2 pr-3.5 shadow-soft-lg">
          <button
            type="button"
            onClick={audio.togglePlay}
            aria-label={audio.isPlaying ? 'Pause our song' : 'Play our song'}
            className="group relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-blush-pink/70 bg-soft-pink shadow-sm transition-transform hover:scale-105 active:scale-95"
          >
            <img
              src={birthdayData.music.cover}
              alt=""
              className={`h-full w-full object-cover opacity-85 transition-transform duration-700 ${
                audio.isPlaying ? 'animate-spin-slow' : ''
              }`}
            />
            <span className="absolute inset-0 flex items-center justify-center bg-dark-text/30 text-cream transition-colors group-hover:bg-dark-text/40">
              {audio.isPlaying ? (
                <Pause className="h-4 w-4 fill-cream" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-cream" />
              )}
            </span>
          </button>

          <a
            href="#song"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#song')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex min-w-0 flex-col pr-1"
          >
            <div className="flex items-center gap-2">
              <span className="truncate text-xs font-medium text-dark-text sm:max-w-[130px]">
                {birthdayData.music.title}
              </span>
              <EqualizerBars isPlaying={audio.isPlaying} barCount={3} className="h-3 shrink-0" />
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-[3px] w-20 overflow-hidden rounded-full bg-dusty-rose/25 sm:w-24">
                <div
                  className="h-full rounded-full bg-deep-rose transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="hidden text-[10px] tabular-nums text-muted-text sm:inline">
                {audio.isPlaying ? formatTime(audio.currentTime) : <Music2 className="inline h-3 w-3" />}
              </span>
            </div>
          </a>

          <button
            type="button"
            onClick={audio.toggleMute}
            aria-label={audio.isMuted ? 'Unmute music' : 'Mute music'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-text transition-colors hover:bg-soft-pink hover:text-dark-text"
          >
            {audio.isMuted || audio.volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
