'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const legends = [
  {
    title: 'The Eternal Forge',
    subtitle: 'Birth of the Blade',
    text: 'In the deepest chambers of Mount Kurogane, where molten iron flows like blood through ancient veins, master smiths chanted forgotten words as they folded the steel ten thousand times.',
    icon: '火',
  },
  {
    title: 'The Dragon\'s Pact',
    subtitle: 'Soul Binding',
    text: 'When the blade was quenched in dragon fire, the ancient wyrm Kage-no-Orora bound its essence to the steel. Now the katana carries the heart of a creature older than time itself.',
    icon: '竜',
  },
  {
    title: 'The Awakening',
    subtitle: 'Power Unleashed',
    text: 'Only a wielder of pure spirit can draw the blade. Upon unsheathing, crimson runes ignite along the steel, and flames dance to the rhythm of the wielder\'s heartbeat.',
    icon: '覚',
  },
];

export default function LegendSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      id="legend"
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 lg:px-24 bg-black overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

        {/* Runic separator lines */}
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-t from-transparent via-fiery-gold/30 to-transparent"
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        />
      </div>

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.span
          className="inline-block text-fiery-gold font-display tracking-[0.5em] uppercase text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          The Origin
        </motion.span>
        <motion.h2
          className="font-display text-5xl md:text-7xl text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Legend of the{' '}
          <span className="text-fire">Blade</span>
        </motion.h2>
        <motion.p
          className="text-gray-400 text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Forged in darkness, awakened by fire, destined for legend
        </motion.p>
      </div>

      {/* Story cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {legends.map((legend, index) => (
          <motion.div
            key={legend.title}
            className="relative group"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
          >
            <div className="glass-card h-full p-8 rounded-lg relative overflow-hidden transition-all duration-500 group-hover:border-fiery-gold/20">
              {/* Fire reflection on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-molten-orange/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-t from-crimson/0 via-molten-orange/0 to-fiery-gold/0 group-hover:from-crimson/10 group-hover:via-molten-orange/5 group-hover:to-fiery-gold/0 blur-xl transition-all duration-500 rounded-lg" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  className="w-16 h-16 rounded-lg bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center mb-6 border border-gray-700/50 group-hover:border-fiery-gold/30 transition-colors duration-500"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-3xl text-fire animate-pulse">{legend.icon}</span>
                </motion.div>

                {/* Subtitle */}
                <span className="text-fiery-gold text-sm tracking-widest uppercase font-display">
                  {legend.subtitle}
                </span>

                {/* Title */}
                <h3 className="font-display text-2xl text-white mt-2 mb-4">
                  {legend.title}
                </h3>

                {/* Text */}
                <p className="text-gray-400 leading-relaxed">
                  {legend.text}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fiery-gold/30 to-transparent transform translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Runic decorations */}
      <div className="max-w-7xl mx-auto mt-20 flex justify-center items-center gap-8">
        {'━━━━━━━'.split('').map((_, i) => (
          <motion.span
            key={i}
            className="text-fiery-gold/30 text-sm animate-rune-flicker"
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            ◆
          </motion.span>
        ))}
      </div>
    </section>
  );
}
