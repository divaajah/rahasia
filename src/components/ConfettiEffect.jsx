import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const ROMANTIC_COLORS = ['#E9BFCB', '#D99AAE', '#F8E7EA', '#FFF8F2', '#E6CFA8', '#A76C7B'];

export function fireRomanticConfetti({ originY = 0.58, intensity = 'normal' } = {}) {
  if (typeof window === 'undefined') return;
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const baseCount = intensity === 'grand' ? 85 : 55;

  // Center soft burst
  confetti({
    particleCount: baseCount,
    spread: 78,
    startVelocity: 36,
    origin: { x: 0.5, y: originY },
    colors: ROMANTIC_COLORS,
    ticks: 240,
    gravity: 0.85,
    scalar: 0.95,
    disableForReducedMotion: true,
  });

  // Gentle side ribbons
  setTimeout(() => {
    confetti({
      particleCount: Math.round(baseCount * 0.55),
      angle: 60,
      spread: 58,
      origin: { x: 0.12, y: originY + 0.08 },
      colors: ROMANTIC_COLORS,
      ticks: 220,
      gravity: 0.9,
      scalar: 0.9,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: Math.round(baseCount * 0.55),
      angle: 120,
      spread: 58,
      origin: { x: 0.88, y: originY + 0.08 },
      colors: ROMANTIC_COLORS,
      ticks: 220,
      gravity: 0.9,
      scalar: 0.9,
      disableForReducedMotion: true,
    });
  }, 200);
}

export function ConfettiEffect({ trigger, originY = 0.58, intensity = 'normal' }) {
  const prevTrigger = useRef(trigger);

  useEffect(() => {
    if (trigger && trigger !== prevTrigger.current) {
      fireRomanticConfetti({ originY, intensity });
    }
    prevTrigger.current = trigger;
  }, [trigger, originY, intensity]);

  return null;
}
