import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useWeatherStore } from '../store/weatherStore';
import { WeatherMap } from '../components/map/WeatherMap';
import { MapOverlayControls } from '../components/map/MapOverlayControls';
import { MapClickPanel } from '../components/map/MapClickPanel';
import { RegionSearchPanel } from '../components/map/RegionSearchPanel';
import { MapLegend } from '../components/map/MapLegend';
import { MapTimeline } from '../components/map/MapTimeline';
import { TemperatureZoneCard } from '../components/map/TemperatureZoneCard';

import L from 'leaflet';

export const MapPage: React.FC = () => {
  const { mapStore } = useWeatherStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mapInstance, setMapInstance] = useState<L.Map | null>(null);

  return (
    <div className="w-full h-[calc(100vh-4rem)] flex relative overflow-hidden bg-slate-950 text-white select-none">
      {/* Region Search Panel Sidebar (Desktop) */}
      <div className="hidden lg:flex w-72 h-full flex-col border-r border-white/10 bg-slate-950/70 p-3 select-none flex-shrink-0 z-20">
        <RegionSearchPanel mapInstance={mapInstance} />
      </div>

      {/* Main Map View Space */}
      <div className="flex-1 h-full relative z-10">
        <WeatherMap onMapReady={setMapInstance} />

        {/* Floating Controls Overlay (Top Right) */}
        <div className="absolute top-4 right-4 z-20 hidden md:block">
          <MapOverlayControls />
        </div>

        {/* Floating Temperature Zone Card (Bottom Left) */}
        <div className="absolute bottom-4 left-4 z-20 hidden md:block">
          <TemperatureZoneCard />
        </div>

        {/* Floating Map Scale Legend (Bottom Right) */}
        <div className="absolute bottom-4 right-4 z-20 hidden md:block">
          <MapLegend />
        </div>

        {/* Floating Timeline Scrubber (Bottom Centered) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-lg hidden sm:block">
          <MapTimeline />
        </div>

        {/* Mobile Sidebar Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="absolute top-4 left-4 z-30 lg:hidden p-3 rounded-full bg-slate-900/90 border border-white/20 text-white shadow-xl hover:bg-slate-800 transition active:scale-95 flex items-center justify-center"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Map Click side drawer panel */}
      <AnimatePresence>
        {mapStore.clickedLocation && <MapClickPanel />}
      </AnimatePresence>

      {/* Mobile Drawer (Region stats and filter lists) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            {/* Drawer */}
            <div className="fixed top-16 left-0 bottom-0 w-80 bg-slate-950 border-r border-white/10 p-4 z-40 lg:hidden flex flex-col gap-4 overflow-y-auto">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="font-bold text-sky-400 font-sora">Region Stats & Filters</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-white/60 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <RegionSearchPanel mapInstance={mapInstance} />
              <MapOverlayControls />
              <TemperatureZoneCard />
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
export default MapPage;
