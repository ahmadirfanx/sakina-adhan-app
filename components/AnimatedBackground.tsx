'use client';

import { motion } from 'framer-motion';
import { ThemeMode } from '@/lib/types';

interface AnimatedBackgroundProps {
  mode: ThemeMode;
}

export default function AnimatedBackground({ mode }: AnimatedBackgroundProps) {
  const isDark = mode === 'night';

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base Gradient */}
      <motion.div
        animate={{
          background: isDark
            ? 'linear-gradient(135deg, #1a1714 0%, #2c2622 100%)'
            : 'linear-gradient(135deg, #faf9f7 0%, #f0ede8 100%)',
        }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
      />

      {/* Floating Orbs */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{
          background: isDark
            ? 'radial-gradient(circle, #a8d5ba 0%, transparent 70%)'
            : 'radial-gradient(circle, #c4b5a0 0%, transparent 70%)',
        }}
      />

      <motion.div
        animate={{
          x: [0, -150, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
        style={{
          background: isDark
            ? 'radial-gradient(circle, #8b7355 0%, transparent 70%)'
            : 'radial-gradient(circle, #a8d5ba 0%, transparent 70%)',
        }}
      />

      {/* Subtle Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-20, -100],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeOut',
          }}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${50 + Math.random() * 50}%`,
            background: isDark ? '#a8d5ba' : '#8b7355',
          }}
        />
      ))}

      {/* Gentle Wave Pattern */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <motion.path
          animate={{
            d: [
              'M0,160L48,149.3C96,139,192,117,288,128C384,139,480,181,576,186.7C672,192,768,160,864,149.3C960,139,1056,149,1152,154.7C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z',
              'M0,192L48,197.3C96,203,192,213,288,202.7C384,192,480,160,576,154.7C672,149,768,171,864,181.3C960,192,1056,192,1152,181.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z',
              'M0,160L48,149.3C96,139,192,117,288,128C384,139,480,181,576,186.7C672,192,768,160,864,149.3C960,139,1056,149,1152,154.7C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z',
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          fill={isDark ? '#2c2622' : '#e8e4df'}
        />
      </svg>
    </div>
  );
}
