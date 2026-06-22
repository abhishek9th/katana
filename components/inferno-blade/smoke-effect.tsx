'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Smoke {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
}

export default function SmokeEffect() {
  const [smoke, setSmoke] = useState<Smoke[]>([]);

  useEffect(() => {
    const newSmoke = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${10 + Math.random() * 10}s`,
      size: `${100 + Math.random() * 200}px`,
    }));
    setSmoke(newSmoke);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
      {smoke.map((s) => (
        <motion.div
          key={s.id}
          className="absolute bottom-0 rounded-full bg-gray-800"
          style={{
            left: s.left,
            width: s.size,
            height: s.size,
            filter: 'blur(40px)',
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -window.innerHeight - 200],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: parseFloat(s.duration),
            repeat: Infinity,
            delay: parseFloat(s.delay),
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
