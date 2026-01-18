# Deployment Guide

## Deploy to Vercel (Recommended - 5 minutes)

Vercel is the easiest way to deploy your Sakina dashboard with zero configuration.

### Prerequisites
- GitHub account
- Vercel account (free tier available)

### Step-by-Step

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Sakina dashboard"
   git branch -M main
   git remote add origin https://github.com/yourusername/sakina.git
   git push -u origin main
   ```

2. **Add Adhan Audio to Repository**
   - Download your Makkah Adhan MP3
   - Save as `public/audio/adhan-makkah.mp3`
   - Commit and push:
   ```bash
   git add public/audio/adhan-makkah.mp3
   git commit -m "Add Adhan audio"
   git push
   ```

3. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"
   - Wait 2-3 minutes for build to complete

4. **Get Your URL**
   - Vercel provides: `https://your-app.vercel.app`
   - Open this URL on your TV browser
   - Add to bookmarks for easy access

### Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `dashboard.yourdomain.com`)
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic)

## Deploy to Netlify

### Quick Deploy
1. Push code to GitHub (see Vercel steps above)
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

## Deploy to Railway

Railway offers $5 free credit per month (enough for this app).

### Steps
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway auto-detects Next.js
5. Click "Deploy"
6. Railway provides a URL automatically

## Self-Hosted (Local Network)

Perfect for running on a dedicated device at home.

### Option 1: Production Build
```bash
npm run build
npm start
```
This runs on port 3000 by default.

### Option 2: PM2 (Auto-restart)
```bash
# Install PM2
npm install -g pm2

# Build the app
npm run build

# Start with PM2
pm2 start npm --name "sakina" -- start

# Save PM2 configuration
pm2 save

# Setup auto-start on boot
pm2 startup
```

### Option 3: Docker
```dockerfile
# Create Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t sakina .
docker run -p 3000:3000 sakina
```

## Raspberry Pi Setup

Turn a Raspberry Pi into a dedicated dashboard device!

### Requirements
- Raspberry Pi 3 or 4
- Raspberry Pi OS (64-bit recommended)
- 8GB+ SD card

### Installation
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Clone your repository
git clone https://github.com/yourusername/sakina.git
cd sakina

# Install dependencies
npm install

# Build and run
npm run build
npm start
```

### Auto-start on Boot
```bash
# Install PM2
sudo npm install -g pm2

# Start app
pm2 start npm --name "sakina" -- start
pm2 save

# Enable PM2 on boot
pm2 startup systemd
# Run the command it outputs
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u pi --hp /home/pi
```

### Auto-open Browser on Boot
```bash
# Install Chromium
sudo apt install chromium-browser unclutter -y

# Create autostart script
mkdir -p ~/.config/autostart
nano ~/.config/autostart/sakina.desktop
```

Add this content:
```ini
[Desktop Entry]
Type=Application
Name=Sakina Dashboard
Exec=/usr/bin/chromium-browser --kiosk --noerrdialogs --disable-infobars --no-first-run --incognito http://localhost:3000
```

Reboot and Chromium will auto-open in kiosk mode!

## Environment Variables

If you add Spotify integration later:

### Vercel/Netlify
Add in dashboard under "Environment Variables":
```
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=your_client_id
NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET=your_client_secret
```

### Local/Self-Hosted
Create `.env.local`:
```bash
NEXT_PUBLIC_SPOTIFY_CLIENT_ID=your_client_id
NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET=your_client_secret
```

## Performance Tips

### 1. Enable Caching
Already configured in Next.js by default.

### 2. Reduce Bundle Size
The app is already optimized, but you can:
- Remove unused dependencies
- Use dynamic imports for heavy components

### 3. CDN for Assets
Vercel/Netlify automatically use CDN for static files.

## Monitoring

### Check if App is Running
```bash
curl http://localhost:3000
```

### View Logs (PM2)
```bash
pm2 logs sakina
```

### Restart App (PM2)
```bash
pm2 restart sakina
```

## Troubleshooting

### Build Fails
- Check Node.js version: `node -v` (should be 18+)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check for TypeScript errors: `npm run build`

### Can't Access from TV
- Check firewall settings
- Ensure TV and server on same network
- Use Network URL shown in terminal (not localhost)

### Audio Not Playing After Deploy
- Ensure `adhan-makkah.mp3` is committed to Git
- Check file path is correct: `public/audio/adhan-makkah.mp3`
- Verify file size isn't too large (keep under 10MB)

## Updating Your Deployment

### Vercel/Netlify (Git-based)
Just push to GitHub:
```bash
git add .
git commit -m "Update dashboard"
git push
```
Auto-deploys in 2-3 minutes!

### Self-Hosted
```bash
git pull
npm install
npm run build
pm2 restart sakina
```

## Backup & Recovery

### Backup Settings
User settings are stored in browser localStorage.
To backup:
1. Open browser console (F12)
2. Run: `localStorage.getItem('sakina-settings')`
3. Copy the output

To restore:
1. Open browser console
2. Run: `localStorage.setItem('sakina-settings', 'YOUR_COPIED_DATA')`

### Backup Code
Your Git repository is your backup!
Keep it private if it contains personal settings.

## Cost Estimates

- **Vercel (Hobby)**: Free forever for personal use
- **Netlify**: Free tier with 100GB bandwidth/month
- **Railway**: $5/month (free $5 credit)
- **Self-Hosted**: Electricity cost only (~$5-10/year for Raspberry Pi)

## Security Notes

- App runs entirely client-side (no sensitive data on server)
- Prayer times fetched from public API
- Music streams from public sources
- Settings stored locally in browser
- No database or authentication needed

Safe to expose on local network only.
For public access, consider adding basic auth.

---

Need help? Check the [README](README.md) or [Quick Start Guide](QUICKSTART.md)!
