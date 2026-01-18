'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { HijriDate, PrayerTimes as PrayerTimesType } from '@/lib/types';

interface PrayerModeUIProps {
  currentTime: Date;
  hijriDate: HijriDate | null;
  prayerTimes: PrayerTimesType | null;
  currentPrayer: {
    name: string;
    nameArabic: string;
    time: string;
  } | null;
  prayerStatus: 'before' | 'during' | 'after' | null;
  minutesRemaining: number;
}

export default function PrayerModeUI({
  currentTime,
  hijriDate,
  prayerTimes,
  currentPrayer,
  prayerStatus,
  minutesRemaining,
}: PrayerModeUIProps) {
  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const getStatusMessage = () => {
    if (!prayerStatus || !currentPrayer) return '';

    if (prayerStatus === 'before') {
      return `${minutesRemaining} minutes until ${currentPrayer.name}`;
    }
    if (prayerStatus === 'during') {
      return `Time for ${currentPrayer.name}`;
    }
    return `${minutesRemaining} minutes since ${currentPrayer.name}`;
  };

  const getStatusColor = () => {
    if (prayerStatus === 'during') return '#FF6B6B';
    if (prayerStatus === 'before') return '#FFB88C';
    return '#4ECDC4';
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-12">
      {/* Time - Top corner, smaller */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed top-8 left-8 modern-card rounded-2xl p-6"
        style={{
          background: 'rgba(255,255,255,0.95)',
          border: '2px solid rgba(199,179,229,0.3)',
        }}
      >
        <div className="text-5xl elegant-serif font-semibold" style={{ color: '#C7B3E5' }}>
          {formattedTime}
        </div>
        {hijriDate && (
          <div className="text-lg arabic-text mt-2" style={{ color: '#5D6D7E' }}>
            {hijriDate.day} {hijriDate.month.ar}
          </div>
        )}
      </motion.div>

      {/* Main: Current Prayer - HUGE & CENTERED */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        {/* Status Message */}
        <motion.div
          className="text-3xl font-medium mb-8"
          style={{ color: getStatusColor() }}
        >
          {getStatusMessage()}
        </motion.div>

        {/* Prayer Name in Arabic - MASSIVE */}
        {currentPrayer && (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPrayer.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mb-12"
            >
              <div
                className="arabic-text font-bold mb-6 prayer-active"
                style={{
                  fontSize: '200px',
                  lineHeight: 1,
                  background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4, #C7B3E5)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200% 200%',
                  animation: 'gradient-shift 4s ease infinite',
                }}
              >
                {currentPrayer.nameArabic}
              </div>
              <div className="text-7xl font-semibold elegant-serif" style={{ color: '#5D6D7E' }}>
                {currentPrayer.name}
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Prayer Time */}
        {currentPrayer && (
          <motion.div
            className="text-8xl elegant-serif font-bold"
            style={{ color: '#4ECDC4' }}
          >
            {currentPrayer.time}
          </motion.div>
        )}

        {/* Countdown or Time Elapsed */}
        <motion.div
          className="mt-12 text-6xl font-light"
          style={{ color: '#C7B3E5' }}
          animate={{
            scale: prayerStatus === 'during' ? [1, 1.05, 1] : 1,
          }}
          transition={{
            duration: 2,
            repeat: prayerStatus === 'during' ? Infinity : 0,
          }}
        >
          {prayerStatus === 'during' ? (
            <span className="text-8xl font-bold">الله أكبر</span>
          ) : (
            `${minutesRemaining} minutes`
          )}
        </motion.div>
      </motion.div>

      {/* All Prayer Times - Small list at bottom */}
      {prayerTimes && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 right-8 modern-card rounded-2xl p-6"
          style={{
            background: 'rgba(255,255,255,0.95)',
            border: '2px solid rgba(255,107,107,0.3)',
          }}
        >
          <div className="text-sm font-semibold mb-3" style={{ color: '#5D6D7E' }}>
            Today's Prayers
          </div>
          <div className="space-y-2">
            {Object.entries(prayerTimes).map(([key, prayer]) => {
              const isCurrent = currentPrayer?.name === prayer.name;
              return (
                <div
                  key={key}
                  className={`flex items-center justify-between space-x-4 ${
                    isCurrent ? 'font-bold' : ''
                  }`}
                  style={{ color: isCurrent ? '#FF6B6B' : '#5D6D7E' }}
                >
                  <span className="text-lg arabic-text">{prayer.nameArabic}</span>
                  <span className="text-lg">{prayer.time}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Beautiful Islamic Pattern Overlay */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="prayer-pattern" x="0" y="0" width="150" height="150" patternUnits="userSpaceOnUse">
              <circle cx="75" cy="75" r="40" fill="none" stroke="#FF6B6B" strokeWidth="2" />
              <circle cx="75" cy="75" r="25" fill="none" stroke="#4ECDC4" strokeWidth="2" />
              <path
                d="M75,35 L85,65 L115,65 L90,85 L100,115 L75,100 L50,115 L60,85 L35,65 L65,65 Z"
                fill="#C7B3E5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#prayer-pattern)" />
        </svg>
      </div>
    </div>
  );
}
