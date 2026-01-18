'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { AppSettings } from '@/lib/types';

interface SettingsProps {
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
}

export default function Settings({ settings, onSettingsChange }: SettingsProps) {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    onSettingsChange(localSettings);
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50"
        style={{
          background: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(10px)',
        }}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-3xl p-8 z-50"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(255,245,245,0.98))',
          border: '3px solid rgba(255,107,107,0.3)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-semibold elegant-serif" style={{ color: '#FF6B6B' }}>
            Settings
          </h2>
          <button
            onClick={handleSave}
            className="p-3 rounded-full transition-all hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4)',
              color: 'white',
            }}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Settings Form */}
        <div className="space-y-8">
          {/* Location */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold" style={{ color: '#4ECDC4' }}>Location</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#5D6D7E' }}>
                  City
                </label>
                <input
                  type="text"
                  value={localSettings.location.city}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      location: { ...localSettings.location, city: e.target.value },
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all"
                  style={{
                    borderColor: '#FFB88C',
                    background: 'rgba(255,255,255,0.9)',
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#5D6D7E' }}>
                  Latitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={localSettings.location.latitude}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      location: { ...localSettings.location, latitude: parseFloat(e.target.value) },
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all"
                  style={{
                    borderColor: '#FFB88C',
                    background: 'rgba(255,255,255,0.9)',
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#5D6D7E' }}>
                  Longitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={localSettings.location.longitude}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      location: { ...localSettings.location, longitude: parseFloat(e.target.value) },
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all"
                  style={{
                    borderColor: '#FFB88C',
                    background: 'rgba(255,255,255,0.9)',
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#5D6D7E' }}>
                  Method
                </label>
                <select
                  value={localSettings.calculationMethod}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      calculationMethod: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all"
                  style={{
                    borderColor: '#FFB88C',
                    background: 'rgba(255,255,255,0.9)',
                  }}
                >
                  <option value={16}>Qatar/UAE</option>
                  <option value={3}>Muslim World League</option>
                  <option value={2}>ISNA</option>
                  <option value={5}>Egyptian</option>
                </select>
              </div>
            </div>
          </div>

          {/* Audio */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold" style={{ color: '#C7B3E5' }}>Audio</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#5D6D7E' }}>
                  Adhan Volume: {Math.round(localSettings.adhanVolume * 100)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={localSettings.adhanVolume}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      adhanVolume: parseFloat(e.target.value),
                    })
                  }
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #FF6B6B ${localSettings.adhanVolume * 100}%, #E8E8E8 ${localSettings.adhanVolume * 100}%)`,
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#5D6D7E' }}>
                  Music Volume: {Math.round(localSettings.musicVolume * 100)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={localSettings.musicVolume}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      musicVolume: parseFloat(e.target.value),
                    })
                  }
                  className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #4ECDC4 ${localSettings.musicVolume * 100}%, #E8E8E8 ${localSettings.musicVolume * 100}%)`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold" style={{ color: '#9DC88D' }}>Features</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.7)' }}
              >
                <span className="text-lg font-medium" style={{ color: '#5D6D7E' }}>Show Weather</span>
                <input
                  type="checkbox"
                  checked={localSettings.showWeather}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      showWeather: e.target.checked,
                    })
                  }
                  className="w-6 h-6 rounded accent-[#FFB88C]"
                />
              </label>
              <label className="flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.7)' }}
              >
                <span className="text-lg font-medium" style={{ color: '#5D6D7E' }}>Show Dhikr</span>
                <input
                  type="checkbox"
                  checked={localSettings.showDhikr}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      showDhikr: e.target.checked,
                    })
                  }
                  className="w-6 h-6 rounded accent-[#4ECDC4]"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8">
          <button
            onClick={handleSave}
            className="w-full py-4 rounded-xl text-xl font-semibold text-white transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4, #C7B3E5)',
              backgroundSize: '200% 200%',
              animation: 'gradient-shift 3s ease infinite',
            }}
          >
            Save & Close
          </button>
        </div>
      </motion.div>
    </>
  );
}
