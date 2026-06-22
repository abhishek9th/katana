'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function WeaponShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 lg:px-24 bg-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/10 rounded-full blur-[150px]" />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center">
        <motion.span
          className="inline-block text-red-700 font-serif tracking-[0.5em] uppercase text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          Interactive Experience
        </motion.span>
        <motion.h2
          className="font-serif text-5xl md:text-7xl text-white mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          Weapon{' '}
          <span className="bg-gradient-to-b from-yellow-500 via-orange-500 to-red-700 bg-clip-text text-transparent">
            Showcase
          </span>
        </motion.h2>

        {/* Simple visual placeholder */}
        <motion.div
            className="relative aspect-video w-full max-w-3xl mx-auto rounded-lg border border-white/10 overflow-hidden bg-gradient-to-br from-gray-900 to-black"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Centered katana illustration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Blade */}
                <motion.div
                  className="w-80 h-1 bg-gradient-to-r from-gray-300 via-gray-100 to-gray-300 rounded-full"
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(255,165,0,0.5)',
                      '0 0 40px rgba(255,69,0,0.7)',
                      '0 0 20px rgba(255,165,0,0.5)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                {/* Handle */}
                <div className="absolute left-full -translate-y-px w-20 h-2 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700" />
                {/* Guard */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-red-900" />
              </div>
            </div>

            {/* Fire glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-orange-900/20 via-transparent to-transparent"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
          {[
            { label: 'Blade Length', value: '105cm' },
            { label: 'Weight', value: '1.2kg' },
            { label: 'Balance Point', value: 'Tsuba' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 rounded-lg border border-white/10 bg-white/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="text-orange-500 font-serif text-3xl mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm tracking-wider uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
