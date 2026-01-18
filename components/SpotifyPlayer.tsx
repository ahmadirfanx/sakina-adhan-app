'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

/**
 * Spotify Web Playback SDK Integration
 *
 * To enable Spotify:
 * 1. Create an app at https://developer.spotify.com/dashboard
 * 2. Add your Client ID and Secret to .env.local
 * 3. Add http://localhost:3000 as a redirect URI
 * 4. Uncomment the code below and implement OAuth flow
 *
 * This is a placeholder component for future Spotify integration.
 */

interface SpotifyPlayerProps {
  isPaused: boolean;
  onPauseChange: (paused: boolean) => void;
  volume: number;
}

export default function SpotifyPlayer({ isPaused, onPauseChange, volume }: SpotifyPlayerProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // TODO: Implement Spotify Web Playback SDK
  // useEffect(() => {
  //   const script = document.createElement('script');
  //   script.src = 'https://sdk.scdn.co/spotify-player.js';
  //   script.async = true;
  //   document.body.appendChild(script);
  //
  //   window.onSpotifyWebPlaybackSDKReady = () => {
  //     const token = '[YOUR_ACCESS_TOKEN]';
  //     const player = new window.Spotify.Player({
  //       name: 'Sakina Dashboard',
  //       getOAuthToken: cb => { cb(token); },
  //       volume: volume
  //     });
  //
  //     // Error handling
  //     player.addListener('initialization_error', ({ message }) => { console.error(message); });
  //     player.addListener('authentication_error', ({ message }) => { console.error(message); });
  //     player.addListener('account_error', ({ message }) => { console.error(message); });
  //     player.addListener('playback_error', ({ message }) => { console.error(message); });
  //
  //     // Playback status updates
  //     player.addListener('player_state_changed', state => {
  //       console.log(state);
  //       setCurrentTrack(state.track_window.current_track);
  //       setIsPlaying(!state.paused);
  //     });
  //
  //     // Ready
  //     player.addListener('ready', ({ device_id }) => {
  //       console.log('Ready with Device ID', device_id);
  //       setIsConnected(true);
  //     });
  //
  //     // Connect to the player!
  //     player.connect();
  //   };
  // }, []);

  if (!isConnected) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-2xl p-4"
      >
        <div className="text-sm opacity-70">
          Spotify player not configured
        </div>
        <div className="text-xs opacity-50 mt-1">
          See SpotifyPlayer.tsx for setup instructions
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass rounded-2xl p-4 min-w-[300px]"
    >
      <div className="flex items-center space-x-4">
        {/* Album Art */}
        {currentTrack?.album?.images?.[0] && (
          <img
            src={currentTrack.album.images[0].url}
            alt={currentTrack.name}
            className="w-16 h-16 rounded-lg"
          />
        )}

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium truncate">
            {currentTrack?.name || 'No track playing'}
          </div>
          <div className="text-xs opacity-70 truncate">
            {currentTrack?.artists?.map((a: any) => a.name).join(', ') || 'Connect to Spotify'}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2">
          <button
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Previous track"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            className="p-3 hover:bg-white/10 rounded-full transition-colors"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </button>

          <button
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Next track"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-2 ml-2">
            <Volume2 className="w-4 h-4" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              className="w-16 h-1 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
