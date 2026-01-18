'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DHIKR_PHRASES } from '@/lib/constants';

export default function Dhikr() {
  const [currentDhikr, setCurrentDhikr] = useState(DHIKR_PHRASES[0]);

  useEffect(() => {
    const changeDhikr = () => {
      const randomIndex = Math.floor(Math.random() * DHIKR_PHRASES.length);
      setCurrentDhikr(DHIKR_PHRASES[randomIndex]);
    };

    // Change dhikr every 5 minutes
    const interval = setInterval(changeDhikr, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentDhikr.arabic}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.8 }}
        className="glass rounded-2xl p-6 max-w-md"
      >
        <div className="text-center space-y-3">
          <div className="text-4xl arabic-text font-bold">
            {currentDhikr.arabic}
          </div>
          <div className="text-sm font-medium opacity-80">
            {currentDhikr.transliteration}
          </div>
          <div className="text-xs opacity-60 italic">
            {currentDhikr.meaning}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
