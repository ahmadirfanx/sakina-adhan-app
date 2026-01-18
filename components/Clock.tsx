'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { formatDate } from '@/lib/utils';

interface ClockProps {
  hijriDate?: {
    day: string;
    month: { en: string; ar: string };
    year: string;
  };
}

export default function Clock({ hijriDate }: ClockProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* Main Digital Clock */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="text-center"
      >
        <div className="text-[120px] font-light tracking-wider leading-none">
          {formattedTime}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-2xl font-light mt-2 opacity-70"
        >
          {seconds.toString().padStart(2, '0')}
        </motion.div>
      </motion.div>

      {/* Dates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="flex flex-col items-center space-y-3"
      >
        {/* Gregorian Date */}
        <div className="text-xl font-light opacity-80">
          {formatDate(time)}
        </div>

        {/* Hijri Date */}
        {hijriDate && (
          <div className="flex flex-col items-center space-y-1">
            <div className="text-3xl arabic-text font-medium">
              {hijriDate.day} {hijriDate.month.ar} {hijriDate.year}
            </div>
            <div className="text-sm opacity-60">
              {hijriDate.day} {hijriDate.month.en} {hijriDate.year} AH
            </div>
          </div>
        )}
      </motion.div>

      {/* Decorative Separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="w-32 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-30"
      />
    </div>
  );
}
