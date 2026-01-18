'use client';

import { motion } from 'framer-motion';
import { Music, Pause, Play, SkipForward, Volume2 } from 'lucide-react';
import { SpotifyTrack, HijriDate } from '@/lib/types';

interface MusicModeUIProps {
  currentTime: Date;
  hijriDate: HijriDate | null;
  currentTrack: SpotifyTrack | null;
  isPlaying: boolean;
  volume: number;
  onPlayPause: () => void;
  onNext: () => void;
  onVolumeChange: (volume: number) => void;
  nextPrayerName?: string;
  nextPrayerTime?: string;
}

export default function MusicModeUI({
  currentTime,
  hijriDate,
  currentTrack,
  isPlaying,
  volume,
  onPlayPause,
  onNext,
  onVolumeChange,
  nextPrayerName,
  nextPrayerTime,
}: MusicModeUIProps) {
  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-12">
      {/* Top: Clock & Date - Smaller in music mode */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div
          className="elegant-serif mb-3"
          style={{
            fontSize: '100px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1,
          }}
        >
          {formattedTime}
        </div>
        <div className="text-xl font-light" style={{ color: '#5D6D7E' }}>
          {formattedDate}
        </div>
        {hijriDate && (
          <div className="text-lg arabic-text mt-2" style={{ color: '#C7B3E5' }}>
            {hijriDate.day} {hijriDate.month.ar} {hijriDate.year}
          </div>
        )}
      </motion.div>

      {/* Center: Now Playing - BIG & BEAUTIFUL */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="modern-card rounded-3xl p-12 max-w-4xl w-full"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(240,230,255,0.98))',
          border: '3px solid rgba(199,179,229,0.4)',
        }}
      >
        <div className="flex items-center space-x-8">
          {/* Album Art */}
          {currentTrack?.albumArt ? (
            <motion.img
              src={currentTrack.albumArt}
              alt={currentTrack.album}
              className="w-48 h-48 rounded-2xl shadow-2xl"
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
          ) : (
            <div
              className="w-48 h-48 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #C7B3E5, #4ECDC4)' }}
            >
              <Music className="w-24 h-24 text-white" />
            </div>
          )}

          {/* Track Info & Controls */}
          <div className="flex-1">
            <div className="mb-6">
              <div className="text-sm font-medium mb-2" style={{ color: '#5D6D7E' }}>
                NOW PLAYING
              </div>
              <div className="text-5xl font-bold mb-3" style={{ color: '#C7B3E5' }}>
                {currentTrack?.name || 'Select a track'}
              </div>
              <div className="text-3xl font-medium" style={{ color: '#4ECDC4' }}>
                {currentTrack?.artist || 'Connect to Spotify'}
              </div>
            </div>

            {/* Music Controls */}
            <div className="flex items-center space-x-6">
              <button
                onClick={onPlayPause}
                className="p-6 rounded-full transition-all hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
                  color: 'white',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                }}
              >
                {isPlaying ? (
                  <Pause className="w-12 h-12" />
                ) : (
                  <Play className="w-12 h-12" />
                )}
              </button>

              <button
                onClick={onNext}
                className="p-4 rounded-full transition-all hover:scale-110"
                style={{
                  background: 'rgba(78,205,196,0.2)',
                  color: '#4ECDC4',
                }}
              >
                <SkipForward className="w-8 h-8" />
              </button>

              {/* Volume */}
              <div className="flex items-center space-x-4 flex-1">
                <Volume2 className="w-6 h-6" style={{ color: '#C7B3E5' }} />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="flex-1 h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #C7B3E5 ${volume * 100}%, #E8E8E8 ${volume * 100}%)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom: Next Prayer - Minimal in music mode */}
      {nextPrayerName && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="modern-card rounded-2xl p-6"
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: '2px solid rgba(255,107,107,0.3)',
          }}
        >
          <div className="flex items-center space-x-4 text-lg">
            <span style={{ color: '#5D6D7E' }}>Next Prayer:</span>
            <span className="font-semibold" style={{ color: '#FF6B6B' }}>
              {nextPrayerName}
            </span>
            <span style={{ color: '#4ECDC4' }}>{nextPrayerTime}</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
