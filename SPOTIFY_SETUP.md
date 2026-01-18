# 🎵 Spotify Integration Setup Guide

## Step 1: Create Spotify Developer App

1. **Go to Spotify Developer Dashboard**
   - Visit: https://developer.spotify.com/dashboard
   - Log in with your Spotify Premium account

2. **Create New App**
   - Click **"Create App"**
   - Fill in the form:
     ```
     App Name: Sakina Dashboard
     App Description: Islamic home dashboard with prayer times and music
     Website: http://localhost:3002
     Redirect URI: http://localhost:3002/callback
     ```
   - Check "Web Playback SDK" under APIs
   - Click **Save**

3. **Get Your Credentials**
   - You'll see your **Client ID** (copy it!)
   - Click "Show Client Secret" → copy the **Client Secret**
   - Keep these safe!

## Step 2: Get Your Jazz Playlist ID

1. **Open Spotify** (desktop or web)
2. **Navigate to your Jazz playlist**
3. **Click the "..." (three dots)** next to the playlist name
4. **Select "Share" → "Copy Playlist Link"**
5. **Extract the Playlist ID**:
   - Your link looks like: `https://open.spotify.com/playlist/37i9dQZF1DX0SM0LYsmbMT`
   - The ID is the part after `/playlist/`: `37i9dQZF1DX0SM0LYsmbMT`
   - Copy just the ID!

## Step 3: Configure Environment Variables

1. **Create `.env.local` file** in the root of your project:
   ```bash
   # In Sakina folder
   touch .env.local
   ```

2. **Edit the file** and add your credentials:
   ```env
   NEXT_PUBLIC_SPOTIFY_CLIENT_ID=your_client_id_here
   NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET=your_client_secret_here
   NEXT_PUBLIC_SPOTIFY_JAZZ_PLAYLIST_ID=your_playlist_id_here
   NEXT_PUBLIC_SPOTIFY_REDIRECT_URI=http://localhost:3002/callback
   ```

3. **Replace the placeholder values**:
   - `your_client_id_here` → Your Client ID from Step 1
   - `your_client_secret_here` → Your Client Secret from Step 1
   - `your_playlist_id_here` → Your Playlist ID from Step 2

**Example:**
```env
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=a1b2c3d4e5f6g7h8i9j0
NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET=z9y8x7w6v5u4t3s2r1q0
NEXT_PUBLIC_SPOTIFY_JAZZ_PLAYLIST_ID=37i9dQZF1DX0SM0LYsmbMT
NEXT_PUBLIC_SPOTIFY_REDIRECT_URI=http://localhost:3002/callback
```

4. **Save the file**

## Step 4: Restart the App

```bash
# Stop the running server (Ctrl+C)
# Then restart:
npm run dev
```

## Step 5: Connect Your Spotify Account

1. **Open the app**: http://localhost:3002
2. **The app will show "Connect Spotify"** button in Settings
3. **Click it** → You'll be redirected to Spotify
4. **Authorize the app** → Click "Agree"
5. **You'll be redirected back** to the dashboard
6. **Music will start playing!** 🎵

---

## 🎨 How the Music System Works

### **Music Schedule**
- ✅ **Starts at 10:00 AM** every day
- ✅ **Stops 30 minutes before each prayer**
- ✅ **Resumes 45 minutes after each prayer**
- ✅ Plays from your Jazz playlist on loop

### **UI Modes**

#### 🎵 **Music Mode** (when music is playing)
- Large "Now Playing" card showing:
  - Album artwork (spinning!)
  - Track name & artist
  - Play/pause/skip controls
  - Volume slider
- Smaller clock at top
- Next prayer info at bottom
- Vibrant, energetic colors

#### 🕌 **Prayer Mode** (30min before → 45min after prayer)
- Music automatically stops
- **HUGE** prayer name in Arabic (200px!)
- Prayer time centered
- Countdown/elapsed time
- Focused, calm UI
- Adhan plays at exact prayer time
- All 5 prayer times in corner

#### 🌅 **Neutral Mode** (before 10 AM)
- Beautiful ambient display
- No music playing yet
- Shows clock & prayer times
- Default colorful UI

---

## 🛠️ Developer Mode - Testing

Press **Ctrl+D** anywhere in the app to open Developer Mode!

### Features:
- **See current mode**: Music, Prayer, or Neutral
- **Music schedule status**: Why music is on/off
- **Test modes instantly**:
  - Force Music Mode
  - Force Prayer Mode
  - Force Neutral Mode
- **Trigger prayer time**: Test Adhan without waiting
- **See all timing info**

