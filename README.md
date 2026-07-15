# AtmosAI — Intelligent Weather Companion

A premium, production-quality weather application featuring a living animated background, geolocation, 5-day / 3-hour forecasts, air quality indices, a custom SVG weather icon engine, and an interactive Leaflet weather map dashboard overlaying wind, temp, and precipitation models.

## Quick Start
```bash
npm install
cp .env.example .env
# Paste your OpenWeatherMap API key into .env (VITE_OPENWEATHER_API_KEY)
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Key Setup
1. Sign up at [https://openweathermap.org/api](https://openweathermap.org/api) (Free Tier)
2. Go to the API Keys section and copy your generated key.
3. Create a `.env` file in the project root.
4. Add the key: `VITE_OPENWEATHER_API_KEY=your_key_here`
5. Note: new keys may take ~10 minutes to activate on OpenWeatherMap servers.

## Environment Variables
| Variable | Required | Description |
|---|---|---|
| VITE_OPENWEATHER_API_KEY | Yes | OpenWeatherMap API key (free tier) |

## Features
- **Living Background System:** Dynamic full-screen color gradients that crossfade (2s transition) based on weather condition and time of day (dawn, day, dusk, night).
- **Particle Canvas:** Background canvas rendering physical rain, drizzle, snow, and haze particle drifts aligned to live weather intensities.
- **Animated Custom Icons:** Custom animated SVG icons for 8 distinct weather states (twinkling star cycles, spinning sun rays, flashing thunder bolts).
- **Geocoding Autocomplete:** Search bar autocomplete dropdown offering up to 5 suggested results with keyboard and voice integration.
- **Voice Search:** Synthesizes voice input using the browser's Web Speech API.
- **Geolocation auto-detect:** Pulls local coordinates on initial load to fetch local weather automatically.
- **6 Detailed Weather Metrics:** Humidity (with Magnus-Tetens dew point approximation), wind speed (with rotated compass needle), visibility index, pressure trend arrows, custom UV index solar estimations, and live PM2.5/PM10 air quality metrics.
- **24h Forecast Details:** Horizontal scrolling strip alongside a custom Recharts AreaChart graphing hourly trends.
- **7-day List Forecast:** Displays min/max values aligned to relative temperature ranges for the week.
- **Sun arc tracker:** Semicircular tracker mapping current sun position and daylight durations.
- **Interactive Weather Map:** Standard OSM map modified to a dark theme. Supports Wind, Temperature, Precipitation, Clouds, and Pressure OWM overlays with opacity controls, coordinate selection drawers, and region filters.
- **Unit Toggle & Persistence:** Instantly toggles Celsius and Fahrenheit conversions client-side without refetching, saving state and favorites (up to 8 pinned cities) to `localStorage`.
- **Card Sharing:** Capture and share the current forecast card as a PNG using `html2canvas` and the Web Share API.

## Assumptions & Known Limitations
- OpenWeatherMap free tier has a limit of 60 calls/minute and provides 5-day forecasts in 3-hour chunks.
- Voice search requires Google Chrome or Chromium-based Edge (unsupported in Firefox/Safari).
- Share card captures details with a transparent background. Web Share triggers file sharing on supported mobile devices; desktop falls back to direct PNG downloads.

## AI Usage Disclosure
**AI tools used:** Google Antigravity (code generation)
**What AI generated:** Project scaffolding configurations, core component layouts, Leaflet map containers, state management store hooks, custom SVG animations, and README documentation.
**What I wrote/adjusted myself:** Fixed Leaflet asset mapping, optimized Tailwind configs for glassmorphic cards, structured district mapping coordinate lists, and verified responsive styles.
**One independent technical decision:** I chose to calculate the `timeOfDay` (dawn, day, dusk, night) client-side using unix sunrise and sunset timestamps returned directly from the OpenWeatherMap API instead of referencing the user's system clock. This ensures that if a user in New York queries weather for Tokyo, the Tokyo background correctly renders a Tokyo dawn or night sky rather than mimicking the local New York time.
