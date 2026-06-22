'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const features = [
  {
    title: 'Infernal Runes',
    description: 'Ancient symbols etched in dragon blood, the runes ignite with crimson fire when wielded by a chosen soul, granting the blade devastating elemental power.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor">
        <path d="M12 2L2 7l10 5 10-5-10-5z" strokeWidth="1.5" />
        <path d="M2 17l10 5 10-5" strokeWidth="1.5" />
        <path d="M2 12l10 5 10-5" strokeWidth="1.5" />
      </svg>
    ),
    accent: '#B30000',
    rune: '炎',
  },
  {
    title: 'Dragon Steel Core',
    description: 'Folded in thousand-degree dragon fire, the tamahagane core holds the memory of the wyrm Kage-no-Orora, making the blade unbreakable and eternally sharp.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" strokeWidth="1.5" />
        <path d="M12 2v20M2 12h20" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
      </svg>
    ),
    accent: '#FF4500',
    rune: '竜',
  },
  {
    title: 'Eternal Flame Edge',
    description: 'The blade\'s edge burns with captured hellfire, able to cut through any defense and leaving wounds that never heal. Fire flows along the hamon like living blood.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor">
        <path d="M12 22c-4.97 0-9-4.03-9-9 0-3.53 2.04-6.58 5-8" strokeWidth="1.5" />
        <path d="M12 22c4.97 0 9-4.03 9-9 0-3.53-2.04-6.58-5-8" strokeWidth="1.5" />
        <path d="M12 10V2M9 5l3-3 3 3" strokeWidth="1.5" />
      </svg>
    ),
    accent: '#FFA500',
    rune: '炎',
  },
  {
    title: 'Shadow Forged Guard',
    description: 'The tsuba was forged in the void between worlds, protecting the wielder with an impenetrable barrier of shadow magic drawn from the realm of eternal darkness.',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor">
        <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
        <path d="M12 8v8M8 12h8" strokeWidth="1.5" />
      </svg>
    ),
    accent: '#6B0000',
    rune: '影',
  },
];

type Feature = (typeof features)[number];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative h-full p-8 rounded-lg overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)`,
        }}
      >
        <div className="absolute inset-0 rounded-lg border border-white/5 group-hover:border-white/10 transition-colors duration-500" />

        <motion.div
          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${feature.accent}15, transparent 70%)`,
          }}
        />

        <motion.div
          className="absolute -top-4 -right-4 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: feature.accent }}
          animate={{
            scale: isHovered ? [1, 1.2, 1] : 1,
            opacity: isHovered ? [0.3, 0.5, 0.3] : 0,
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <motion.div
              className="w-14 h-14 p-3 rounded-lg text-fiery-gold"
              style={{
                background: `linear-gradient(135deg, ${feature.accent}10, transparent)`,
                boxShadow: `inset 0 0 20px ${feature.accent}10`,
              }}
              animate={{
                boxShadow: isHovered
                  ? `inset 0 0 30px ${feature.accent}30, 0 0 20px ${feature.accent}20`
                  : `inset 0 0 20px ${feature.accent}10`,
              }}
              transition={{ duration: 0.3 }}
            >
              {feature.icon}
            </motion.div>

            <motion.span
              className="text-4xl font-display"
              style={{ color: feature.accent }}
              animate={{
                opacity: isHovered ? [0.6, 1, 0.6] : 0.6,
                textShadow: isHovered
                  ? `0 0 20px ${feature.accent}, 0 0 40px ${feature.accent}80`
                  : 'none',
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {feature.rune}
            </motion.span>
          </div>

          <h3 className="font-display text-2xl text-white mb-3">
            {feature.title}
          </h3>

          <p className="text-gray-400 leading-relaxed mb-4">
            {feature.description}
          </p>

          <motion.div
            className="h-px rounded-full origin-left"
            style={{ background: feature.accent }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: isHovered ? 1 : 0,
              opacity: isHovered ? 0.5 : 0,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-white/10" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-white/10" />
      </motion.div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      id="features"
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 lg:px-24 bg-black overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] rounded-full bg-crimson/5 blur-[200px]" />
      </div>

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.span
          className="inline-block text-fiery-gold font-display tracking-[0.5em] uppercase text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Legendary Arsenal
        </motion.span>
        <motion.h2
          className="font-display text-5xl md:text-7xl text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Blade{' '}
          <span className="text-fire">Features</span>
        </motion.h2>
      </div>

      {/* Feature cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
