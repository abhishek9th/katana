'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const galleryImages = [
  { id: 1, title: 'The Awakening', size: 'lg', gradient: 'from-crimson/50 via-molten-orange/30 to-transparent' },
  { id: 2, title: 'Dragon Fire Quench', size: 'md', gradient: 'from-molten-orange/50 via-fiery-gold/30 to-transparent' },
  { id: 3, title: 'Runes Ignite', size: 'md', gradient: 'from-fiery-gold/50 via-crimson/30 to-transparent' },
  { id: 4, title: 'Blade at Dusk', size: 'sm', gradient: 'from-gray-700/50 via-crimson/30 to-transparent' },
  { id: 5, title: 'Flames Dance', size: 'lg', gradient: 'from-crimson/60 via-molten-orange/40 to-transparent' },
  { id: 6, title: 'Spirit Bound', size: 'sm', gradient: 'from-molten-orange/40 via-fiery-gold/20 to-transparent' },
  { id: 7, title: 'The Sheath', size: 'md', gradient: 'from-gray-900/50 via-crimson/20 to-transparent' },
  { id: 8, title: 'Power Unleashed', size: 'md', gradient: 'from-fiery-gold/50 via-crimson/30 to-transparent' },
];

export default function GallerySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      ref={containerRef}
      className="relative py-32 px-6 md:px-12 lg:px-24 bg-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-crimson/5 rounded-full blur-[200px] -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-fiery-gold/5 rounded-full blur-[200px] translate-x-1/2" />
      </div>

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.span
          className="inline-block text-fiery-gold font-display tracking-[0.5em] uppercase text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Visual Archive
        </motion.span>
        <motion.h2
          className="font-display text-5xl md:text-7xl text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Cinematic{' '}
          <span className="text-fire">Gallery</span>
        </motion.h2>
      </div>

      {/* Masonry grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => {
            const rowSpan =
              image.size === 'lg' ? 'row-span-2' :
              image.size === 'md' ? 'row-span-1' :
              'row-span-1';

            return (
              <motion.div
                key={image.id}
                className={`relative group overflow-hidden rounded-lg ${rowSpan}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredImage(image.id)}
                onMouseLeave={() => setHoveredImage(null)}
              >
                {/* Dark gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-950">
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${image.gradient}`} />

                  {/* Animated flame effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at ${index % 2 === 0 ? '70% 30%' : '30% 70%'}, rgba(255, 69, 0, 0.3), transparent 60%)`,
                    }}
                  />
                </div>

                {/* Glowing border on hover */}
                <motion.div
                  className="absolute inset-0 rounded-lg border border-white/5 group-hover:border-molten-orange/30 transition-colors duration-500"
                  animate={{
                    boxShadow: hoveredImage === image.id
                      ? 'inset 0 0 30px rgba(255, 69, 0, 0.2), 0 0 20px rgba(255, 69, 0, 0.1)'
                      : 'none',
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex items-end p-4">
                  {/* Title */}
                  <motion.div
                    className="w-full"
                    initial={{ y: 10, opacity: 0.7 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="font-display text-lg text-white group-hover:text-fiery-gold transition-colors duration-300">
                      {image.title}
                    </h4>
                    <motion.div
                      className="h-px bg-fire-gradient mt-2 origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: hoveredImage === image.id ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-3 right-3">
                  <motion.span
                    className="text-fiery-gold/60 text-xl font-display"
                    animate={{
                      opacity: hoveredImage === image.id ? [0.5, 1, 0.5] : 0.3,
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    ×
                  </motion.span>
                </div>

                {/* Zoom effect on hover */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{
                    scale: hoveredImage === image.id ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  style={{
                    background: 'radial-gradient(circle at center, transparent 40%, rgba(255, 69, 0, 0.05) 70%, rgba(0,0,0,0.2) 100%)',
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* View all button */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <button className="inline-flex items-center gap-2 font-display text-white tracking-wider uppercase hover:text-fiery-gold transition-colors duration-300">
          <span>Explore Full Collection</span>
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            →
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
