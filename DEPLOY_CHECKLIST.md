# ✅ Pre-Deployment Checklist

Before deploying to Railway, make sure:

## 1. Files Ready

- [ ] Adhan MP3 file exists at `public/audio/adhan-makkah.mp3`
- [ ] All code changes saved
- [ ] No errors when running `npm run dev`

## 2. Test Production Build Locally

```bash
# Build for production
npm run build

# Start production server
npm start
```

- [ ] Build completes without errors
- [ ] App runs on http://localhost:3000
- [ ] Prayer times load
- [ ] Developer button is HIDDEN (good!)
- [ ] UI looks correct

## 3. Commit Everything to GitHub

```bash
# Check status
git status

# Add all files
git add .

# Make sure Adhan file is included
git add public/audio/adhan-makkah.mp3

# Commit
git commit -m "Ready for Railway deployment"

# Push to GitHub
git push origin main
```

- [ ] All changes committed
- [ ] Adhan file committed
- [ ] Pushed to GitHub
- [ ] Check GitHub repo to verify files are there

## 4. Railway Deployment

Go to: https://railway.app

- [ ] Create account / Login
- [ ] Click "New Project"
- [ ] Select "Deploy from GitHub repo"
- [ ] Choose `ahmadirfanx/adhan-app`
- [ ] Wait for deployment (2-5 min)
- [ ] Check deployment logs (no errors)

## 5. Get Your URL

- [ ] Go to Settings → Domains
- [ ] Click "Generate Domain"
- [ ] Copy your Railway URL
- [ ] Open URL in browser
- [ ] Verify app loads

## 6. Test on Production

Open your Railway URL and check:

- [ ] App loads without errors
- [ ] Prayer times display
- [ ] Hijri date shows
- [ ] Clock updates every second
- [ ] Gradient background animates
- [ ] No developer button (good!)
- [ ] Press F12 → No console errors

## 7. Test Prayer Mode (Manual)

Since developer button is hidden in production, you can still test by checking at actual prayer time OR by adding `?dev=true` to URL temporarily.

**Or just wait for actual prayer time:**
- [ ] App switches to Prayer Mode automatically
- [ ] Adhan plays
- [ ] Shows correct prayer name

## 8. Configure for TV

- [ ] Open Railway URL on TV browser
- [ ] Press F11 for fullscreen
- [ ] Bookmark the URL
- [ ] Set as homepage (optional)
- [ ] Test for a few hours

## 9. Optional: Spotify Setup

If you want Spotify (later):

- [ ] Get Spotify credentials
- [ ] Add environment variables in Railway
- [ ] Update Spotify redirect URI
- [ ] Redeploy

## 10. Monitor

First 24 hours:

- [ ] Check Railway logs for errors
- [ ] Verify prayer times are accurate
- [ ] Test Adhan plays at actual prayer time
- [ ] Monitor Railway usage/credits

---

## Quick Commands

### Local Production Test
```bash
npm run build && npm start
```

### Push to GitHub
```bash
git add .
git commit -m "Deploy to Railway"
git push origin main
```

### View Railway Logs
1. Railway dashboard
2. Click project
3. Click "Deployments"
4. Click "View Logs"

---

## Common Issues

### ❌ Build fails on Railway
**Fix:** Test `npm run build` locally first

### ❌ Adhan doesn't work
**Fix:** Verify file is in GitHub repo
```bash
git ls-files | grep adhan-makkah.mp3
```

### ❌ Prayer times don't load
**Fix:** Check browser console, might be API issue

### ❌ Developer button shows in production
**Fix:** Make sure you're running `npm start` not `npm run dev`

---

## You're Ready When:

✅ Local production build works
✅ All files committed to GitHub
✅ Railway deployment succeeds
✅ Production URL loads
✅ Prayer times display
✅ No console errors

**Then deploy!** 🚀
