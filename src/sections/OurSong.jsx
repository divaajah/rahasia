import React from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { EqualizerBars } from '../components/MusicPlayer';
import { formatTime } from '../hooks/useAudioPlayer';
import { birthdayData } from '../data/birthdayData';

export function OurSong({ audio }) {
  const { music } = birthdayData;
  const progress = audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0;

  return (
    <section
      id="song"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-[#F7E6EA]/60 to-cream px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-deep-rose-dark">
            <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
            Our Soundtrack
          </span>
          <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-dark-text sm:text-5xl">
            Our Song
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm font-light text-muted-text sm:text-base">
            Press play whenever you&rsquo;re ready—it keeps playing softly as you explore the rest of your surprise.
          </p>
        </motion.div>

        {/* Vinyl Keepsake Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="glass-rose relative mt-14 rounded-4xl p-6 shadow-soft-lg sm:p-10 md:p-12"
        >
          <div className="flex flex-col items-center gap-10 md:flex-row md:gap-12">
            {/* Album Cover + Peeking Spinning Vinyl Record */}
            <div className="relative flex w-56 shrink-0 items-center justify-center sm:w-64 md:mr-8">
              {/* Spinning Vinyl Disc */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  x: audio.isPlaying ? '34%' : '18%',
                }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 flex h-44 w-44 items-center justify-center rounded-full shadow-xl sm:h-52 sm:w-52"
                style={{
                  background:
                    'radial-gradient(circle at center, #3A2A30 0%, #3A2A30 30%, #573C46 31%, #2E2126 35%, #463239 48%, #2E2126 52%, #49353D 68%, #2E2126 72%, #3D2B32 100%)',
                }}
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#2E2126] bg-gradient-to-br from-blush-pink to-deep-rose ${
                    audio.isPlaying ? 'animate-spin-slow' : ''
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-full bg-cream" />
                </div>
              </motion.div>

              {/* Album Sleeve */}
              <div className="relative z-10 aspect-square w-48 overflow-hidden rounded-2xl border border-cream/80 bg-soft-pink shadow-soft-lg sm:w-56">
                <img
                  src={music.cover}
                  alt={`${music.title} album artwork`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-dark-text/15 via-transparent to-cream/20"
                />
              </div>
            </div>

            {/* Track Info & Controls */}
            <div className="flex w-full min-w-0 flex-1 flex-col text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-deep-rose-dark">
                  {audio.isPlaying ? 'Now Playing' : 'Ready to Play'}
                </span>
                <EqualizerBars isPlaying={audio.isPlaying} barCount={5} className="h-4" />
              </div>

              <h3 className="mt-3 font-serif text-3xl font-medium text-dark-text sm:text-4xl">
                {music.title}
              </h3>
              {music.artist && (
                <p className="mt-1 font-handwriting text-xl text-deep-rose sm:text-2xl">
                  {music.artist}
                </p>
              )}

              {music.note && (
                <p className="mt-4 whitespace-pre-line font-serif text-lg italic leading-relaxed text-muted-text sm:text-xl">
                  {music.note}
                </p>
              )}

              {/* Scrubbable Progress Bar */}
              <div className="mt-7">
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-x-0 h-1 overflow-hidden rounded-full bg-dusty-rose/25">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-dusty-rose to-deep-rose-dark transition-[width] duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={audio.duration || 100}
                    step={0.1}
                    value={audio.currentTime}
                    onChange={(e) => audio.seek(Number(e.target.value))}
                    aria-label="Seek audio position"
                    className="rose-slider rose-slider-transparent relative z-10 h-5 w-full"
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] tabular-nums text-muted-text">
                  <span>{formatTime(audio.currentTime)}</span>
                  <span>{formatTime(audio.duration)}</span>
                </div>
              </div>

              {/* Controls Row */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={audio.restart}
                    aria-label="Restart song"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-blush-pink/80 bg-cream text-muted-text transition-colors hover:bg-soft-pink hover:text-dark-text"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={audio.togglePlay}
                    aria-label={audio.isPlaying ? 'Pause song' : 'Play song'}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-deep-rose-dark text-cream shadow-soft-lg transition-all duration-300 hover:scale-105 hover:bg-dark-text active:scale-95"
                  >
                    {audio.isPlaying ? (
                      <Pause className="h-6 w-6 fill-cream" />
                    ) : (
                      <Play className="ml-0.5 h-6 w-6 fill-cream" />
                    )}
                  </button>
                </div>

                {/* Volume Control */}
                <div className="flex items-center gap-2.5 rounded-full border border-blush-pink/60 bg-cream/70 px-3.5 py-2">
                  <button
                    type="button"
                    onClick={audio.toggleMute}
                    aria-label={audio.isMuted ? 'Unmute volume' : 'Mute volume'}
                    className="text-muted-text transition-colors hover:text-dark-text"
                  >
                    {audio.isMuted || audio.volume === 0 ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={audio.isMuted ? 0 : audio.volume}
                    onChange={(e) => audio.setVolume(Number(e.target.value))}
                    aria-label="Volume level"
                    className="rose-slider h-4 w-20 sm:w-24"
                  />
                </div>
              </div>

              {audio.hasError && (
                <p className="mt-4 text-xs text-deep-rose-dark">
                  Could not play the audio file. Please verify your track path in{' '}
                  <code className="rounded bg-soft-pink px-1.5 py-0.5">src/data/birthdayData.js</code>.
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
