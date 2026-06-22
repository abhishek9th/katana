'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { INTRO_VIDEO_SRC } from '@/lib/intro-video';
import { preloadSiteAssets } from '@/lib/preload-assets';
import { primeThemeMusic } from '@/lib/theme-music-player';

type IntroPageProps = {
  onComplete: () => void;
};

export default function IntroPage({ onComplete }: IntroPageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);
  const [visible, setVisible] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setVisible(false);
    window.setTimeout(onComplete, 700);
  }, [onComplete]);

  const playVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return false;

    try {
      video.muted = true;
      video.playsInline = true;
      await video.play();
      setNeedsTap(false);
      return true;
    } catch {
      setNeedsTap(true);
      return false;
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, []);

  // Defer heavy frame preload so the intro video loads first
  useEffect(() => {
    const timer = window.setTimeout(() => {
      preloadSiteAssets(setLoadProgress).catch(() => undefined);
    }, 800);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoadedData = () => {
      setVideoReady(true);
      playVideo();
    };

    const onEnded = () => {
      finishIntro();
    };

    const onError = () => {
      setVideoError(true);
      setVideoReady(true);
    };

    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('ended', onEnded);
    video.addEventListener('error', onError);

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      onLoadedData();
    }

    return () => {
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('error', onError);
    };
  }, [finishIntro, playVideo]);

  const handleTapToPlay = async () => {
    primeThemeMusic();
    const played = await playVideo();
    if (!played && videoError) {
      finishIntro();
    }
  };

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          onClick={
            needsTap
              ? () => {
                  primeThemeMusic();
                  handleTapToPlay();
                }
              : undefined
          }
          role={needsTap ? 'button' : undefined}
          tabIndex={needsTap ? 0 : undefined}
          onKeyDown={
            needsTap
              ? (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleTapToPlay();
                  }
                }
              : undefined
          }
        >
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={INTRO_VIDEO_SRC}
            muted
            autoPlay
            playsInline
            preload="auto"
            aria-label="Inferno Blade intro"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />

          <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-center">
            <p className="font-display text-sm uppercase tracking-[0.4em] text-white/80">
              Inferno Blade
            </p>

            {!videoReady && (
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-500">
                Preparing experience...
              </p>
            )}

            {videoReady && needsTap && !videoError && (
              <p className="mt-3 cursor-pointer text-xs uppercase tracking-widest text-orange-400">
                Tap to play intro
              </p>
            )}

            {videoError && (
              <button
                type="button"
                onPointerDown={() => primeThemeMusic()}
                onClick={finishIntro}
                className="mt-3 text-xs uppercase tracking-widest text-orange-400 underline"
              >
                Enter site
              </button>
            )}

            {videoReady && !needsTap && loadProgress < 100 && (
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-500">
                Loading assets {loadProgress}%
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
