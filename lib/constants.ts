export const DEFAULT_SETTINGS = {
  location: {
    latitude: 24.4539,
    longitude: 54.3773,
    city: 'Abu Dhabi',
  },
  calculationMethod: 16, // Qatar/UAE method
  theme: 'auto' as const,
  spotifyEnabled: false,
  adhanVolume: 0.7,
  musicVolume: 0.3,
  showWeather: true,
  showDhikr: true,
};

export const PRAYER_NAMES = {
  fajr: { en: 'Fajr', ar: 'الفجر' },
  dhuhr: { en: 'Dhuhr', ar: 'الظهر' },
  asr: { en: 'Asr', ar: 'العصر' },
  maghrib: { en: 'Maghrib', ar: 'المغرب' },
  isha: { en: 'Isha', ar: 'العشاء' },
};

export const DHIKR_PHRASES = [
  { arabic: 'سُبْحَانَ اللهِ', transliteration: 'SubhanAllah', meaning: 'Glory be to Allah' },
  { arabic: 'الْحَمْدُ لِلَّهِ', transliteration: 'Alhamdulillah', meaning: 'All praise is due to Allah' },
  { arabic: 'اللَّهُ أَكْبَرُ', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest' },
  { arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ', transliteration: 'La ilaha illallah', meaning: 'There is no god but Allah' },
  { arabic: 'أَسْتَغْفِرُ اللهَ', transliteration: 'Astaghfirullah', meaning: 'I seek forgiveness from Allah' },
  { arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', transliteration: 'Hasbunallahu wa ni\'mal wakeel', meaning: 'Allah is sufficient for us and He is the best Disposer of affairs' },
  { arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', transliteration: 'La hawla wa la quwwata illa billah', meaning: 'There is no power nor strength except with Allah' },
];

export const AMBIENT_STREAMS = [
  {
    name: 'Jazz24',
    url: 'https://live.amperwave.net/direct/ppm-jazz24aac-ibc1',
    description: 'Contemporary Jazz',
  },
  {
    name: 'Smooth Jazz',
    url: 'https://smoothjazz.cdnstream1.com/2586_128.mp3',
    description: 'Relaxing Smooth Jazz',
  },
];

// Adhan audio will be downloaded from a reliable source
export const ADHAN_AUDIO_URL = '/audio/adhan-makkah.mp3';
