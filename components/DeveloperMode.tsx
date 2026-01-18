'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, X } from 'lucide-react';
import { AppMode } from '@/lib/types';

interface DeveloperModeProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onTriggerPrayer: () => void;
  onTestAdhan: () => void;
  musicSchedule: {
    isActive: boolean;
    reason: string;
  };
}

export default function DeveloperMode({
  currentMode,
  onModeChange,
  onTriggerPrayer,
  onTestAdhan,
  musicSchedule,
}: DeveloperModeProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Only show in development mode
  const isDev = process.env.NODE_ENV === 'development';

  if (!isDev) return null;

  return (
    <>
      {/* Developer Mode Button - Always visible in dev */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 p-4 rounded-full z-50 shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
        }}
        title="Open Developer Mode"
      >
        <Code className="w-6 h-6 text-white" />
      </motion.button>

      {/* Developer Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
              onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              className="fixed left-0 top-0 h-full w-96 p-6 z-[101] overflow-y-auto"
              style={{
                background: 'linear-gradient(135deg, rgba(20,20,20,0.98), rgba(40,40,40,0.98))',
                borderRight: '2px solid #FF6B6B',
                color: '#FAFAFA',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <Code className="w-6 h-6" style={{ color: '#4ECDC4' }} />
                  <h2 className="text-2xl font-bold">Developer Mode</h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Current Mode */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3" style={{ color: '#FFB88C' }}>
                  Current Mode
                </h3>
                <div className="modern-card rounded-xl p-4 bg-white/5">
                  <div className="text-3xl font-bold mb-2" style={{ color: '#4ECDC4' }}>
                    {currentMode.toUpperCase()}
                  </div>
                  <div className="text-sm opacity-70">
                    {currentMode === 'music' && 'Music is playing, showing Now Playing UI'}
                    {currentMode === 'prayer' && 'Prayer time window, music stopped'}
                    {currentMode === 'neutral' && 'Before 10 AM or between modes'}
                  </div>
                </div>
              </div>

              {/* Music Schedule */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3" style={{ color: '#C7B3E5' }}>
                  Music Schedule
                </h3>
                <div className="modern-card rounded-xl p-4 bg-white/5">
                  <div className="mb-2">
                    <span className="text-sm opacity-70">Status: </span>
                    <span
                      className="font-semibold"
                      style={{ color: musicSchedule.isActive ? '#9DC88D' : '#FF6B6B' }}
                    >
                      {musicSchedule.isActive ? 'PLAYING' : 'STOPPED'}
                    </span>
                  </div>
                  <div className="text-sm opacity-70">{musicSchedule.reason}</div>
                </div>
              </div>

              {/* Mode Switching */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3" style={{ color: '#FF6B6B' }}>
                  Test Modes
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => onModeChange('music')}
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                      currentMode === 'music' ? 'scale-105' : 'hover:scale-105'
                    }`}
                    style={{
                      background:
                        currentMode === 'music'
                          ? 'linear-gradient(135deg, #4ECDC4, #C7B3E5)'
                          : 'rgba(78,205,196,0.2)',
                      color: currentMode === 'music' ? 'white' : '#4ECDC4',
                    }}
                  >
                    Music Mode
                  </button>

                  <button
                    onClick={() => onModeChange('prayer')}
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                      currentMode === 'prayer' ? 'scale-105' : 'hover:scale-105'
                    }`}
                    style={{
                      background:
                        currentMode === 'prayer'
                          ? 'linear-gradient(135deg, #FF6B6B, #FFB88C)'
                          : 'rgba(255,107,107,0.2)',
                      color: currentMode === 'prayer' ? 'white' : '#FF6B6B',
                    }}
                  >
                    Prayer Mode
                  </button>

                  <button
                    onClick={() => onModeChange('neutral')}
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                      currentMode === 'neutral' ? 'scale-105' : 'hover:scale-105'
                    }`}
                    style={{
                      background:
                        currentMode === 'neutral'
                          ? 'linear-gradient(135deg, #5D6D7E, #95A5A6)'
                          : 'rgba(93,109,126,0.2)',
                      color: currentMode === 'neutral' ? 'white' : '#5D6D7E',
                    }}
                  >
                    Neutral Mode
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3" style={{ color: '#9DC88D' }}>
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={onTriggerPrayer}
                    className="w-full py-3 px-4 rounded-xl font-semibold transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #FFB88C, #FF6B6B)',
                      color: 'white',
                    }}
                  >
                    🕌 Switch to Prayer Mode
                  </button>

                  <button
                    onClick={onTestAdhan}
                    className="w-full py-3 px-4 rounded-xl font-semibold transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #4ECDC4, #C7B3E5)',
                      color: 'white',
                    }}
                  >
                    🔊 Test Adhan Audio Now
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 rounded-xl bg-white/5">
                <div className="text-sm opacity-70">
                  <div className="mb-2">
                    <strong>Music Hours:</strong> 10:00 AM onwards
                  </div>
                  <div className="mb-2">
                    <strong>Prayer Window:</strong> 30min before → 45min after
                  </div>
                  <div>
                    <strong>Note:</strong> Button visible in dev mode only
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
