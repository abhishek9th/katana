'use client';

import { motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { EZGIF_FRAME_COUNT, getEzgifFramePath } from '@/lib/ezgif-frames';
import { primeThemeMusic, startThemeMusic } from '@/lib/theme-music-player';

const SCROLL_DISTANCE = 4500;

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number
) {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;

  let drawWidth: number;
  let drawHeight: number;
  let offsetX: number;
  let offsetY: number;

  if (imageRatio > canvasRatio) {
    drawHeight = height;
    drawWidth = image.naturalWidth * (height / image.naturalHeight);
    offsetX = (width - drawWidth) / 2;
    offsetY = 0;
  } else {
    drawWidth = width;
    drawHeight = image.naturalHeight * (width / image.naturalWidth);
    offsetX = 0;
    offsetY = (height - drawHeight) / 2;
  }

  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

export default function HeroSection({ isActive = true }: { isActive?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const progressRef = useRef(0);
  const unlockedRef = useRef(false);
  const touchStartYRef = useRef(0);

  const [framesReady, setFramesReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [progress, setProgress] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [needsAudioUnlock, setNeedsAudioUnlock] = useState(false);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    if (width === 0 || height === 0) return;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  const drawFrame = useCallback((value: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const images = imagesRef.current;

    if (!canvas || !ctx || images.length === 0) return;

    const { width, height } = canvas.getBoundingClientRect();
    if (width === 0 || height === 0) return;

    const clamped = Math.min(Math.max(value, 0), 1);
    const exactIndex = clamped * (EZGIF_FRAME_COUNT - 1);
    const currentIndex = Math.floor(exactIndex);
    const nextIndex = Math.min(currentIndex + 1, EZGIF_FRAME_COUNT - 1);
    const blend = exactIndex - currentIndex;

    const currentImage = images[currentIndex];
    const nextImage = images[nextIndex];

    if (!currentImage?.complete || currentImage.naturalWidth === 0) return;

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);
    drawImageCover(ctx, currentImage, width, height);

    if (blend > 0.001 && nextImage?.complete && nextImage.naturalWidth > 0) {
      ctx.globalAlpha = blend;
      drawImageCover(ctx, nextImage, width, height);
      ctx.globalAlpha = 1;
    }
  }, []);

  const advanceProgress = useCallback(
    (delta: number) => {
      if (unlockedRef.current || !framesReady) return;

      const next = Math.min(
        Math.max(progressRef.current + delta / SCROLL_DISTANCE, 0),
        1
      );

      progressRef.current = next;
      setProgress(next);
      drawFrame(next);

      const exactIndex = next * (EZGIF_FRAME_COUNT - 1);
      if (exactIndex > 0) {
        void startThemeMusic().then((played) => {
          if (!played) {
            setNeedsAudioUnlock(true);
          }
        });
      }

      if (next >= 1) {
        unlockedRef.current = true;
        setUnlocked(true);
      }
    },
    [framesReady, drawFrame]
  );

  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(EZGIF_FRAME_COUNT);

    const markLoaded = () => {
      loadedCount += 1;
      setLoadProgress(Math.round((loadedCount / EZGIF_FRAME_COUNT) * 100));

      if (loadedCount === 1) {
        setFramesReady(true);
      }
    };

    for (let i = 1; i <= EZGIF_FRAME_COUNT; i++) {
      const image = new Image();
      const frameIndex = i - 1;
      let notified = false;

      const notify = () => {
        if (notified) return;
        notified = true;
        markLoaded();
      };

      images[frameIndex] = image;
      image.onload = notify;
      image.onerror = notify;
      image.src = getEzgifFramePath(i);

      if (image.complete) {
        notify();
      }
    }

    imagesRef.current = images;
  }, []);

  useEffect(() => {
    resizeCanvas();
    drawFrame(0);

    const onResize = () => {
      resizeCanvas();
      drawFrame(progressRef.current);
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [resizeCanvas, drawFrame]);

  useEffect(() => {
    if (!isActive || !framesReady) return;
    resizeCanvas();
    drawFrame(progressRef.current);
  }, [isActive, framesReady, resizeCanvas, drawFrame]);

  // Lock scroll while hero plays — only when intro is finished
  useEffect(() => {
    if (!isActive || unlocked) return;

    const html = document.documentElement;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [isActive, unlocked]);

  useEffect(() => {
    if (!isActive || !framesReady || unlocked) return;

    const onPointerDown = () => {
      primeThemeMusic();
    };

    const onWheel = (event: WheelEvent) => {
      if (unlockedRef.current) return;
      event.preventDefault();
      advanceProgress(event.deltaY);
    };

    const onTouchStart = (event: TouchEvent) => {
      primeThemeMusic();
      touchStartYRef.current = event.touches[0].clientY;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (unlockedRef.current) return;
      event.preventDefault();

      const currentY = event.touches[0].clientY;
      const delta = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;

      advanceProgress(delta);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (unlockedRef.current) return;

      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        primeThemeMusic();
        advanceProgress(120);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        advanceProgress(-120);
      }
    };

    window.addEventListener('pointerdown', onPointerDown, { capture: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('pointerdown', onPointerDown, { capture: true });
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isActive, framesReady, unlocked, advanceProgress]);

  const titleOpacity = progress < 0.2 ? 1 : Math.max(1 - (progress - 0.2) / 0.25, 0);
  const hintOpacity = progress < 0.12 ? 1 : Math.max(1 - (progress - 0.12) / 0.18, 0);
  const currentFrame = Math.min(
    Math.floor(progress * (EZGIF_FRAME_COUNT - 1)) + 1,
    EZGIF_FRAME_COUNT
  );

  return (
    <section
      className={`relative h-screen w-full shrink-0 bg-black ${
        isActive ? '' : 'invisible'
      }`}
    >
      <div
        className={
          unlocked
            ? 'relative h-full w-full overflow-hidden bg-black'
            : 'fixed inset-0 z-30 h-screen w-full overflow-hidden bg-black'
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getEzgifFramePath(1)}
          alt="Inferno Blade"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          draggable={false}
        />

        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-[1] h-full w-full"
          aria-label="Inferno Blade scroll animation"
        />

        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        {loadProgress < 100 && (
          <div className="absolute bottom-24 left-1/2 z-20 -translate-x-1/2 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
              Loading frames {loadProgress}%
            </p>
          </div>
        )}

        {needsAudioUnlock && framesReady && (
          <button
            type="button"
            className="absolute right-6 top-28 z-30 rounded border border-orange-500/50 bg-black/70 px-4 py-2 text-xs uppercase tracking-widest text-orange-400 backdrop-blur-sm transition-colors hover:bg-black/90 md:top-32"
            onPointerDown={(event) => {
              event.stopPropagation();
              primeThemeMusic();
              void startThemeMusic().then((played) => {
                if (played) {
                  setNeedsAudioUnlock(false);
                }
              });
            }}
          >
            Enable sound
          </button>
        )}

        {framesReady && !unlocked && (
          <div className="absolute bottom-20 left-1/2 z-20 w-56 -translate-x-1/2">
            <div className="mb-2 flex justify-between text-[10px] uppercase tracking-widest text-gray-500">
              <span>Frame {currentFrame}</span>
              <span>{EZGIF_FRAME_COUNT}</span>
            </div>
            <div className="h-0.5 overflow-hidden rounded-full bg-gray-800">
              <div
                className="h-full bg-gradient-to-r from-red-700 via-orange-500 to-yellow-500 transition-[width] duration-75"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        )}

        <div
          className="pointer-events-none absolute inset-x-0 top-28 z-10 px-6 text-center transition-opacity duration-300 md:top-32"
          style={{ opacity: titleOpacity }}
        >
          <h1 className="font-display text-5xl tracking-wider text-white md:text-7xl lg:text-8xl">
            Awaken the{' '}
            <span className="text-fire">Inferno</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-display text-lg tracking-widest text-gray-300 md:text-xl">
            Scroll to forge the blade — frame by frame, fire by fire.
          </p>
        </div>

        <div
          className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center transition-opacity duration-300"
          style={{ opacity: hintOpacity }}
        >
          <p className="mb-2 text-sm uppercase tracking-widest text-gray-400">
            {unlocked ? 'Continue scrolling' : 'Scroll to Awaken'}
          </p>
          {!unlocked && (
            <motion.div
              className="flex h-10 w-6 justify-center rounded-full border border-gray-500/80 pt-2"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.div
                className="h-2 w-1 rounded-full bg-orange-500"
                animate={{ y: [0, 10, 0], opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
