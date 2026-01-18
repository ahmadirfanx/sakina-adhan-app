# Sakina (سكينة) - Ambient Home Dashboard

A beautiful, tranquil ambient dashboard designed to run on a TV screen all day. Features prayer times, Hijri calendar, ambient music, and peaceful Islamic reminders.

![Sakina Dashboard](https://img.shields.io/badge/Next.js-15.1-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat&logo=tailwind-css)

## Features

### 🕌 Prayer Times & Adhan
- Automatic prayer times fetched from Aladhan API
- Beautiful Arabic and English prayer name display
- Live countdown to next prayer
- Automatic Adhan playback at prayer time
- Music auto-pauses during Adhan
- Configurable calculation methods for different regions

### 🕐 Time & Date Display
- Large, elegant clock display
- Gregorian and Hijri calendar dates
- Beautiful Arabic typography (Amiri font)
- Easy-to-read from across the room

### 🎵 Background Music
- Ambient jazz streams (Jazz24, Smooth Jazz)
- Minimal, unobtrusive controls
- Auto-pause during prayer time
- Volume control
- Future: Spotify Web Playback SDK integration

### 🌤️ Weather Widget
- Current weather for your location
- Temperature and conditions
- Uses free Open-Meteo API
- Auto-refresh every 30 minutes

### 📿 Islamic Reminders
- Rotating dhikr phrases in Arabic
- Transliteration and English translation
- Changes every 5 minutes
- Subtle, non-intrusive display

### 🎨 Premium Design
- Soft, calming color palette
- Smooth animated background with floating orbs
- Day/night theme that automatically switches
- Glass-morphism UI elements
- Subtle animations throughout
- Optimized for TV display (1920x1080)

### ⚙️ Customizable Settings
- Change location and calculation method
- Adjust Adhan and music volume
- Toggle features on/off
- Theme selection (auto/light/dark)
- All settings saved in browser localStorage

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add Adhan audio file**
   - Download a beautiful Makkah Adhan MP3
   - Place it in `public/audio/adhan-makkah.mp3`
   - See `public/audio/README.md` for recommendations

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - For TV: Open browser in fullscreen mode (F11)

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository to [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy
4. **Don't forget to add your Adhan audio file to the repository!**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Hosting Options
- Netlify
- Railway
- Any Node.js hosting service

## Configuration

### Default Location
The app is pre-configured for **Abu Dhabi, UAE**:
- Latitude: 24.4539
- Longitude: 54.3773
- Calculation Method: 16 (Qatar/UAE)

You can change this in the Settings panel (gear icon, top-right).

### Customizing Colors
Edit the CSS variables in [app/globals.css](app/globals.css):

```css
:root {
  --background: #faf9f7;
  --foreground: #2c2925;
  --primary: #8b7355;
  --secondary: #c4b5a0;
  --accent: #a8d5ba;
  /* ... */
}
```

### Adding More Dhikr Phrases
Edit [lib/constants.ts](lib/constants.ts) and add to the `DHIKR_PHRASES` array.

### Changing Ambient Streams
Edit [lib/constants.ts](lib/constants.ts) and modify the `AMBIENT_STREAMS` array.

## Future Enhancements

- [ ] Spotify Web Playback SDK integration
- [ ] More ambient stream options
- [ ] Qibla direction indicator
- [ ] Islamic calendar events (Ramadan, Eid, etc.)
- [ ] Multiple theme presets
- [ ] Customizable widget positions
- [ ] Mobile companion app for remote control

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Date Handling:** date-fns
- **Icons:** Lucide React
- **APIs:**
  - Aladhan API (Prayer times)
  - Open-Meteo (Weather)

## Project Structure

```
sakina/
├── app/
│   ├── globals.css          # Global styles & CSS variables
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main dashboard page
├── components/
│   ├── AnimatedBackground.tsx
│   ├── Clock.tsx
│   ├── Dhikr.tsx
│   ├── MusicPlayer.tsx
│   ├── PrayerTimes.tsx
│   ├── Settings.tsx
│   └── Weather.tsx
├── lib/
│   ├── api.ts              # API integration functions
│   ├── constants.ts        # App constants
│   ├── types.ts            # TypeScript types
│   └── utils.ts            # Utility functions
└── public/
    └── audio/              # Adhan audio files
```

## Browser Compatibility

Tested and optimized for:
- Chrome/Edge (Recommended for TV)
- Safari
- Firefox

## Tips for TV Display

1. Open in fullscreen mode (F11 or browser fullscreen)
2. Disable browser toolbars and bookmarks bar
3. Disable screen saver on your TV/computer
4. Set browser to prevent sleep mode
5. Bookmark the URL for easy access
6. Consider using a Raspberry Pi for dedicated display

## License

MIT License - feel free to customize for your own use!

## Credits

Built with love for creating tranquil Islamic home environments.

**Fonts:**
- Amiri (Google Fonts) - Beautiful Arabic typography
- Inter (Google Fonts) - Clean modern sans-serif

**APIs:**
- [Aladhan API](https://aladhan.com/prayer-times-api) - Prayer times
- [Open-Meteo](https://open-meteo.com/) - Weather data

---

**سكينة** - *May your home be filled with tranquility* 🌙
