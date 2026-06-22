'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Ember {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
}

export default function EmberParticles() {
  const [embers, setEmbers] = useState<Ember[]>([]);

  useEffect(() => {
    const newEmbers = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${5 + Math.random() * 5}s`,
      size: `${2 + Math.random() * 4}px`,
    }));
    setEmbers(newEmbers);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {embers.map((ember) => (
        <motion.div
          key={ember.id}
          className="absolute bottom-0 rounded-full"
          style={{
            left: ember.left,
            width: ember.size,
            height: ember.size,
            background: 'radial-gradient(circle, #FF4500 0%, #FFA500 50%, transparent 100%)',
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -window.innerHeight - 100],
            opacity: [0, 1, 0.5, 0],
            x: [0, (Math.random() - 0.5) * 50],
          }}
          transition={{
            duration: parseFloat(ember.duration),
            repeat: Infinity,
            delay: parseFloat(ember.delay),
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
