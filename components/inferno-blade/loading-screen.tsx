'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function createParticleValues(seed: number) {
  const rand = (offset: number) => {
    const value = Math.sin(seed * 127.1 + offset * 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  return {
    width: rand(1) * 400 + 200,
    left: rand(2) * 100,
    duration: rand(3) * 3 + 4,
    delay: rand(4) * 2,
    emberSize: rand(5) * 4 + 2,
    emberLeft: rand(6) * 100,
    emberWarm: rand(7) > 0.5,
    emberDuration: rand(8) * 4 + 3,
    emberDelay: rand(9) * 2,
    emberDrift: (rand(10) - 0.5) * 100,
  };
}

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(800);

  const smokeParticles = useMemo(() => Array.from({ length: 20 }, (_, i) => createParticleValues(i)), []);
  const emberParticles = useMemo(() => Array.from({ length: 30 }, (_, i) => createParticleValues(i + 100)), []);

  useEffect(() => {
    setViewportHeight(window.innerHeight);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black"
        >
          <div className="absolute inset-0 overflow-hidden">
            {smokeParticles.map((particle, i) => (
              <motion.div
                key={`smoke-${i}`}
                className="absolute bg-gradient-to-t from-transparent via-gray-900/20 to-transparent"
                style={{
                  width: `${particle.width}px`,
                  height: '100%',
                  left: `${particle.left}%`,
                  top: '100%',
                }}
                animate={{
                  y: [0, -viewportHeight * 1.5],
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  delay: particle.delay,
                  ease: 'linear',
                }}
              />
            ))}
          </div>

          <div className="absolute inset-0 overflow-hidden">
            {emberParticles.map((particle, i) => (
              <motion.div
                key={`ember-${i}`}
                className="absolute rounded-full"
                style={{
                  width: `${particle.emberSize}px`,
                  height: `${particle.emberSize}px`,
                  left: `${particle.emberLeft}%`,
                  bottom: '-10px',
                  background: `radial-gradient(circle, ${
                    particle.emberWarm ? '#FF4500' : '#FFA500'
                  } 0%, transparent 70%)`,
                }}
                animate={{
                  y: [0, -viewportHeight],
                  x: [0, particle.emberDrift],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.3],
                }}
                transition={{
                  duration: particle.emberDuration,
                  repeat: Infinity,
                  delay: particle.emberDelay,
                  ease: 'linear',
                }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h1 className="font-display text-5xl tracking-widest text-white md:text-7xl">
                INFERNO
                <span className="text-fire"> BLADE</span>
              </h1>
            </motion.div>

            <motion.div
              className="relative mb-12 h-2 w-48"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-500 to-transparent" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-fiery-gold to-transparent"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
              <motion.div
                className="absolute inset-0 bg-fire-gradient blur-lg"
                style={{ width: `${Math.min(progress, 100)}%`, opacity: 0.5 }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <p className="font-display text-lg uppercase tracking-[0.3em] text-gray-400">
                Awakening the Blade
              </p>
              <motion.p
                className="mt-2 font-mono text-xl text-fiery-gold"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {Math.min(Math.round(progress), 100)}%
              </motion.p>
            </motion.div>
          </div>

          <motion.div
            className="absolute bottom-0 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-fire-gradient opacity-20 blur-3xl"
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
