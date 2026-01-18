'use client';

import { motion } from 'framer-motion';

export default function IslamicPattern() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Vibrant Gradient Background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #FFE5E5 0%, #E3F2FD 25%, #F0E6FF 50%, #FFF9E6 75%, #E8F5E9 100%)',
          backgroundSize: '400% 400%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Floating Islamic Geometric Patterns */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="islamic-star" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            {/* 8-pointed star */}
            <motion.path
              d="M100,40 L110,70 L140,70 L115,90 L125,120 L100,105 L75,120 L85,90 L60,70 L90,70 Z"
              fill="url(#starGradient)"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '100px 80px' }}
            />
          </pattern>

          <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6B6B" />
            <stop offset="50%" stopColor="#4ECDC4" />
            <stop offset="100%" stopColor="#C7B3E5" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-star)" />
      </svg>

      {/* Colorful Floating Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,107,0.3) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(78,205,196,0.3) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -120, 60, 0],
          y: [0, 100, -70, 0],
          scale: [1, 0.9, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-1/4 left-1/2 w-[550px] h-[550px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(199,179,229,0.3) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 80, -100, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.1, 1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Mosque Silhouette - Decorative */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-5"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 0.05 }}
        transition={{ duration: 2 }}
      >
        <svg width="800" height="300" viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Simplified Mosque Silhouette */}
          <path
            d="M400 50 L420 100 L440 100 L440 280 L360 280 L360 100 L380 100 Z"
            fill="url(#mosqueGradient)"
          />
          <circle cx="400" cy="30" r="20" fill="url(#mosqueGradient)" />
          <path
            d="M300 120 L320 280 L280 280 Z"
            fill="url(#mosqueGradient)"
          />
          <path
            d="M500 120 L520 280 L480 280 Z"
            fill="url(#mosqueGradient)"
          />
          <defs>
            <linearGradient id="mosqueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4ECDC4" />
              <stop offset="100%" stopColor="#FF6B6B" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Sparkle particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `linear-gradient(135deg, ${
              ['#FF6B6B', '#4ECDC4', '#FFB88C', '#C7B3E5', '#9DC88D'][i % 5]
            }, transparent)`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Crescent Moon - Islamic Symbol */}
      <motion.div
        className="absolute top-10 right-20 opacity-20"
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M60 10 C35 10 15 30 15 55 C15 80 35 100 60 100 C50 100 40 90 40 75 C40 60 50 45 60 45 C70 45 75 35 75 25 C75 15 70 10 60 10 Z"
            fill="url(#crescentGradient)"
          />
          <circle cx="85" cy="25" r="8" fill="url(#crescentGradient)" />
          <defs>
            <linearGradient id="crescentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFB88C" />
              <stop offset="100%" stopColor="#FF6B6B" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
}