### How to Use:
1. Press **Ctrl+D** (or click tiny invisible square in bottom-left)
2. Developer panel slides in from left
3. Click "Music Mode" or "Prayer Mode" to switch
4. Click "Trigger Prayer Time Now" to test Adhan
5. Close with X or click outside

---

## 🎯 Expected Behavior

### **Morning (before 10 AM)**
- ✅ No music playing
- ✅ Neutral Mode UI
- ✅ Shows: "Music starts at 10:00 AM"

### **10:00 AM**
- ✅ Music automatically starts from your playlist
- ✅ Switches to Music Mode UI
- ✅ Shows Now Playing with controls

### **30 Minutes Before Prayer** (e.g., 12:15 PM for 12:45 Dhuhr)
- ✅ Music fades out and stops
- ✅ Switches to Prayer Mode UI
- ✅ Shows countdown to Dhuhr
- ✅ "Prayer time: Dhuhr" message

### **At Prayer Time** (12:45 PM)
- ✅ Beautiful Adhan plays
- ✅ UI shows "الله أكبر" (Allah Akbar)
- ✅ Prayer name pulsates gently
- ✅ Music stays off

### **45 Minutes After Prayer** (1:30 PM)
- ✅ Music automatically resumes
- ✅ Switches back to Music Mode
- ✅ Continues where it left off

---

## 📱 Spotify Controls

### While Music is Playing:
- **Play/Pause**: Big button in Now Playing card
- **Skip Track**: Next button
- **Volume**: Slider (also in Settings)
- **Playlist**: Automatically plays your Jazz playlist

### Settings Panel:
- **Connect/Disconnect Spotify**
- **Adjust music volume**
- **See connection status**

---

## 🐛 Troubleshooting

### Music doesn't start
1. ✅ Check if it's after 10 AM
2. ✅ Check if you're in prayer window (30min before/after)
3. ✅ Open Developer Mode (Ctrl+D) to see why
4. ✅ Check browser console for errors

### "Connect Spotify" button not showing
1. ✅ Check `.env.local` file exists
2. ✅ Verify all 4 variables are set
3. ✅ Restart dev server (`npm run dev`)

### Playlist doesn't play
1. ✅ Verify Playlist ID is correct
2. ✅ Make sure playlist is public or you own it
3. ✅ Check Spotify Premium is active

### Adhan doesn't play
1. ✅ Make sure `public/audio/adhan-makkah.mp3` exists
2. ✅ Test with Developer Mode → "Trigger Prayer Time Now"

### Music doesn't stop at prayer time
1. ✅ Check prayer times are loaded (see bottom-right corner)
2. ✅ Use Developer Mode to see schedule
3. ✅ Verify location settings are correct

---

## 🎁 Pro Tips

1. **Create a Perfect Playlist**:
   - Make a dedicated Jazz playlist
   - Add 50+ songs for variety
   - Make it Public or ensure you're the owner

2. **Test Everything First**:
   - Use Developer Mode (Ctrl+D)
   - Switch between modes to see UI changes
   - Test "Trigger Prayer Time Now" to hear Adhan

3. **For TV Display**:
   - Open in fullscreen (F11)
   - Now Playing card will look AMAZING on big screen
   - Album art rotation is mesmerizing

4. **Remote Control**:
   - Use Spotify app on phone as remote
   - Control volume, skip tracks, etc.
   - Changes reflect on dashboard

---

## 📊 Music Schedule Examples

| Time | Prayer | Music Status | Mode | Reason |
|------|--------|--------------|------|--------|
| 09:30 AM | - | ❌ Stopped | Neutral | Before 10 AM |
| 10:00 AM | - | ✅ Playing | Music | Music hours started |
| 12:15 PM | Dhuhr (12:45) | ❌ Stopped | Prayer | 30min before Dhuhr |
| 12:45 PM | Dhuhr | ❌ Stopped | Prayer | Dhuhr time (Adhan plays) |
| 01:30 PM | - | ✅ Playing | Music | 45min after Dhuhr |
| 03:00 PM | Asr (03:30) | ❌ Stopped | Prayer | 30min before Asr |
| 04:15 PM | - | ✅ Playing | Music | 45min after Asr |

---

## 🔐 Security Notes

- ✅ Never commit `.env.local` to Git (it's in `.gitignore`)
- ✅ Keep Client Secret private
- ✅ Only grant scopes needed (already configured)
- ✅ Tokens stored in browser localStorage (secure)

---

## ✨ You're All Set!

Once configured:
1. Music starts at 10 AM from your Jazz playlist
2. Stops automatically before prayers
3. Resumes automatically after prayers
4. Beautiful UI switches between Music & Prayer modes
5. Developer Mode lets you test everything

**Enjoy your intelligent Islamic dashboard with Spotify! 🎵🕌**
