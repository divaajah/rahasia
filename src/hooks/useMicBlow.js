import { useCallback, useEffect, useRef, useState } from 'react';

export function useMicBlow({ onBlowDetected, enabled = false }) {
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState(null);
  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
  const lastBlowRef = useRef(0);

  const stopListening = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(async () => {
    setMicError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Microphone is not supported on this browser. Tap the candles instead!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.6;
      source.connect(analyser);

      streamRef.current = stream;
      audioCtxRef.current = audioCtx;
      setIsListening(true);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const detect = () => {
        if (!streamRef.current) return;
        analyser.getByteFrequencyData(dataArray);
        // Focus on lower/mid breath frequencies
        let sum = 0;
        const bins = Math.min(36, dataArray.length);
        for (let i = 0; i < bins; i++) {
          sum += dataArray[i];
        }
        const avg = sum / bins;
        const now = Date.now();

        if (avg > 62 && now - lastBlowRef.current > 650) {
          lastBlowRef.current = now;
          onBlowDetected?.();
        }
        rafRef.current = requestAnimationFrame(detect);
      };

      detect();
    } catch {
      setMicError('Microphone access was declined. You can tap the candles to blow them out!');
      setIsListening(false);
    }
  }, [onBlowDetected]);

  useEffect(() => {
    if (!enabled && isListening) {
      stopListening();
    }
  }, [enabled, isListening, stopListening]);

  useEffect(() => stopListening, [stopListening]);

  return { isListening, micError, startListening, stopListening };
}
