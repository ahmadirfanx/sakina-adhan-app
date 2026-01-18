import { PrayerTimes, MusicSchedule, AppMode } from './types';
import { parseTimeString } from './utils';

const MUSIC_START_HOUR = 10; // 10 AM
const MINUTES_BEFORE_PRAYER = 30;
const MINUTES_AFTER_PRAYER = 45;

/**
 * Determines if music should be playing right now based on:
 * 1. Time of day (starts at 10 AM)
 * 2. Prayer times (stops 30min before, resumes 45min after)
 */
export function getMusicSchedule(prayerTimes: PrayerTimes | null): MusicSchedule {
  const now = new Date();
  const currentHour = now.getHours();
  const currentTime = now.getTime();

  // Before 10 AM - Music off
  if (currentHour < MUSIC_START_HOUR) {
    const nextStart = new Date(now);
    nextStart.setHours(MUSIC_START_HOUR, 0, 0, 0);
    return {
      isActive: false,
      reason: `Music starts at ${MUSIC_START_HOUR}:00 AM`,
      nextChange: nextStart,
    };
  }

  // Check prayer times if available
  if (prayerTimes) {
    const prayers = Object.values(prayerTimes);

    for (const prayer of prayers) {
      const prayerTime = parseTimeString(prayer.time);
      const prayerTimestamp = prayerTime.getTime();

      // Calculate stop/start times around prayer
      const stopTime = prayerTimestamp - MINUTES_BEFORE_PRAYER * 60 * 1000;
      const resumeTime = prayerTimestamp + MINUTES_AFTER_PRAYER * 60 * 1000;

      // We're in the "no music" window around this prayer
      if (currentTime >= stopTime && currentTime <= resumeTime) {
        const resumeDate = new Date(resumeTime);
        return {
          isActive: false,
          reason: `Prayer time: ${prayer.name}`,
          nextChange: resumeDate,
        };
      }

      // Music should stop soon for upcoming prayer
      if (currentTime < stopTime && stopTime - currentTime < 60 * 60 * 1000) {
        // Within 1 hour of stopping
        const stopDate = new Date(stopTime);
        return {
          isActive: true,
          reason: `Playing until ${prayer.name}`,
          nextChange: stopDate,
        };
      }
    }
  }

  // Default: Music should be playing
  return {
    isActive: true,
    reason: 'Normal music time',
    nextChange: null,
  };
}

/**
 * Determines the app mode based on current time and prayer schedule
 */
export function getAppMode(prayerTimes: PrayerTimes | null): AppMode {
  const now = new Date();
  const currentTime = now.getTime();

  if (!prayerTimes) return 'neutral';

  const prayers = Object.values(prayerTimes);

  for (const prayer of prayers) {
    const prayerTime = parseTimeString(prayer.time);
    const prayerTimestamp = prayerTime.getTime();

    // Calculate prayer window
    const windowStart = prayerTimestamp - MINUTES_BEFORE_PRAYER * 60 * 1000;
    const windowEnd = prayerTimestamp + MINUTES_AFTER_PRAYER * 60 * 1000;

    // We're in prayer mode window
    if (currentTime >= windowStart && currentTime <= windowEnd) {
      return 'prayer';
    }
  }

  // Check if it's music time
  const currentHour = now.getHours();
  if (currentHour >= MUSIC_START_HOUR) {
    return 'music';
  }

  return 'neutral';
}

/**
 * Gets the current or upcoming prayer within the prayer window
 */
export function getCurrentPrayerWindow(prayerTimes: PrayerTimes | null): {
  prayer: { name: string; nameArabic: string; time: string } | null;
  status: 'before' | 'during' | 'after' | null;
  minutesUntil: number;
} {
  if (!prayerTimes) {
    return { prayer: null, status: null, minutesUntil: 0 };
  }

  const now = new Date();
  const currentTime = now.getTime();
  const prayers = Object.values(prayerTimes);

  for (const prayer of prayers) {
    const prayerTime = parseTimeString(prayer.time);
    const prayerTimestamp = prayerTime.getTime();

    const windowStart = prayerTimestamp - MINUTES_BEFORE_PRAYER * 60 * 1000;
    const windowEnd = prayerTimestamp + MINUTES_AFTER_PRAYER * 60 * 1000;

    if (currentTime >= windowStart && currentTime <= windowEnd) {
      const minutesUntil = Math.floor((prayerTimestamp - currentTime) / (60 * 1000));

      let status: 'before' | 'during' | 'after';
      if (currentTime < prayerTimestamp - 60 * 1000) {
        status = 'before'; // More than 1 min before
      } else if (currentTime <= prayerTimestamp + 5 * 60 * 1000) {
        status = 'during'; // Prayer time (up to 5 min after)
      } else {
        status = 'after';
      }

      return {
        prayer,
        status,
        minutesUntil: Math.abs(minutesUntil),
      };
    }
  }

  return { prayer: null, status: null, minutesUntil: 0 };
}

/**
 * Format time remaining/elapsed for display
 */
export function formatPrayerTimeRemaining(minutes: number, status: 'before' | 'during' | 'after'): string {
  if (status === 'during') return 'NOW';
  if (status === 'after') return `${minutes}m ago`;

  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}
