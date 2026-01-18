'use client';

import { useState, useEffect, useRef } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import IslamicPattern from '@/components/IslamicPattern';
import Settings from '@/components/Settings';
import DeveloperMode from '@/components/DeveloperMode';
import MusicModeUI from '@/components/MusicModeUI';
import PrayerModeUI from '@/components/PrayerModeUI';
import { fetchPrayerTimes } from '@/lib/api';
import { PrayerTimes as PrayerTimesType, HijriDate, AppSettings, AppMode, SpotifyTrack } from '@/lib/types';
import { DEFAULT_SETTINGS, ADHAN_AUDIO_URL, DHIKR_PHRASES } from '@/lib/constants';
import { loadSettings, saveSettings, parseTimeString, getTimeUntil } from '@/lib/utils';
import { getAppMode, getMusicSchedule, getCurrentPrayerWindow } from '@/lib/musicScheduler';

export default function Home() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimesType | null>(null);
  const [hijriDate, setHijriDate] = useState<HijriDate | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState<any>(null);
  const [currentDhikr, setCurrentDhikr] = useState(DHIKR_PHRASES[0]);
  const [showSettings, setShowSettings] = useState(false);

  // Mode management
  const [appMode, setAppMode] = useState<AppMode>('neutral');
  const [manualMode, setManualMode] = useState<AppMode | null>(null); // For developer override

  // Audio
  const adhanAudioRef = useRef<HTMLAudioElement | null>(null);

  // Spotify mock (will be replaced with real integration)
  const [currentTrack, setCurrentTrack] = useState<SpotifyTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Load settings & initialize audio
  useEffect(() => {
    const saved = loadSettings();
    if (saved) setSettings(saved);

    // Initialize Adhan audio
    if (typeof window !== 'undefined') {
      adhanAudioRef.current = new Audio(ADHAN_AUDIO_URL);
      if (adhanAudioRef.current) {
        adhanAudioRef.current.volume = settings.adhanVolume;
      }
    }
  }, []);

  // Fetch prayer times
  useEffect(() => {
    const loadPrayerTimes = async () => {
      try {
        const data = await fetchPrayerTimes(
          settings.location.latitude,
          settings.location.longitude,
          settings.calculationMethod
        );
        setPrayerTimes(data.prayers);
        setHijriDate(data.hijriDate);
      } catch (error) {
        console.error('Failed to fetch prayer times:', error);
      }
    };
    loadPrayerTimes();
  }, [settings.location, settings.calculationMethod]);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Determine app mode based on time and schedule
  useEffect(() => {
    if (manualMode) return; // Developer override active

    const mode = getAppMode(prayerTimes);
    setAppMode(mode);
  }, [currentTime, prayerTimes, manualMode]);

  // Find next prayer
  useEffect(() => {
    if (!prayerTimes) return;
    const prayers = Object.entries(prayerTimes);
    const now = new Date();

    for (const [key, prayer] of prayers) {
      const prayerTime = parseTimeString(prayer.time);
      if (prayerTime > now) {
        setNextPrayer({
          name: prayer.name,
          nameArabic: prayer.nameArabic,
          time: prayerTime,
          timeString: prayer.time
        });
        return;
      }
    }
    const tomorrowFajr = parseTimeString(prayerTimes.fajr.time);
    tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
    setNextPrayer({
      name: prayerTimes.fajr.name,
      nameArabic: prayerTimes.fajr.nameArabic,
      time: tomorrowFajr,
      timeString: prayerTimes.fajr.time
    });
  }, [prayerTimes, currentTime]);

  // Rotate dhikr every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * DHIKR_PHRASES.length);
      setCurrentDhikr(DHIKR_PHRASES[randomIndex]);
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Play Adhan when entering prayer mode
  useEffect(() => {
    if (appMode === 'prayer' && adhanAudioRef.current) {
      // Play Adhan when entering prayer mode
      if (adhanAudioRef.current.paused) {
        adhanAudioRef.current.currentTime = 0;
        adhanAudioRef.current.volume = settings.adhanVolume;
        adhanAudioRef.current.play().catch((error) => {
          console.error('Failed to play Adhan:', error);
        });
      }
    } else if (appMode !== 'prayer' && adhanAudioRef.current) {
      // Stop Adhan when leaving prayer mode
      adhanAudioRef.current.pause();
      adhanAudioRef.current.currentTime = 0;
    }
  }, [appMode, settings.adhanVolume]);

  // Developer mode handlers
  const handleModeChange = (mode: AppMode) => {
    setManualMode(mode);
    setAppMode(mode);
  };

  const handleTriggerPrayer = () => {
    setManualMode('prayer');
    setAppMode('prayer');
  };

  const handleTestAdhan = () => {
    if (adhanAudioRef.current) {
      adhanAudioRef.current.currentTime = 0;
      adhanAudioRef.current.volume = settings.adhanVolume;
      adhanAudioRef.current.play().catch((error) => {
        console.error('Failed to play Adhan:', error);
        alert('Error playing Adhan. Check console and ensure adhan-makkah.mp3 is in public/audio/');
      });
    } else {
      alert('Adhan audio not loaded. Make sure public/audio/adhan-makkah.mp3 exists');
    }
  };

  // Spotify handlers (mock for now)
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    // Will skip to next track
    console.log('Next track');
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
  };

  // Get music schedule for developer mode
  const musicSchedule = getMusicSchedule(prayerTimes);
  const prayerWindow = getCurrentPrayerWindow(prayerTimes);

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* Beautiful Animated Background */}
      <IslamicPattern />

      {/* Hidden Settings Button - Only appears on hover */}
      <button
        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
        onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
        onClick={() => setShowSettings(true)}
        className="fixed top-8 right-8 p-4 rounded-full z-50 transition-all"
        style={{
          opacity: 0,
          background: 'linear-gradient(135deg, rgba(255,107,107,0.9), rgba(78,205,196,0.9))',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        }}
      >
        <SettingsIcon className="w-6 h-6 text-white" />
      </button>

      {/* Settings Modal */}
      {showSettings && (
        <Settings
          settings={settings}
          onSettingsChange={(newSettings) => {
            setSettings(newSettings);
            saveSettings(newSettings);
            setShowSettings(false);
            // Update Adhan volume
            if (adhanAudioRef.current) {
              adhanAudioRef.current.volume = newSettings.adhanVolume;
            }
          }}
        />
      )}

      {/* Developer Mode */}
      <DeveloperMode
        currentMode={appMode}
        onModeChange={handleModeChange}
        onTriggerPrayer={handleTriggerPrayer}
        onTestAdhan={handleTestAdhan}
        musicSchedule={musicSchedule}
      />

      {/* Render different UI based on mode */}
      {appMode === 'music' && (
        <MusicModeUI
          currentTime={currentTime}
          hijriDate={hijriDate}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          volume={volume}
          onPlayPause={handlePlayPause}
          onNext={handleNext}
          onVolumeChange={handleVolumeChange}
          nextPrayerName={nextPrayer?.name}
          nextPrayerTime={nextPrayer?.timeString}
        />
      )}

      {appMode === 'prayer' && (
        <PrayerModeUI
          currentTime={currentTime}
          hijriDate={hijriDate}
          prayerTimes={prayerTimes}
          currentPrayer={prayerWindow.prayer || (nextPrayer ? {
            name: nextPrayer.name,
            nameArabic: nextPrayer.nameArabic,
            time: nextPrayer.timeString
          } : null)}
          prayerStatus={prayerWindow.status || 'during'}
          minutesRemaining={prayerWindow.minutesUntil}
        />
      )}

      {appMode === 'neutral' && (
        /* Original beautiful UI for neutral mode */
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-12">
          {/* Center: Main Clock & Date */}
          <div className="text-center mb-16">
            <div
              className="elegant-serif mb-6"
              style={{
                fontSize: '180px',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #FF6B6B, #4ECDC4, #C7B3E5)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundSize: '200% 200%',
                animation: 'gradient-shift 8s ease infinite',
                lineHeight: 1,
              }}
            >
              {currentTime.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
              })}
            </div>

            <div className="text-3xl font-light mb-4" style={{ color: '#5D6D7E' }}>
              {currentTime.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </div>

            {hijriDate && (
              <div className="text-2xl arabic-text font-medium" style={{ color: '#FF6B6B' }}>
                {hijriDate.day} {hijriDate.month.ar} {hijriDate.year}
              </div>
            )}
          </div>

          {/* Next Prayer */}
          {nextPrayer && (
            <div
              className="modern-card rounded-3xl p-10 mb-12"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,245,245,0.95))',
                border: '3px solid rgba(255,107,107,0.3)',
              }}
            >
              <div className="text-center">
                <div className="text-xl font-medium mb-3" style={{ color: '#5D6D7E' }}>
                  Next Prayer
                </div>
                <div className="text-7xl arabic-text font-bold mb-4" style={{ color: '#FF6B6B' }}>
                  {nextPrayer.nameArabic}
                </div>
                <div className="text-4xl font-medium mb-4" style={{ color: '#4ECDC4' }}>
                  {nextPrayer.name}
                </div>
                <div className="text-6xl elegant-serif font-semibold" style={{ color: '#C7B3E5' }}>
                  {getTimeUntil(nextPrayer.time)}
                </div>
              </div>
            </div>
          )}

          {/* Dhikr */}
          {settings.showDhikr && (
            <div
              className="modern-card rounded-2xl p-8 max-w-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(227,242,253,0.9))',
              }}
            >
              <div className="text-center space-y-3">
                <div className="text-5xl arabic-text font-bold" style={{ color: '#4ECDC4' }}>
                  {currentDhikr.arabic}
                </div>
                <div className="text-lg font-medium" style={{ color: '#5D6D7E' }}>
                  {currentDhikr.transliteration}
                </div>
                <div className="text-sm italic" style={{ color: '#95A5A6' }}>
                  {currentDhikr.meaning}
                </div>
              </div>
            </div>
          )}

          {/* Prayer Times - Corner */}
          {prayerTimes && (
            <div
              className="fixed bottom-8 right-8 modern-card rounded-2xl p-6 z-20"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(240,230,255,0.95))',
                border: '2px solid rgba(199,179,229,0.3)',
              }}
            >
              <div className="text-sm font-semibold mb-3" style={{ color: '#5D6D7E' }}>
                Prayer Times
              </div>
              <div className="space-y-2">
                {Object.entries(prayerTimes).map(([key, prayer]) => (
                  <div key={key} className="flex items-center justify-between space-x-6">
                    <span className="text-lg arabic-text font-medium" style={{ color: '#C7B3E5' }}>
                      {prayer.nameArabic}
                    </span>
                    <span className="text-lg font-medium" style={{ color: '#4ECDC4' }}>
                      {prayer.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
