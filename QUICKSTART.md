# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Adhan Audio (Important!)
- Download a Makkah Adhan MP3 file
- Save it as `public/audio/adhan-makkah.mp3`
- You can find beautiful recordings on YouTube or Islamic websites

### 3. Run the App
```bash
npm run dev
```

### 4. Open in Browser
Navigate to: **http://localhost:3000**

For TV display: Press **F11** for fullscreen

## 🎯 First Time Setup

1. Click the **gear icon** (⚙️) in the top-right corner
2. Verify your location settings (default: Abu Dhabi, UAE)
3. Adjust volume levels for Adhan and music
4. Toggle features on/off as needed
5. Click **Save Changes**

## 📺 TV Display Tips

### For the best experience:
1. Open browser in fullscreen (F11)
2. Hide browser toolbars
3. Disable screen saver
4. Adjust TV brightness for ambient viewing
5. Place wireless keyboard/mouse nearby for settings access

### Recommended Setup:
- **Computer:** Any modern laptop/PC or Raspberry Pi
- **Connection:** HDMI cable to TV
- **Browser:** Chrome or Edge (best performance)
- **Resolution:** 1920x1080 (Full HD)

## 🕌 How It Works

### Prayer Times
- Automatically fetches daily prayer times from Aladhan API
- Shows countdown to next prayer
- Plays Adhan at prayer time
- Music auto-pauses during Adhan

### Music
- Streams ambient jazz by default
- Hover over music player for controls
- Volume adjustable via settings
- Future: Connect your Spotify account

### Theme
- Auto mode: Switches between day/night based on sunset
- Manual: Choose light or dark mode
- Smooth transitions throughout the day

## ⚙️ Configuration

### Change Location
Settings → Location → Enter your city coordinates

Find coordinates: [LatLong.net](https://www.latlong.net/)

### Change Calculation Method
Settings → Calculation Method → Select your region
- Qatar/UAE (default for Abu Dhabi)
- Muslim World League
- ISNA
- Egyptian General Authority

### Adjust Volumes
Settings → Audio → Slide to adjust
- Adhan Volume: How loud the call to prayer plays
- Music Volume: Background music level

### Toggle Features
Settings → Features → Check/uncheck
- Show Weather
- Show Dhikr Reminders

## 🔧 Troubleshooting

### Adhan doesn't play
- Make sure `public/audio/adhan-makkah.mp3` exists
- Check browser console for errors
- Ensure volume is not at 0%

### Music not playing
- Some browsers block autoplay
- Click the play button manually first
- Check internet connection (streams require connection)

### Wrong prayer times
- Verify your location coordinates
- Try different calculation method
- Check if location permissions are enabled

### App looks different on TV
- Adjust TV display settings (zoom/overscan)
- Use native resolution (1920x1080)
- Try different browser if issues persist

## 📱 Mobile View

While optimized for TV, the app works on mobile:
- Tablet: Good experience
- Phone: Functional but less ideal

## 🎨 Customization

Want to customize colors, fonts, or layout?
See the main [README.md](README.md) for detailed customization guide.

## 💡 Pro Tips

1. **Auto-start on boot:** Set browser to open localhost:3000 on startup
2. **Remote access:** Access from phone on same WiFi (use Network URL shown in terminal)
3. **Background music:** Try different ambient streams from settings
4. **Dhikr rotation:** Phrases change every 5 minutes automatically
5. **Weather updates:** Refreshes every 30 minutes

## 🆘 Need Help?

Check the detailed [README.md](README.md) for:
- Full feature documentation
- Deployment guides
- API documentation
- Customization options

---

Enjoy your tranquil dashboard! 🌙✨
