# 🧪 How to Test Developer Mode & Adhan

## ✅ Your App is Running

**URL**: http://localhost:3002

---

## 🎯 How to Open Developer Mode

### Method 1: Keyboard Shortcut (Recommended)
Press **⌘+D** (Command+D on Mac)

### Method 2: Click the Corner
Move your mouse to the **bottom-left corner** of the screen
- You'll see a small circle appear when you hover
- Click it to open Developer Mode

---

## 🔊 How to Test the Adhan

1. **Open Developer Mode** (⌘+D or click bottom-left)
2. Look for **"Quick Actions"** section
3. Click the button: **"🔊 Test Adhan Audio Now"**
4. The Adhan should play immediately!

**If you get an error:**
- Make sure the file exists: `/Users/ahamdirfan/Desktop/Dev/Sakina/public/audio/adhan-makkah.mp3`
- Check it's named exactly: `adhan-makkah.mp3`

---

## 🎨 Testing Different UI Modes

In the Developer Mode panel, click these buttons:

### 1. Music Mode
Click **"Music Mode"** button
- See the "Now Playing" UI
- Shows album art & music controls
- Smaller clock at top

### 2. Prayer Mode
Click **"Prayer Mode"** button
- See the HUGE Arabic prayer name
- Clock moves to corner
- Prayer-focused design

### 3. Neutral Mode
Click **"Neutral Mode"** button
- Default beautiful UI
- Big gradient clock
- Next prayer card

---

## 🐛 Why Multiple Ports?

You asked about ports 3001 and 3002:

- **Port 3000**: Being used by another process (ID: 71675)
- **Port 3001**: Was from an earlier server run
- **Port 3002**: Your current active server ✅

**Use this one**: **http://localhost:3002**

To kill old servers:
```bash
# Find what's on port 3000
lsof -i :3000

# Kill it if needed
kill -9 [process_id]
```

---

## 🎹 Keyboard Shortcuts Reference

| Mac | Windows | Action |
|-----|---------|--------|
| **⌘+D** | Ctrl+D | Open Developer Mode |
| **F11** | F11 | Fullscreen (for TV) |
| **⌘+R** | Ctrl+R | Reload page |

---

## ✨ Quick Test Steps

1. ✅ Open: http://localhost:3002
2. ✅ Press: **⌘+D** (Command+D)
3. ✅ Developer panel slides in from left
4. ✅ Click: **"🔊 Test Adhan Audio Now"**
5. ✅ Hear the Adhan play!
6. ✅ Try switching modes
7. ✅ Close panel with X or click outside

---

## 📍 What You Should See

### When Panel Opens:
- Dark panel from left side
- Shows "Current Mode"
- Shows "Music Schedule" status
- Test Modes buttons
- Quick Actions buttons

### When You Click Test Adhan:
- Adhan MP3 plays immediately
- No need to wait for prayer time!

---

## 💡 Pro Tips

1. **Can't find the corner button?**
   - Just use ⌘+D keyboard shortcut instead

2. **Want to close Developer Mode?**
   - Click the X button
   - Or click anywhere outside the panel
   - Or press Escape

3. **Testing at actual prayer time?**
   - The app will auto-play Adhan
   - Music will auto-pause
   - UI will switch to Prayer Mode

---

## 🆘 Troubleshooting

### ⌘+D doesn't work
- Make sure the browser window is focused
- Try clicking on the page first, then press ⌘+D
- Or just click the bottom-left corner instead

### Corner button doesn't appear
- Hover slowly in the bottom-left
- Look for a small circle that appears
- It should light up with a coral color

### Page shows error
- Refresh the page (⌘+R)
- Check the browser console (F12)

---

**Ready to test?**

Open http://localhost:3002 and press **⌘+D** right now! 🚀
