# Sakina Dashboard - Setup Checklist

Use this checklist to ensure your dashboard is properly configured and running.

## ✅ Initial Setup

- [ ] Node.js 18+ installed (`node -v`)
- [ ] Dependencies installed (`npm install`)
- [ ] **Adhan audio file added** to `public/audio/adhan-makkah.mp3`
- [ ] Dev server runs without errors (`npm run dev`)
- [ ] App opens in browser at http://localhost:3000

## ✅ First Run Configuration

Open the app and verify:

- [ ] Clock displays correctly with current time
- [ ] Date shows (both Gregorian and Hijri)
- [ ] Prayer times loaded successfully
- [ ] Next prayer countdown is visible
- [ ] Weather widget shows (if enabled)
- [ ] Dhikr reminder appears (if enabled)
- [ ] Background animations are smooth

## ✅ Settings Configuration

Click the gear icon (⚙️) and configure:

### Location
- [ ] City name is correct
- [ ] Latitude/Longitude matches your location
- [ ] Calculation method appropriate for your region
- [ ] Prayer times are accurate for today

### Audio
- [ ] Adhan volume tested (click save, wait for prayer time)
- [ ] Music volume appropriate for ambient use
- [ ] Music streams play correctly (hover player, click play)

### Theme
- [ ] Day mode looks good
- [ ] Night mode looks good
- [ ] Auto mode switches at appropriate times
- [ ] Transitions are smooth

### Features
- [ ] Weather toggle works
- [ ] Dhikr toggle works
- [ ] All enabled features display correctly

## ✅ Functionality Tests

### Prayer Time System
- [ ] Next prayer countdown updates every minute
- [ ] Countdown is accurate
- [ ] All 5 prayer times show correctly
- [ ] Prayer time highlighting works
- [ ] Adhan audio file exists and can play

**Note:** To test Adhan playback without waiting, temporarily change system time to prayer time, or wait for actual prayer time.

### Music Player
- [ ] Player appears in bottom-left
- [ ] Controls show on hover
- [ ] Play/pause button works
- [ ] Stream skip button works
- [ ] Volume slider adjusts volume
- [ ] Current stream name displays

### Weather
- [ ] Temperature shows for your city
- [ ] Condition is accurate
- [ ] Icon matches weather
- [ ] Updates every 30 minutes

### Animations
- [ ] Background orbs move smoothly
- [ ] Particles float gently
- [ ] No lag or stuttering
- [ ] Transitions are smooth
- [ ] Glass-morphism effects visible

## ✅ TV Display Setup

For optimal TV viewing:

### Browser Setup
- [ ] Fullscreen mode enabled (F11)
- [ ] Browser toolbars hidden
- [ ] Bookmarks bar hidden
- [ ] Extensions disabled (for cleaner look)
- [ ] Zoom level at 100%

### System Settings
- [ ] Screen saver disabled
- [ ] Sleep mode disabled
- [ ] Display resolution: 1920x1080 (Full HD)
- [ ] TV overscan disabled (if applicable)
- [ ] HDMI-CEC disabled (prevents unwanted TV control)

### Auto-Start (Optional)
- [ ] Browser set to open on startup
- [ ] Homepage set to localhost:3000 (or deployed URL)
- [ ] Auto-login enabled on computer
- [ ] Power settings: Computer stays on

## ✅ Daily Operation

Verify these work as expected:

### Morning (Fajr Time)
- [ ] Dashboard switches to day mode after sunrise
- [ ] Adhan plays at Fajr time
- [ ] Music resumes after Adhan
- [ ] Prayer times accurate

### Afternoon (Dhuhr, Asr)
- [ ] Countdown updates correctly
- [ ] Adhan plays on time
- [ ] Weather updates reflect afternoon conditions

### Evening (Maghrib)
- [ ] Dashboard switches to night mode after sunset
- [ ] Colors transition smoothly
- [ ] Adhan plays at Maghrib time
- [ ] Next prayer shows Isha

### Night (Isha)
- [ ] Night mode active
- [ ] Adhan plays at Isha time
- [ ] After Isha, next prayer shows tomorrow's Fajr
- [ ] Countdown handles day transition correctly

## ✅ Performance Check

- [ ] Page loads in under 3 seconds
- [ ] Animations run at 60fps (smooth)
- [ ] No console errors (F12 → Console)
- [ ] Memory usage stable (doesn't increase over time)
- [ ] No layout shifts or jumps

## ✅ Accessibility

- [ ] Text readable from TV viewing distance (10+ feet)
- [ ] Colors have good contrast
- [ ] Arabic text displays correctly (RTL)
- [ ] Settings accessible with keyboard navigation
- [ ] All interactive elements respond to clicks

## ✅ Deployment (If Applicable)

- [ ] Deployed to Vercel/Netlify/other platform
- [ ] Deployment URL accessible
- [ ] All features work on deployed version
- [ ] Adhan audio file included in deployment
- [ ] Environment variables set (if using Spotify)

## ✅ Documentation

- [ ] README.md reviewed
- [ ] QUICKSTART.md reviewed
- [ ] DEPLOYMENT.md reviewed (if deploying)
- [ ] Know how to access settings
- [ ] Know how to update prayer times if moving

## 🎯 Final Verification

**Complete this final check:**

1. Let the app run for 30 minutes
   - [ ] No crashes or freezes
   - [ ] Countdown updates smoothly
   - [ ] Animations continue smoothly
   - [ ] No memory leaks

2. Test at actual prayer time
   - [ ] Adhan plays automatically
   - [ ] Music pauses during Adhan
   - [ ] Prayer time glow effect visible
   - [ ] Music resumes after Adhan

3. Test settings changes
   - [ ] Changes save correctly
   - [ ] App reflects new settings immediately
   - [ ] Settings persist after page refresh

4. Test across different times of day
   - [ ] Day mode during day
   - [ ] Night mode after sunset
   - [ ] Smooth transitions between modes

## 🚨 Troubleshooting

If you checked "No" to any item:

- **Prayer times wrong**: Check location coordinates and calculation method
- **Adhan doesn't play**: Verify file exists at `public/audio/adhan-makkah.mp3`
- **Music doesn't work**: Check internet connection, try different browser
- **Slow performance**: Close other browser tabs, check for console errors
- **Weather not showing**: Check internet connection, wait 30 seconds
- **Arabic text broken**: Ensure Google Fonts loaded (check internet)

## 📝 Notes

Record any customizations or issues:

```
Date: _______________
Location: _______________
Calculation Method: _______________
Any issues encountered:


Customizations made:


```

---

## ✨ Ready to Use!

Once all items are checked, your Sakina dashboard is ready to provide tranquility and timely reminders throughout the day.

**May it bring peace to your home! 🌙**

