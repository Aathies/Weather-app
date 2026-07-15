import React from 'react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';

export const TemperatureZoneCard: React.FC = () => {
  const { mapStore, updateMapStore } = useWeatherStore();
  const { cityMarkerWeather, temperatureFilter } = mapStore;

  // Initialize categories
  const categories = {
    hot: { label: '🥵 Hot (>35°C)', count: 0, color: 'bg-red-500' },
    warm: { label: '🌡 Warm (25–35°C)', count: 0, color: 'bg-orange-500' },
    mild: { label: '😊 Mild (15–25°C)', count: 0, color: 'bg-green-500' },
    cool: { label: '🧥 Cool (5–15°C)', count: 0, color: 'bg-sky-400' },
    cold: { label: '🥶 Cold (<5°C)', count: 0, color: 'bg-indigo-400' },
  };

  // Group our 30 cities
  const temps = Object.values(cityMarkerWeather);
  const total = temps.length || 1; // avoid divide by zero

  temps.forEach((t) => {
    if (t > 35) categories.hot.count++;
    else if (t >= 25) categories.warm.count++;
    else if (t >= 15) categories.mild.count++;
    else if (t >= 5) categories.cool.count++;
    else categories.cold.count++;
  });

  const handleRowClick = (key: 'all' | 'hot' | 'warm' | 'mild' | 'cool' | 'cold') => {
    // Toggle filter
    const nextFilter = temperatureFilter === key ? 'all' : key;
    updateMapStore({ temperatureFilter: nextFilter });
  };

  return (
    <GlassCard className="p-3.5 text-white w-64 shadow-2xl flex flex-col gap-2.5 select-none text-xs">
      <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
        <span className="font-semibold text-sky-300">Temperature Zones</span>
        <span className="text-[9px] text-white/50">30 Monitored Cities</span>
      </div>

      <div className="flex flex-col gap-2">
        {Object.entries(categories).map(([key, cat]) => {
          const isActive = temperatureFilter === key;
          const percent = (cat.count / total) * 100;

          return (
            <div
              key={key}
              onClick={() => handleRowClick(key as any)}
              className={`flex flex-col gap-1 p-1 rounded-lg cursor-pointer transition-colors duration-200 ${
                isActive ? 'bg-white/15 border border-white/20' : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex justify-between items-center text-[10px] font-semibold">
                <span>{cat.label}</span>
                <span>{cat.count} {cat.count === 1 ? 'city' : 'cities'}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full ${cat.color} transition-all duration-500`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};
