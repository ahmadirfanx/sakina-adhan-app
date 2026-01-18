# 🧪 Testing Guide - Developer Mode

## How to Test the Adhan

Your app is running on: **http://localhost:3002**

### Step 1: Open Developer Mode

Press **Ctrl+D** (or **Cmd+D** on Mac) anywhere in the app

OR

Move your mouse to the **bottom-left corner** of the screen (invisible 4x4px square)

→ A dark panel will slide in from the left!

---

### Step 2: Test the Adhan Audio

In the Developer Mode panel, you'll see two buttons under **"Quick Actions"**:

1. **🕌 Switch to Prayer Mode** - Changes the UI to Prayer Mode
2. **🔊 Test Adhan Audio Now** - Plays the Adhan immediately

Click **"🔊 Test Adhan Audio Now"**

**What should happen:**
- ✅ Adhan audio starts playing from `public/audio/adhan-makkah.mp3`
- ✅ You hear the beautiful Makkah Adhan
- ✅ No errors in the browser console

**If you get an error:**
- ❌ Check that file exists at: `/Users/ahamdirfan/Desktop/Dev/Sakina/public/audio/adhan-makkah.mp3`
- ❌ Check the browser console (F12) for error details
- ❌ Make sure the file is named exactly `adhan-makkah.mp3` (case-sensitive)

---

### Step 3: Test Prayer Mode UI

In Developer Mode panel, click **"🕌 Switch to Prayer Mode"**

**What should happen:**
- ✅ UI completely changes to Prayer Mode
- ✅ Shows HUGE Arabic prayer name (200px)
- ✅ Shows prayer time centered
- ✅ Clock moves to top-left corner
- ✅ All 5 prayer times in bottom-right
- ✅ Beautiful calm, focused design

---

### Step 4: Test Music Mode UI

In Developer Mode panel, click the **"Music Mode"** button

**What should happen:**
- ✅ UI switches to Music Mode
- ✅ Shows "Now Playing" card with album art placeholder
- ✅ Shows music controls (play/pause/skip/volume)
- ✅ Smaller clock at top
- ✅ Next prayer info at bottom
- ✅ Vibrant, energetic colors

---

### Step 5: Test Mode Switching

Try clicking between:
- **Music Mode**
- **Prayer Mode**
- **Neutral Mode**

Watch how the UI completely transforms for each mode! 🎨

---

## Developer Mode Panel Explained

### Current Mode
Shows which mode you're in:
- **MUSIC** - Music playing, shows Now Playing UI
- **PRAYER** - Prayer time window, music stopped
- **NEUTRAL** - Before 10 AM or between modes

### Music Schedule
Shows:
- **Status**: PLAYING or STOPPED
- **Reason**: Why music is on/off
  - "Music starts at 10:00 AM"
  - "Prayer time: Dhuhr"
  - "Normal music time"
  - "Playing until Dhuhr"

### Test Modes
Three buttons to instantly switch modes for testing

### Quick Actions
- **🕌 Switch to Prayer Mode** - See Prayer UI
- **🔊 Test Adhan Audio Now** - Play Adhan immediately

---

## Testing Checklist

- [ ] **Adhan plays** when you click "Test Adhan Audio Now"
- [ ] **Prayer Mode UI** appears when you switch to Prayer Mode
- [ ] **Music Mode UI** appears when you switch to Music Mode
- [ ] **Neutral Mode UI** is the default beautiful UI
- [ ] **Developer panel** opens with Ctrl+D
- [ ] **Settings button** appears when you hover top-right corner
- [ ] **Prayer times** are loaded and displayed correctly

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Ctrl+D** (or Cmd+D) | Open Developer Mode |
| **F11** | Fullscreen mode (for TV) |
| **F12** | Open browser console (for debugging) |

---

## Common Issues & Fixes

### "Adhan audio not loaded" alert
**Fix**: Make sure `public/audio/adhan-makkah.mp3` exists
```bash
ls /Users/ahamdirfan/Desktop/Dev/Sakina/public/audio/adhan-makkah.mp3
```

### Developer Mode doesn't open
**Fix**: Try clicking the tiny square in bottom-left corner, or reload the page

### Prayer times not showing
**Fix**:
1. Check browser console for API errors
2. Verify internet connection (needs to fetch from Aladhan API)
3. Check location settings (Settings → hover top-right)

### UI doesn't change when switching modes
**Fix**: Check browser console for errors, reload the page

---

## What Each Mode Should Look Like

### 🎵 Music Mode
- **Top**: Small clock (100px)
- **Center**: HUGE "Now Playing" card with album art
- **Bottom**: Next prayer info
- **Vibe**: Energetic, colorful, music-focused

### 🕌 Prayer Mode
- **Top-Left**: Clock in corner
- **Center**: MASSIVE Arabic prayer name (200px)
- **Center**: Prayer time & countdown
- **Bottom-Right**: All prayer times
- **Vibe**: Calm, spiritual, prayer-focused

### 🌅 Neutral Mode (Default)
- **Center**: Giant gradient clock (180px)
- **Center**: Next prayer card
- **Bottom**: Dhikr reminder
- **Corner**: Small prayer times list
- **Vibe**: Peaceful, balanced, beautiful

---

## Testing the Full Experience

1. **Open app**: http://localhost:3002
2. **Press Ctrl+D**: Open Developer Mode
3. **Click "Test Adhan Audio Now"**: Hear the Adhan ✅
4. **Switch to Prayer Mode**: See the beautiful Prayer UI ✅
5. **Switch to Music Mode**: See the Now Playing UI ✅
6. **Switch to Neutral Mode**: See the default UI ✅
7. **Close Developer Mode**: Click X or click outside
8. **Hover top-right**: Settings button appears ✅

---

## Next: Adding Spotify

Once you've:
1. ✅ Tested Adhan audio works
2. ✅ Tested all three UI modes
3. ✅ Verified prayer times load

Then follow **[SPOTIFY_SETUP.md](SPOTIFY_SETUP.md)** to connect your Spotify account and enable real music playback!

---

**Happy Testing! 🎉**

Press **Ctrl+D** right now and try it!
