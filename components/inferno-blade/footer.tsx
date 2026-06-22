'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Github, Twitter, Instagram, Youtube } from 'lucide-react';

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Youtube', icon: Youtube, href: '#' },
  { name: 'Discord', icon: Github, href: '#' },
];

const footerLinks = [
  {
    title: 'Blade',
    links: ['The Legend', 'Craftsmanship', 'Features', 'Gallery'],
  },
  {
    title: 'Forge',
    links: ['Custom Orders', 'Materials', 'Process', 'Artisans'],
  },
  {
    title: 'Legacy',
    links: ['History', 'Masters', 'Philosophy', 'Covenant'],
  },
];

interface Ember {
  id: number;
  x: number;
  y: number;
  opacity: number;
  size: number;
}

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const [embers, setEmbers] = useState<Ember[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setEmbers(prev => {
        // Add new ember
        const newEmber: Ember = {
          id: Date.now(),
          x: Math.random() * 100,
          y: 100,
          opacity: 1,
          size: Math.random() * 4 + 2,
        };

        // Update existing embers
        const updated = prev
          .map(ember => ({
            ...ember,
            y: ember.y - 0.5,
            opacity: ember.opacity - 0.01,
          }))
          .filter(ember => ember.opacity > 0);

        return [...updated, newEmber].slice(-30);
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      ref={containerRef}
      className="relative py-24 px-6 md:px-12 lg:px-24 bg-black border-t border-white/5"
    >
      {/* Ember particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {embers.map(ember => (
          <motion.div
            key={ember.id}
            className="absolute rounded-full"
            style={{
              left: `${ember.x}%`,
              bottom: `-${ember.y}%`,
              width: ember.size,
              height: ember.size,
              background: `radial-gradient(circle, #FF4500 0%, #FFA500 50%, transparent 100%)`,
              opacity: ember.opacity,
            }}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: ember.opacity, y: -ember.y * 10 }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {/* Logo */}
            <div className="mb-6">
              <h3 className="font-display text-3xl text-white">
                INFERNO
                <span className="text-fire"> BLADE</span>
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Forged in darkness. Awakened by fire.
              </p>
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-fiery-gold hover:border-fiery-gold/30 transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer links */}
          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
            >
              <h4 className="font-display text-white tracking-wider uppercase text-sm mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-gray-500 hover:text-fiery-gold transition-colors duration-200 inline-block"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.2 + linkIndex * 0.05 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom section */}
        <motion.div
          className="pt-8 border-t border-white/5"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-600 text-sm">
              © 2024 Inferno Blade. All rights reserved.
            </p>

            {/* Japanese characters decoration */}
            <div className="flex items-center gap-4 text-white/10 font-display">
              <span>炎</span>
              <span>龍</span>
              <span>魂</span>
              <span>刃</span>
            </div>

            {/* Links */}
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-fiery-gold transition-colors duration-200">
                Privacy
              </a>
              <a href="#" className="text-gray-500 hover:text-fiery-gold transition-colors duration-200">
                Terms
              </a>
              <a href="#" className="text-gray-500 hover:text-fiery-gold transition-colors duration-200">
                Contact
              </a>
            </div>
          </div>
        </motion.div>

        {/* Final decorative element */}
        <motion.div
          className="absolute left-0 bottom-0 w-24 h-px bg-fire-gradient origin-left"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        />
        <motion.div
          className="absolute right-0 bottom-0 w-24 h-px bg-fire-gradient origin-right"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </footer>
  );
}
