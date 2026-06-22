'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const stages = [
  {
    name: 'Dormant',
    description: 'The blade sleeps in eternal darkness, its power sealed within the tempered steel, waiting for the touch of a destined wielder.',
    icon: '眠',
    color: '#333333',
  },
  {
    name: 'Summoned',
    description: 'A pulse of ancient magic stirs the blade. The dragon\'s blood within begins to warm as the katana responds to its master\'s call.',
    icon: '起',
    color: '#666666',
  },
  {
    name: 'Unsheathed',
    description: 'The blade emerges from its scabbard for the first time in centuries. Steel whispers of forgotten battles echo with each inch revealed.',
    icon: '刃',
    color: '#999999',
  },
  {
    name: 'Ignited',
    description: 'Fire runes blaze to life along the hamon. The blade becomes a column of living flame, wielded destruction incarnate.',
    icon: '炎',
    color: '#FF4500',
  },
  {
    name: 'Ascended',
    description: 'Ultimate power unlocked. The katana becomes one with its master, a perfect instrument of divine fury and unmatched precision.',
    icon: '神',
    color: '#FFA500',
  },
];

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const progressHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 lg:px-24 bg-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/4 w-[400px] h-[400px] -translate-x-1/2 bg-crimson/10 rounded-full blur-[200px]" />
        <div className="absolute left-1/2 bottom-1/4 w-[400px] h-[400px] -translate-x-1/2 bg-fiery-gold/5 rounded-full blur-[200px]" />
      </div>

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.span
          className="inline-block text-crimson font-display tracking-[0.5em] uppercase text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The Awakening Process
        </motion.span>
        <motion.h2
          className="font-display text-5xl md:text-7xl text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Power{' '}
          <span className="text-fire">Awakening</span>
        </motion.h2>
      </div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto relative">
        {/* Central pillar outline */}
        <div className="absolute left-1/2 -translate-x-1/2 top-20 bottom-20 w-[2px] bg-gradient-to-b from-white/10 via-crimson/30 to-fiery-gold/30 rounded-full" />

        {/* Animated progress line */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 top-20 w-[2px] origin-top"
          style={{
            height: progressHeight,
            background: 'linear-gradient(180deg, #B30000 0%, #FF4500 50%, #FFA500 100%)',
            filter: 'blur(1px)',
          }}
        />

        {/* Stages */}
        <div className="space-y-20">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.name}
              className={`grid grid-cols-1 lg:grid-cols-[1fr_80px_1fr] gap-8 ${
                index % 2 === 0 ? '' : 'lg:[&>*:first-child]:order-1 lg:[&>*:last-child]:order-3'
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              {/* Left/Right content */}
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left'} items-center text-center space-y-4`}>
                <div>
                  <span
                    className="inline-block font-display text-sm tracking-widest uppercase mb-2"
                    style={{ color: stage.color }}
                  >
                    Phase {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl text-white">
                    {stage.name}
                  </h3>
                  <p className="text-gray-400 mt-2 max-w-sm">
                    {stage.description}
                  </p>
                </div>
              </div>

              {/* Center icon */}
              <div className="flex items-center justify-center">
                <motion.div
                  className="relative w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: `radial-gradient(circle, ${stage.color}30, transparent 70%)`,
                  }}
                  whileInView={{ scale: [0.8, 1, 0.8] }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {/* Outer ring */}
                  <div
                    className="absolute inset-0 rounded-full border"
                    style={{ borderColor: stage.color }}
                  />

                  {/* Inner glow */}
                  <motion.div
                    className="absolute inset-2 rounded-full"
                    animate={{
                      boxShadow: `0 0 20px ${stage.color}40, inset 0 0 10px ${stage.color}20`,
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
                  />

                  {/* Rune character */}
                  <span
                    className="font-display text-2xl animate-pulse"
                    style={{
                      color: stage.color,
                      textShadow: `0 0 10px ${stage.color}80`,
                    }}
                  >
                    {stage.icon}
                  </span>
                </motion.div>
              </div>

              {/* Spacer for grid balance */}
              <div className="hidden lg:block" />
            </motion.div>
          ))}
        </div>

        {/* Final decorative element */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="inline-block p-8 rounded-full bg-gradient-to-t from-crimson/10 via-transparent to-transparent">
            <motion.div
              className="w-16 h-16 rounded-full bg-gradient-to-r from-crimson via-molten-orange to-fiery-gold flex items-center justify-center"
              animate={{
                boxShadow: [
                  '0 0 30px #FF4500, 0 0 60px #FF450050',
                  '0 0 50px #FFA500, 0 0 100px #FFA50050',
                  '0 0 30px #FF4500, 0 0 60px #FF450050',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-white text-3xl font-display">神</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
