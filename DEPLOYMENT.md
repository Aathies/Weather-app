# AtmosAI — Production Deployment Guide

## Environment Variables

> **⚠️ Never hardcode your API key.** The `.env` file is listed in `.gitignore` and will never be committed to the repository. Your key stays local only.

Your OpenWeatherMap API key must be provided as a **platform environment variable** on whichever host you deploy to.

| Variable Name              | Description                           |
|---------------------------|---------------------------------------|
| `VITE_OPENWEATHER_API_KEY` | Your OpenWeatherMap API key (free tier works) |

---

## Deploy to Vercel (Recommended)

### Step 1 — Push your code to GitHub
```bash
# If not already set up:
git remote add origin https://github.com/YOUR_USERNAME/atmosai-weather-companion.git
git branch -M main
git push -u origin main
```

### Step 2 — Import into Vercel
1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Click **Import Git Repository** and select your `atmosai-weather-companion` repo
3. Framework preset: **Vite** (auto-detected)
4. Root directory: **./** (leave as is)

### Step 3 — Set the API Key Environment Variable
1. Before clicking **Deploy**, open the **Environment Variables** section
2. Add:
   - **Name:** `VITE_OPENWEATHER_API_KEY`
   - **Value:** your actual key (e.g. `40dfaace1dcf...`)
   - **Environments:** ✅ Production  ✅ Preview  ✅ Development
3. Click **Add**

### Step 4 — Deploy
Click **Deploy**. Vercel will:
- Run `npm run build` automatically
- Serve `dist/` as static files
- Apply the rewrite rules from `vercel.json` so `/weather` and `/map` don't 404 on refresh

### Step 5 — Your Live URL
After ~30 seconds you'll get a URL like:
```
https://atmosai-weather-companion.vercel.app
```

---

## Deploy to Netlify (Alternative)

### Step 1 — Create `netlify.toml` in project root
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Step 2 — Set Environment Variable on Netlify
1. Go to [netlify.com](https://netlify.com) → **New site** → **Import from Git**
2. Select your GitHub repo
3. Under **Site settings → Environment variables** → **Add a variable**:
   - Key: `VITE_OPENWEATHER_API_KEY`
   - Value: your key
4. Click **Deploy site**

---

## Local Development

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/atmosai-weather-companion.git
cd atmosai-weather-companion

# 2. Install dependencies
npm install

# 3. Create your local environment file (never committed)
cp .env.example .env
# Then edit .env and paste your key:
# VITE_OPENWEATHER_API_KEY=your_key_here

# 4. Start dev server
npm run dev
# → http://localhost:5173/weather
```

---

## Build Verification

```bash
npm run build
```

Expected output (with code-splitting):
```
dist/assets/vendor-react-[hash].js     ~140 kB
dist/assets/vendor-motion-[hash].js    ~100 kB
dist/assets/vendor-recharts-[hash].js  ~200 kB
dist/assets/vendor-leaflet-[hash].js   ~200 kB
dist/assets/index-[hash].js            ~250 kB  ← app code only
dist/assets/index-[hash].css            ~47 kB
✓ built successfully
```

The 1.18 MB single bundle is now split into **parallel smaller chunks** — browsers load only what each route needs.
