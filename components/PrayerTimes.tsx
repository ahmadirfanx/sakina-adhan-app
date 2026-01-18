'use client';

import { motion } from 'framer-motion';
import { PrayerTimes as PrayerTimesType } from '@/lib/types';
import { getTimeUntil, parseTimeString } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface PrayerTimesProps {
  prayers: PrayerTimesType;
  isPrayerTime: boolean;
  nextPrayerName?: string;
}

export default function PrayerTimes({ prayers, isPrayerTime, nextPrayerName }: PrayerTimesProps) {
  const [nextPrayerCountdown, setNextPrayerCountdown] = useState('');
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: Date } | null>(null);

  useEffect(() => {
    const prayerArray = Object.entries(prayers);
    const now = new Date();

    // Find next prayer
    let found = false;
    for (const [key, prayer] of prayerArray) {
      const prayerTime = parseTimeString(prayer.time);
      if (prayerTime > now) {
        setNextPrayer({ name: prayer.name, time: prayerTime });
        found = true;
        break;
      }
    }

    // If no prayer found today, next is tomorrow's Fajr
    if (!found) {
      const tomorrowFajr = parseTimeString(prayers.fajr.time);
      tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
      setNextPrayer({ name: prayers.fajr.name, time: tomorrowFajr });
    }
  }, [prayers]);

  useEffect(() => {
    if (!nextPrayer) return;

    const updateCountdown = () => {
      setNextPrayerCountdown(getTimeUntil(nextPrayer.time));
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [nextPrayer]);

  const prayerArray = Object.entries(prayers);

  return (
    <div className="space-y-8">
      {/* Next Prayer Countdown */}
      {nextPrayer && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`glass rounded-3xl p-6 text-center ${isPrayerTime ? 'prayer-active' : ''}`}
        >
          <div className="text-sm opacity-60 mb-2">Next Prayer</div>
          <div className="text-4xl font-medium mb-2">{nextPrayer.name}</div>
          <div className="text-6xl font-light tracking-wide">{nextPrayerCountdown}</div>
        </motion.div>
      )}

      {/* Prayer Times Grid */}
      <div className="grid grid-cols-5 gap-4">
        {prayerArray.map(([key, prayer], index) => {
          const isNext = prayer.name === nextPrayer?.name;

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass rounded-2xl p-6 text-center transition-all duration-300 ${
                isNext ? 'ring-2 ring-accent scale-105' : ''
              }`}
            >
              <div className="text-3xl arabic-text font-bold mb-2">
                {prayer.nameArabic}
              </div>
              <div className="text-lg font-medium mb-1 opacity-80">
                {prayer.name}
              </div>
              <div className="text-2xl font-light">
                {prayer.time}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
