'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';

type ToneOptions = {
  frequency: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
  delay?: number;
};

type SpeakOptions = {
  rate?: number;
  pitch?: number;
  volume?: number;
  useAlternateVoice?: boolean;
  cancelCurrent?: boolean;
};

function clampVoiceText(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

export function useGameAudio() {
  const contextRef = useRef<AudioContext | null>(null);
  const introLoopTimerRef = useRef<number | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const speechTimerRef = useRef<number | null>(null);

  const getSpeechSynthesis = useCallback(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    return window.speechSynthesis ?? null;
  }, []);

  const ensureContext = useCallback(async () => {
    if (typeof window === 'undefined') {
      return null;
    }

    if (!contextRef.current) {
      const AudioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioContextCtor) {
        return null;
      }

      contextRef.current = new AudioContextCtor();
    }

    if (contextRef.current.state === 'suspended') {
      await contextRef.current.resume();
    }

    return contextRef.current;
  }, []);

  const tone = useCallback(async ({ frequency, duration, type = 'sine', gain = 0.035, delay = 0 }: ToneOptions) => {
    const context = await ensureContext();

    if (!context) {
      return;
    }

    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    const startAt = context.currentTime + delay;
    const endAt = startAt + duration;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    gainNode.gain.setValueAtTime(0.0001, startAt);
    gainNode.gain.exponentialRampToValueAtTime(gain, startAt + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, endAt);

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(endAt + 0.02);
  }, [ensureContext]);

  const playSiren = useCallback(async () => {
    for (let index = 0; index < 6; index += 1) {
      await tone({ frequency: index % 2 === 0 ? 760 : 520, duration: 0.16, type: 'sawtooth', gain: 0.05, delay: index * 0.18 });
    }
  }, [tone]);

  const playTyping = useCallback(async () => {
    await tone({ frequency: 960 + Math.random() * 220, duration: 0.04, type: 'square', gain: 0.022 });
  }, [tone]);

  const playTypingBurst = useCallback(async () => {
    await tone({ frequency: 1040, duration: 0.03, type: 'square', gain: 0.02, delay: 0 });
    await tone({ frequency: 1160, duration: 0.03, type: 'square', gain: 0.018, delay: 0.04 });
    await tone({ frequency: 980, duration: 0.03, type: 'square', gain: 0.017, delay: 0.08 });
  }, [tone]);

  const playCorrect = useCallback(async () => {
    await tone({ frequency: 660, duration: 0.08, type: 'triangle', gain: 0.03, delay: 0 });
    await tone({ frequency: 880, duration: 0.1, type: 'triangle', gain: 0.03, delay: 0.08 });
    await tone({ frequency: 1100, duration: 0.14, type: 'triangle', gain: 0.032, delay: 0.18 });
  }, [tone]);

  const playWrong = useCallback(async () => {
    await tone({ frequency: 200, duration: 0.12, type: 'sawtooth', gain: 0.028, delay: 0 });
    await tone({ frequency: 150, duration: 0.16, type: 'sawtooth', gain: 0.026, delay: 0.12 });
  }, [tone]);

  const playPipelineReady = useCallback(async () => {
    await tone({ frequency: 523, duration: 0.12, type: 'triangle', gain: 0.028, delay: 0 });
    await tone({ frequency: 659, duration: 0.12, type: 'triangle', gain: 0.028, delay: 0.12 });
    await tone({ frequency: 783, duration: 0.12, type: 'triangle', gain: 0.028, delay: 0.24 });
    await tone({ frequency: 1046, duration: 0.22, type: 'triangle', gain: 0.03, delay: 0.36 });
  }, [tone]);

  const stopIntroLoop = useCallback(() => {
    if (introLoopTimerRef.current) {
      window.clearInterval(introLoopTimerRef.current);
      introLoopTimerRef.current = null;
    }
  }, []);

  const playIntroLoop = useCallback(() => {
    const scheduleBar = () => {
      const leadPattern = [
        { frequency: 659, delay: 0.0 },
        { frequency: 784, delay: 0.16 },
        { frequency: 880, delay: 0.32 },
        { frequency: 784, delay: 0.48 },
        { frequency: 659, delay: 0.64 },
        { frequency: 523, delay: 0.8 },
        { frequency: 587, delay: 0.96 },
        { frequency: 659, delay: 1.12 }
      ];

      leadPattern.forEach(({ frequency, delay }) => {
        void tone({ frequency, delay, duration: 0.14, type: 'square', gain: 0.018 });
      });

      void tone({ frequency: 165, delay: 0, duration: 0.34, type: 'triangle', gain: 0.015 });
      void tone({ frequency: 196, delay: 0.4, duration: 0.34, type: 'triangle', gain: 0.015 });
      void tone({ frequency: 220, delay: 0.8, duration: 0.34, type: 'triangle', gain: 0.015 });
      void tone({ frequency: 165, delay: 1.2, duration: 0.34, type: 'triangle', gain: 0.015 });
    };

    stopIntroLoop();
    scheduleBar();
    introLoopTimerRef.current = window.setInterval(scheduleBar, 1600);
  }, [stopIntroLoop, tone]);

  const getVoices = useCallback(() => {
    const speech = getSpeechSynthesis();

    if (!speech) {
      return [];
    }

    const voices = speech.getVoices();

    if (voices.length > 0) {
      voicesRef.current = voices;
    }

    return voicesRef.current;
  }, [getSpeechSynthesis]);

  const speak = useCallback((text: string, options?: SpeakOptions) => {
    if (typeof window === 'undefined' || typeof window.SpeechSynthesisUtterance === 'undefined') {
      return;
    }

    const speech = getSpeechSynthesis();

    if (!speech) {
      return;
    }

    const {
      rate = 0.94,
      pitch = 0.86,
      volume = 0.9,
      useAlternateVoice = false,
      cancelCurrent = true
    } = options ?? {};

    const utterance = new window.SpeechSynthesisUtterance(clampVoiceText(text));
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;
    utterance.lang = 'en-US';

    if (useAlternateVoice) {
      const voices = getVoices();
      const alternateVoice = voices.find((voice) => voice.lang.startsWith('en') && /female|zira|samantha|victoria|ava|allison|susan|karen/i.test(`${voice.name} ${voice.voiceURI}`))
        ?? voices.find((voice) => voice.lang.startsWith('en'))
        ?? voices[0];

      if (alternateVoice) {
        utterance.voice = alternateVoice;
      }
    }

    if (speechTimerRef.current) {
      window.clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }

    if (cancelCurrent) {
      speech.cancel();
    }

    if (speech.paused) {
      speech.resume();
    }

    speechTimerRef.current = window.setTimeout(() => {
      speech.speak(utterance);
    }, cancelCurrent ? 40 : 0);
  }, [getSpeechSynthesis, getVoices]);

  useEffect(() => {
    const speech = getSpeechSynthesis();

    if (!speech) {
      return;
    }

    const primeVoices = () => {
      const voices = speech.getVoices();

      if (voices.length > 0) {
        voicesRef.current = voices;
      }
    };

    primeVoices();

    if (typeof speech.addEventListener === 'function') {
      speech.addEventListener('voiceschanged', primeVoices);
    }

    return () => {
      const currentSpeech = getSpeechSynthesis();

      if (currentSpeech) {
        currentSpeech.cancel();
      }

      if (speechTimerRef.current) {
        window.clearTimeout(speechTimerRef.current);
      }

      if (typeof speech.removeEventListener === 'function') {
        speech.removeEventListener('voiceschanged', primeVoices);
      }

      stopIntroLoop();

      if (contextRef.current && contextRef.current.state !== 'closed') {
        void contextRef.current.close();
      }
    };
  }, [getSpeechSynthesis, stopIntroLoop]);

  return useMemo(() => ({
    unlock: ensureContext,
    playSiren,
    playTyping,
    playTypingBurst,
    playCorrect,
    playWrong,
    playPipelineReady,
    playIntroLoop,
    stopIntroLoop,
    speak
  }), [ensureContext, playSiren, playTyping, playTypingBurst, playCorrect, playWrong, playPipelineReady, playIntroLoop, stopIntroLoop, speak]);
}
