# 🚀 Deploy Sakina to Railway

## Prerequisites

✅ Your GitHub repo: https://github.com/ahmadirfanx/adhan-app.git
✅ Railway account (free tier available)
✅ Adhan MP3 file in `public/audio/adhan-makkah.mp3`

---

## Step 1: Push Your Code to GitHub

Make sure all your latest changes are on GitHub:

```bash
cd /Users/ahamdirfan/Desktop/Dev/Sakina

# Check what files are changed
git status

# Add all files
git add .

# Commit
git commit -m "Ready for Railway deployment"

# Push to GitHub
git push origin main
```

**Important:** Make sure your Adhan file is committed:
```bash
git add public/audio/adhan-makkah.mp3
git commit -m "Add Adhan audio file"
git push
```

---

## Step 2: Deploy to Railway

### 2.1 Go to Railway

Visit: https://railway.app

Click **"Start a New Project"** or **"New Project"**

### 2.2 Deploy from GitHub

1. Click **"Deploy from GitHub repo"**
2. Authorize Railway to access your GitHub
3. Select: **`ahmadirfanx/adhan-app`**
4. Click **"Deploy Now"**

Railway will automatically:
- ✅ Detect it's a Next.js app
- ✅ Install dependencies (`npm install`)
- ✅ Build the app (`npm run build`)
- ✅ Start the server (`npm start`)

### 2.3 Wait for Deployment

Watch the deployment logs. You'll see:
```
Installing dependencies...
Building Next.js app...
Deployment successful!
```

This takes **2-5 minutes** on first deploy.

---

## Step 3: Get Your URL

Once deployed:

1. Railway will show: **"Deployment successful"**
2. Click on your project
3. Click **"Settings"** tab
4. Scroll to **"Domains"**
5. Click **"Generate Domain"**

Railway will give you a URL like:
```
https://adhan-app-production.up.railway.app
```

**That's your live URL!** 🎉

Open it in your browser to see your dashboard live!

---

## Step 4: Configure Environment Variables (Optional - For Spotify)

If you want to add Spotify later:

1. In Railway project, go to **"Variables"** tab
2. Click **"New Variable"**
3. Add these (one at a time):

```
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=your_client_id
NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET=your_client_secret
NEXT_PUBLIC_SPOTIFY_JAZZ_PLAYLIST_ID=your_playlist_id
NEXT_PUBLIC_SPOTIFY_REDIRECT_URI=https://your-railway-url.up.railway.app/callback
```

4. Click **"Deploy"** to restart with new variables

---

## Step 5: Update Spotify Redirect URI (If Using Spotify)

If you set up Spotify:

1. Go to: https://developer.spotify.com/dashboard
2. Open your Sakina app
3. Click **"Edit Settings"**
4. Add your Railway URL to **Redirect URIs**:
   ```
   https://your-railway-url.up.railway.app/callback
   ```
5. Click **"Save"**

---

## Important Notes

### ✅ What's Included in Free Tier:
- $5 free credit per month
- Enough for a small personal dashboard
- Auto-deploys on git push

### ⚠️ Developer Mode:
- Developer button (bottom-left) **will NOT show** on Railway
- It only appears when running `npm run dev` locally
- Production build hides all developer features

### 🔄 Auto-Deploy:
Every time you push to GitHub, Railway auto-deploys!

```bash
# Make changes locally
git add .
git commit -m "Update dashboard"
git push

# Railway automatically deploys! ✨
```

---

## Troubleshooting

### Build Fails
**Check Railway logs:**
1. Click on deployment
2. Click "View Logs"
3. Look for errors

**Common fixes:**
```bash
# Locally test production build
npm run build
npm start

# If it works locally, push to GitHub
git push
```

### Adhan Doesn't Play
**Check file is in repo:**
```bash
git ls-files | grep adhan
# Should show: public/audio/adhan-makkah.mp3
```

If missing:
```bash
git add public/audio/adhan-makkah.mp3
git commit -m "Add Adhan file"
git push
```

### Prayer Times Don't Load
- Check browser console (F12)
- Verify internet connection
- API might be temporarily down

### Can't Access Railway URL
- Wait a few minutes after deployment
- Check Railway dashboard for errors
- Try incognito/private browsing

---

## Monitoring Your App

### View Logs
1. Go to Railway dashboard
2. Click your project
3. Click **"Deployments"**
4. Click latest deployment
5. Click **"View Logs"**

You'll see:
- Server starting
- Page requests
- Any errors

### Check Usage
1. Railway dashboard
2. Click **"Usage"**
3. See:
   - Requests per day
   - Bandwidth used
   - Credit remaining

---

## Updating Your App

Whenever you make changes:

```bash
# 1. Make changes to your code
# 2. Test locally
npm run dev

# 3. Commit and push
git add .
git commit -m "Describe your changes"
git push

# 4. Railway auto-deploys! ✨
# No manual steps needed!
```

---

## Production Checklist

Before going live:

- [ ] Adhan file committed to repo
- [ ] Prayer times load correctly
- [ ] Location settings are correct (Abu Dhabi)
- [ ] Adhan plays at correct volume
- [ ] All 5 prayer times show
- [ ] Hijri date displays
- [ ] UI looks good in fullscreen
- [ ] No console errors

---

## Opening on TV

Once deployed:

1. **Get your Railway URL**
   ```
   https://adhan-app-production.up.railway.app
   ```

2. **Open on TV browser**
   - Chrome browser recommended
   - Enter your Railway URL
   - Press F11 for fullscreen

3. **Bookmark it**
   - Save as favorite
   - Set as homepage (optional)

4. **Auto-start (optional)**
   - Configure TV/computer to open browser on startup
   - Set homepage to your Railway URL

---

## Cost Estimate

**Railway Free Tier:**
- $5 credit per month
- Should be enough for personal use
- ~500 hours of runtime
- That's **20+ days** of continuous running

**If you need more:**
- Hobby plan: $5/month (500 hours included)
- Pro plan: $20/month (unlimited)

**For this dashboard:**
- Free tier should be sufficient
- Monitor usage in Railway dashboard

---

## Quick Deploy Checklist

1. [ ] Push code to GitHub (including Adhan MP3)
2. [ ] Go to railway.app
3. [ ] Click "Deploy from GitHub repo"
4. [ ] Select `ahmadirfanx/adhan-app`
5. [ ] Wait for deployment (2-5 min)
6. [ ] Generate domain
7. [ ] Copy URL
8. [ ] Open on TV browser
9. [ ] Press F11 for fullscreen
10. [ ] Enjoy! 🎉

---

## Need Help?

- **Railway Docs**: https://docs.railway.app
- **Railway Discord**: https://discord.gg/railway
- **Next.js Deployment**: https://nextjs.org/docs/deployment

---

## Your URLs

**GitHub Repo:**
```
https://github.com/ahmadirfanx/adhan-app.git
```

**Railway Project:**
```
https://railway.app/project/your-project-id
```

**Live URL (after deployment):**
```
https://adhan-app-production.up.railway.app
(Railway will generate this for you)
```

---

**Ready to deploy?** Go to https://railway.app and click "New Project"! 🚀
