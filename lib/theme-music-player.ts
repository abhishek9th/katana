import { THEME_MUSIC_SRC } from '@/lib/theme-music';

const TARGET_VOLUME = 0.6;
const FADE_MS = 2000;

let audio: HTMLAudioElement | null = null;
let started = false;
let primed = false;
let fadeRaf: number | null = null;

function getAudio() {
  if (!audio) {
    audio = new Audio(THEME_MUSIC_SRC);
    audio.preload = 'auto';
    audio.loop = false;
    audio.volume = 0;
  }
  return audio;
}

function fadeIn(target: HTMLAudioElement) {
  const start = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - start) / FADE_MS, 1);
    target.volume = progress * TARGET_VOLUME;

    if (progress < 1) {
      fadeRaf = requestAnimationFrame(step);
    }
  };

  if (fadeRaf !== null) {
    cancelAnimationFrame(fadeRaf);
  }

  fadeRaf = requestAnimationFrame(step);
}

export function preloadThemeMusic(): Promise<void> {
  return new Promise((resolve) => {
    const target = getAudio();
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    target.addEventListener('canplaythrough', finish, { once: true });
    target.addEventListener('error', finish, { once: true });
    target.load();

    if (target.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
      finish();
    }
  });
}

/**
 * Unlocks browser audio during a user gesture (click / tap / key).
 * Wheel events alone do not count — call this from pointer or key handlers.
 */
export function primeThemeMusic() {
  if (primed || started) return;

  const target = getAudio();
  const playPromise = target.play();

  if (!playPromise) return;

  playPromise
    .then(() => {
      target.pause();
      target.currentTime = 0;
      target.volume = 0;
      primed = true;
    })
    .catch(() => undefined);
}

/** play() must be invoked synchronously inside the same user-gesture handler. */
export function startThemeMusic(): Promise<boolean> {
  if (started) return Promise.resolve(true);

  const target = getAudio();
  target.currentTime = 0;
  target.volume = 0;

  const playPromise = target.play();
  if (!playPromise) return Promise.resolve(false);

  return playPromise
    .then(() => {
      started = true;
      primed = true;
      fadeIn(target);
      return true;
    })
    .catch(() => false);
}

export function stopThemeMusic() {
  if (fadeRaf !== null) {
    cancelAnimationFrame(fadeRaf);
    fadeRaf = null;
  }

  if (audio) {
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0;
  }

  started = false;
  primed = false;
}
