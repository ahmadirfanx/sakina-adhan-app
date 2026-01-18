import { PrayerTimes, HijriDate, WeatherData } from './types';
import { PRAYER_NAMES } from './constants';
import { parseTimeString } from './utils';

export async function fetchPrayerTimes(
  latitude: number,
  longitude: number,
  method: number = 16
): Promise<{ prayers: PrayerTimes; hijriDate: HijriDate; sunset: Date; sunrise: Date }> {
  const today = new Date();
  const dateString = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;

  const url = `https://api.aladhan.com/v1/timings/${dateString}?latitude=${latitude}&longitude=${longitude}&method=${method}`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.code !== 200) {
    throw new Error('Failed to fetch prayer times');
  }

  const timings = data.data.timings;
  const hijri = data.data.date.hijri;

  const prayers: PrayerTimes = {
    fajr: {
      name: PRAYER_NAMES.fajr.en,
      nameArabic: PRAYER_NAMES.fajr.ar,
      time: timings.Fajr,
      timestamp: parseTimeString(timings.Fajr).getTime(),
    },
    dhuhr: {
      name: PRAYER_NAMES.dhuhr.en,
      nameArabic: PRAYER_NAMES.dhuhr.ar,
      time: timings.Dhuhr,
      timestamp: parseTimeString(timings.Dhuhr).getTime(),
    },
    asr: {
      name: PRAYER_NAMES.asr.en,
      nameArabic: PRAYER_NAMES.asr.ar,
      time: timings.Asr,
      timestamp: parseTimeString(timings.Asr).getTime(),
    },
    maghrib: {
      name: PRAYER_NAMES.maghrib.en,
      nameArabic: PRAYER_NAMES.maghrib.ar,
      time: timings.Maghrib,
      timestamp: parseTimeString(timings.Maghrib).getTime(),
    },
    isha: {
      name: PRAYER_NAMES.isha.en,
      nameArabic: PRAYER_NAMES.isha.ar,
      time: timings.Isha,
      timestamp: parseTimeString(timings.Isha).getTime(),
    },
  };

  const hijriDate: HijriDate = {
    day: hijri.day,
    month: {
      en: hijri.month.en,
      ar: hijri.month.ar,
    },
    year: hijri.year,
  };

  return {
    prayers,
    hijriDate,
    sunset: parseTimeString(timings.Maghrib),
    sunrise: parseTimeString(timings.Fajr),
  };
}

export async function fetchWeather(city: string): Promise<WeatherData> {
  // Using Open-Meteo API (free, no API key needed)
  // First get coordinates for Abu Dhabi
  const latitude = 24.4539;
  const longitude = 54.3773;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`;

  const response = await fetch(url);
  const data = await response.json();

  const weatherCode = data.current.weather_code;
  const condition = getWeatherCondition(weatherCode);

  return {
    temp: Math.round(data.current.temperature_2m),
    condition,
    icon: getWeatherIcon(weatherCode),
  };
}

function getWeatherCondition(code: number): string {
  if (code === 0) return 'Clear';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 67) return 'Rainy';
  if (code <= 77) return 'Snowy';
  if (code <= 82) return 'Showers';
  return 'Stormy';
}

function getWeatherIcon(code: number): string {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 48) return '🌫️';
  if (code <= 67) return '🌧️';
  if (code <= 77) return '🌨️';
  if (code <= 82) return '🌦️';
  return '⛈️';
}
