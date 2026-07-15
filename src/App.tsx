import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WeatherBackground } from './components/background/WeatherBackground';
import { AppNav } from './components/nav/AppNav';
import { Toaster } from './components/ui/Toast';

// ── Lazy-load heavy route pages to split the bundle ──────────────────────────
// WeatherPage: ~400 kB (Recharts, Framer Motion, canvas particles)
const WeatherPage = lazy(() =>
  import('./pages/WeatherPage').then((m) => ({ default: m.WeatherPage }))
);

// MapPage: ~600 kB (Leaflet + react-leaflet tiles)
const MapPage = lazy(() =>
  import('./pages/MapPage').then((m) => ({ default: m.MapPage }))
);

// ── Skeleton shown while the route chunk is downloading ───────────────────────
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
      <div className="flex flex-col items-center gap-4 text-white/60">
        <svg
          className="w-10 h-10 animate-spin text-sky-400"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
        <span className="text-sm font-medium tracking-wide">Loading…</span>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Weather forecast route — loads WeatherPage chunk */}
          <Route
            path="/weather"
            element={
              <>
                <WeatherBackground />
                <div className="relative min-h-screen flex flex-col">
                  <AppNav />
                  <main className="flex-grow">
                    <WeatherPage />
                  </main>
                </div>
              </>
            }
          />

          {/* Map dashboard route — loads MapPage + Leaflet chunk */}
          <Route
            path="/map"
            element={
              <div className="relative h-screen flex flex-col bg-slate-950 overflow-hidden">
                <AppNav />
                <main className="flex-grow">
                  <MapPage />
                </main>
              </div>
            }
          />

          {/* Catch-all → redirect to weather */}
          <Route path="/" element={<Navigate to="/weather" replace />} />
          <Route path="*" element={<Navigate to="/weather" replace />} />
        </Routes>
      </Suspense>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
