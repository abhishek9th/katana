'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={containerRef}
      className="relative py-40 px-6 md:px-12 lg:px-24 bg-black overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-crimson/10 via-transparent to-transparent" />

        {/* Radial glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 69, 0, 0.15) 0%, rgba(179, 0, 0, 0.1) 30%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Large katana silhouette in background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <motion.div
          className="relative w-[1000px] h-32"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          {/* Blade silhouette */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent" />
            {/* Handle */}
            <div className="absolute left-0 w-12 h-2 bg-gradient-to-r from-white/50 to-white/20 -translate-x-full" />
            {/* Tip */}
            <div className="absolute right-0 w-8 h-1 bg-gradient-to-l from-white to-white/30 translate-x-full translate-y-[2px]" style={{ transform: 'translateX(100%) rotate(-30deg)' }} />
          </div>

          {/* Flame effects along blade */}
          <motion.div
            className="absolute inset-0 bg-fire-gradient blur-3xl opacity-50"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Pre-title */}
          <motion.span
            className="inline-block text-crimson font-display tracking-[0.5em] uppercase text-sm mb-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            The Covenant Awaits
          </motion.span>

          {/* Main headline */}
          <motion.h2
            className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Only the Worthy
            <br />
            <span className="text-fire">May Wield It</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            The blade chooses its master. If you feel the pull of destiny, step forward and claim your power.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Primary CTA */}
            <motion.button
              className="group relative px-8 py-4 bg-fire-gradient text-white font-display tracking-wider uppercase rounded-sm overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Animated glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-crimson via-molten-orange to-fiery-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ filter: 'blur(20px)' }}
              />

              {/* Button background */}
              <div className="absolute inset-0 bg-gradient-to-r from-crimson via-molten-orange to-fiery-gold" />
              <div className="absolute inset-px bg-gradient-to-r from-crimson via-molten-orange to-fiery-gold group-hover:opacity-90 transition-opacity" />

              {/* Button text */}
              <span className="relative z-10 flex items-center gap-2">
                Enter the Forge
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>

              {/* Hover border effect */}
              <motion.div
                className="absolute inset-0 border border-fiery-gold/30 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.button>

            {/* Secondary CTA */}
            <motion.button
              className="group relative px-8 py-4 bg-transparent text-white font-display tracking-wider uppercase rounded-sm border border-white/20 hover:border-fiery-gold/30 transition-colors duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Explore the Blade
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          className="flex justify-center items-center gap-4 mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {['◆', '◆', '◆'].map((char, i) => (
            <motion.span
              key={i}
              className="text-fiery-gold/40"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
