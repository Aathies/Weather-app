import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WeatherBackground } from './components/background/WeatherBackground';
import { AppNav } from './components/nav/AppNav';
import { WeatherPage } from './pages/WeatherPage';
import { MapPage } from './pages/MapPage';
import { Toaster } from './components/ui/Toast';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Render WeatherBackground only on the weather forecast route */}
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

        {/* Map Dashboard route has no dynamic gradient background underlay */}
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

        {/* Redirect empty paths to standard weather layout */}
        <Route path="/" element={<Navigate to="/weather" replace />} />
        <Route path="*" element={<Navigate to="/weather" replace />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
