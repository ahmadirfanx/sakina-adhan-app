export interface PrayerTime {
  name: string;
  nameArabic: string;
  time: string;
  timestamp: number;
}

export interface PrayerTimes {
  fajr: PrayerTime;
  dhuhr: PrayerTime;
  asr: PrayerTime;
  maghrib: PrayerTime;
  isha: PrayerTime;
}

export interface HijriDate {
  day: string;
  month: {
    en: string;
    ar: string;
  };
  year: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  icon: string;
}

export interface AppSettings {
  location: {
    latitude: number;
    longitude: number;
    city: string;
  };
  calculationMethod: number;
  theme: 'auto' | 'light' | 'dark';
  spotifyEnabled: boolean;
  adhanVolume: number;
  musicVolume: number;
  showWeather: boolean;
  showDhikr: boolean;
}

export type ThemeMode = 'day' | 'night';

export type AppMode = 'music' | 'prayer' | 'neutral';

export interface SpotifyTrack {
  name: string;
  artist: string;
  album: string;
  albumArt: string;
  duration: number;
  position: number;
}

export interface MusicSchedule {
  isActive: boolean; // Should music be playing now?
  reason: string; // Why music is on/off
  nextChange: Date | null; // When will status change?
}
