'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const craftsmanship = [
  {
    title: 'Tamahagane Steel',
    description: 'Sourced from traditional Tatara furnaces, the sand iron is melted at 1500°C, creating steel of unmatched purity and spiritual resonance.',
    stat: '1000°C',
    statLabel: 'Forge Temperature',
  },
  {
    title: 'Kitae Techniques',
    description: 'Using the Kobuse and Sanmai constructions, layers of soft and hard steel create a blade that is both flexible and devastatingly sharp.',
    stat: '10,000',
    statLabel: 'Folds Processed',
  },
  {
    title: 'Hamon Pattern',
    description: 'Through differential hardening with clay coating, the distinctive wavy pattern captures the dance of flames in steel itself.',
    stat: '60 HRC',
    statLabel: 'Blade Hardness',
  },
  {
    title: 'Spirit Binding',
    description: 'In the final quench, ancient runes are whispered, binding the blade\'s spirit to its destined wielder through an unbreakable covenant.',
    stat: 'Eternal',
    statLabel: 'Soul Bond',
  },
];

export default function ForgedSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      id="forge"
      ref={containerRef}
      className="relative py-32 bg-black overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient circles */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-molten-orange/5 blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[400px] bg-crimson/5 blur-[100px]" />

        {/* Animated lines */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fiery-gold/20 to-transparent"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.2 }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.span
            className="inline-block text-crimson font-display tracking-[0.5em] uppercase text-sm mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Master Craftsmanship
          </motion.span>
          <motion.h2
            className="font-display text-5xl md:text-7xl text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Forged in{' '}
            <span className="text-fire">Fire</span>
          </motion.h2>
        </div>

        {/* Craftsmanship items - alternating layout */}
        <div className="space-y-32">
          {craftsmanship.map((item, index) => (
            <motion.div
              key={item.title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
            >
              {/* Content side */}
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                {/* Stat display */}
                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl md:text-6xl text-fire">
                      {item.stat}
                    </span>
                  </div>
                  <span className="text-gray-500 text-sm tracking-wider uppercase">
                    {item.statLabel}
                  </span>
                </motion.div>

                {/* Title */}
                <h3 className="font-display text-3xl md:text-4xl text-white mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-lg leading-relaxed">
                  {item.description}
                </p>

                {/* Decorative line */}
                <motion.div
                  className={`mt-8 w-24 h-px bg-fire-gradient ${index % 2 === 1 ? 'ml-auto' : ''}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
              </div>

              {/* Visual side */}
              <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <motion.div
                  className="relative aspect-video rounded-lg overflow-hidden glass-card"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Dark placeholder with gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black">
                    {/* Glowing center */}
                    <div
                      className="absolute inset-0 opacity-60"
                      style={{
                        background: `radial-gradient(circle at ${index % 2 === 0 ? '30%' : '70%'} center, rgba(255, 69, 0, 0.3), transparent 60%)`,
                      }}
                    />
                  </div>

                  {/* Animated glow effect */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-molten-orange/10 to-transparent"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-fiery-gold/30" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-fiery-gold/30" />

                  {/* Process number */}
                  <div className="absolute top-4 right-4 text-6xl font-display text-white/5">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom decorative separator */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-crimson/30 to-transparent"
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </section>
  );
}
