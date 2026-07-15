import React from 'react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';

export const MapLegend: React.FC = () => {
  const { mapStore } = useWeatherStore();
  const { activeOverlay } = mapStore;

  const getLegendConfig = () => {
    switch (activeOverlay) {
      case 'temp_new':
        return {
          title: 'Temperature',
          gradient: 'from-indigo-500 via-sky-400 via-green-400 via-yellow-400 to-red-500',
          labels: ['-30°C', '0°C', '15°C', '25°C', '40°C'],
        };
      case 'wind_new':
        return {
          title: 'Wind Speed',
          gradient: 'from-white via-cyan-300 via-blue-500 via-purple-500 to-pink-500',
          labels: ['0', '20 km/h', '50 km/h', '80 km/h', '100+'],
        };
      case 'precipitation_new':
        return {
          title: 'Precipitation',
          gradient: 'from-transparent via-sky-300 via-blue-500 to-blue-900',
          labels: ['0 mm', '2 mm', '5 mm', '10 mm', '20+ mm'],
        };
      case 'clouds_new':
        return {
          title: 'Cloud Cover',
          gradient: 'from-transparent via-slate-400 to-white',
          labels: ['0%', '30%', '50%', '80%', '100%'],
        };
      case 'pressure_new':
        return {
          title: 'Pressure',
          gradient: 'from-purple-600 via-blue-500 via-green-500 via-yellow-400 to-red-500',
          labels: ['950 hPa', '980 hPa', '1013 hPa', '1030 hPa', '1050 hPa'],
        };
      default:
        return null;
    }
  };

  const config = getLegendConfig();
  if (!config) return null;

  return (
    <GlassCard className="p-3 text-white w-64 shadow-2xl flex flex-col gap-1.5 select-none">
      <span className="text-[10px] uppercase tracking-widest font-semibold opacity-60">
        {config.title} Scale
      </span>
      {/* Legend gradient bar */}
      <div className={`w-full h-2 rounded-full bg-gradient-to-r ${config.gradient}`} />
      
      {/* Alignment labels */}
      <div className="flex justify-between text-[9px] text-white/70 font-semibold px-0.5">
        {config.labels.map((lbl, idx) => (
          <span key={idx}>{lbl}</span>
        ))}
      </div>
    </GlassCard>
  );
};
