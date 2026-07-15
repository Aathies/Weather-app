import React from 'react';
import { Wind } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { getAQILabel } from '../../lib/utils';

export const AirQualityCard: React.FC = () => {
  const { airQuality } = useWeatherStore();

  if (!airQuality || !airQuality.list || airQuality.list.length === 0) return null;

  const aqiVal = airQuality.list[0].main.aqi;
  const { label, color, note } = getAQILabel(aqiVal);
  
  // Extra components (PM2.5, PM10)
  const components = airQuality.list[0].components;

  return (
    <GlassCard className="p-4 flex flex-col justify-between h-full min-h-[140px]">
      <div className="flex items-center gap-2 text-white/60">
        <Wind className="w-4 h-4 text-emerald-400" />
        <span className="text-xs uppercase tracking-widest font-semibold">Air Quality</span>
      </div>

      <div className="mt-2 flex flex-col gap-1">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold">{aqiVal}</span>
          <span className={`text-xs px-2 py-0.5 rounded font-bold ${color}`}>
            {label}
          </span>
        </div>
        
        <div className="flex gap-4 text-[10px] text-white/70 mt-1">
          <span>PM<sub>2.5</sub>: {components.pm2_5.toFixed(1)} μg/m³</span>
          <span>PM<sub>10</sub>: {components.pm10.toFixed(1)} μg/m³</span>
        </div>
      </div>

      <div className="mt-2 text-xs text-white/80 border-t border-white/10 pt-2 line-clamp-2 leading-relaxed">
        {note}
      </div>
    </GlassCard>
  );
};
