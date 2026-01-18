import { format, isAfter } from 'date-fns';

export function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(' ');
}

export function getTimeUntil(targetTime: Date): string {
  const now = new Date();
  const diff = targetTime.getTime() - now.getTime();

  if (diff <= 0) return 'Now';

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export function isNightTime(sunsetTime?: Date, sunriseTime?: Date): boolean {
  if (!sunsetTime || !sunriseTime) {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6;
  }

  const now = new Date();
  return isAfter(now, sunsetTime) || !isAfter(now, sunriseTime);
}

export function formatTime(date: Date): string {
  return format(date, 'h:mm a');
}

export function formatDate(date: Date): string {
  return format(date, 'EEEE, MMMM d, yyyy');
}

export function parseTimeString(timeString: string): Date {
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export function getNextPrayerIndex(prayerTimes: Date[]): number {
  const now = new Date();
  for (let i = 0; i < prayerTimes.length; i++) {
    if (isAfter(prayerTimes[i], now)) {
      return i;
    }
  }
  return 0; // Next day's Fajr
}

export function loadSettings() {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem('sakina-settings');
  return stored ? JSON.parse(stored) : null;
}

export function saveSettings(settings: any) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('sakina-settings', JSON.stringify(settings));
}
