import React from 'react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { Settings } from 'lucide-react';

const OVERLAYS = [
  { id: 'temp_new', label: 'Temperature' },
  { id: 'wind_new', label: 'Wind Speed' },
  { id: 'precipitation_new', label: 'Precipitation' },
  { id: 'clouds_new', label: 'Clouds' },
  { id: 'pressure_new', label: 'Pressure' },
] as const;

export const MapOverlayControls: React.FC = () => {
  const { mapStore, updateMapStore } = useWeatherStore();
  const { activeOverlay, overlayOpacity } = mapStore;

  const handleOverlayChange = (id: typeof OVERLAYS[number]['id']) => {
    updateMapStore({ activeOverlay: id });
  };

  const handleOpacityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateMapStore({ overlayOpacity: parseFloat(e.target.value) });
  };

  return (
    <GlassCard className="p-4 w-60 shadow-2xl flex flex-col gap-3.5 select-none text-white">
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <Settings className="w-4 h-4 text-sky-400" />
        <span className="text-xs uppercase tracking-widest font-semibold">Map Overlays</span>
      </div>

      {/* Layer Options */}
      <div className="flex flex-col gap-2">
        {OVERLAYS.map((layer) => {
          const isSelected = activeOverlay === layer.id;
          return (
            <label
              key={layer.id}
              className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors duration-200 text-sm ${
                isSelected 
                  ? 'bg-white/15 font-semibold text-white' 
                  : 'hover:bg-white/5 text-white/70'
              }`}
            >
              <input
                type="radio"
                name="map-overlay"
                checked={isSelected}
                onChange={() => handleOverlayChange(layer.id)}
                className="accent-sky-400 cursor-pointer w-4 h-4"
              />
              <span>{layer.label}</span>
            </label>
          );
        })}
      </div>

      {/* Opacity Scrubber */}
      <div className="flex flex-col gap-1 border-t border-white/10 pt-3">
        <div className="flex items-center justify-between text-xs text-white/60">
          <span>Layer Opacity</span>
          <span>{Math.round(overlayOpacity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0.3"
          max="1.0"
          step="0.05"
          value={overlayOpacity}
          onChange={handleOpacityChange}
          className="w-full accent-sky-400 cursor-pointer bg-white/10 h-1.5 rounded-lg border-none"
        />
      </div>
    </GlassCard>
  );
};
