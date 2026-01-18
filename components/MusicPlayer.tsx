'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, Volume2, Radio } from 'lucide-react';
import { AMBIENT_STREAMS } from '@/lib/constants';

interface MusicPlayerProps {
  isPaused: boolean;
  onPauseChange: (paused: boolean) => void;
  volume: number;
}

export default function MusicPlayer({ isPaused, onPauseChange, volume }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStream, setCurrentStream] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [currentVolume, setCurrentVolume] = useState(volume);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio element
    audioRef.current = new Audio(AMBIENT_STREAMS[currentStream].url);
    audioRef.current.volume = currentVolume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPaused) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else if (isPlaying) {
      audioRef.current.play().catch(console.error);
    }
  }, [isPaused, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = currentVolume;
    }
  }, [currentVolume]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
      onPauseChange(false);
    }
  };

  const skipStream = () => {
    if (!audioRef.current) return;

    const nextStream = (currentStream + 1) % AMBIENT_STREAMS.length;
    const wasPlaying = isPlaying;

    audioRef.current.pause();
    audioRef.current.src = AMBIENT_STREAMS[nextStream].url;
    setCurrentStream(nextStream);

    if (wasPlaying) {
      audioRef.current.play().catch(console.error);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setCurrentVolume(newVolume);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      onHoverStart={() => setShowControls(true)}
      onHoverEnd={() => setShowControls(false)}
      className="glass rounded-2xl p-4 transition-all duration-300"
    >
      <div className="flex items-center space-x-4">
        {/* Radio Icon */}
        <div className="flex items-center space-x-2">
          <Radio className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
          <div className="text-sm font-medium">
            {AMBIENT_STREAMS[currentStream].name}
          </div>
        </div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{
            opacity: showControls ? 1 : 0,
            width: showControls ? 'auto' : 0,
          }}
          className="flex items-center space-x-3 overflow-hidden"
        >
          <button
            onClick={togglePlay}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={skipStream}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Next stream"
          >
            <SkipForward className="w-5 h-5" />
          </button>

          {/* Volume Control */}
          <div className="flex items-center space-x-2">
            <Volume2 className="w-4 h-4" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={currentVolume}
              onChange={handleVolumeChange}
              className="w-20 h-1 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${currentVolume * 100}%, var(--muted) ${currentVolume * 100}%, var(--muted) 100%)`,
              }}
            />
          </div>
        </motion.div>

        {/* Stream Description */}
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs opacity-60"
          >
            {AMBIENT_STREAMS[currentStream].description}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
