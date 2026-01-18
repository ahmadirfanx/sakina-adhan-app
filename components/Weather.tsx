'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WeatherData } from '@/lib/types';
import { fetchWeather } from '@/lib/api';

interface WeatherProps {
  city: string;
}

export default function Weather({ city }: WeatherProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWeather = async () => {
      try {
        const data = await fetchWeather(city);
        setWeather(data);
      } catch (error) {
        console.error('Failed to fetch weather:', error);
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
    // Refresh weather every 30 minutes
    const interval = setInterval(loadWeather, 30 * 60 * 1000);

    return () => clearInterval(interval);
  }, [city]);

  if (loading || !weather) {
    return (
      <div className="glass rounded-2xl p-4 w-48 h-32 animate-pulse">
        <div className="h-full flex items-center justify-center opacity-50">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-4 w-48"
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-4xl font-light">
            {weather.temp}°
          </div>
          <div className="text-sm opacity-70 mt-1">
            {weather.condition}
          </div>
          <div className="text-xs opacity-60 mt-1">
            {city}
          </div>
        </div>
        <div className="text-5xl">
          {weather.icon}
        </div>
      </div>
    </motion.div>
  );
}
