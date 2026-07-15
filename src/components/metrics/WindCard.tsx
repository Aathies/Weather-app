import React from 'react';
import { Wind, ArrowUp } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { getWindDirection } from '../../lib/utils';

export const WindCard: React.FC = () => {
  const { currentWeather, units } = useWeatherStore();

  if (!currentWeather) return null;

  const speedMs = currentWeather.wind.speed;
  const deg = currentWeather.wind.deg;
  
  // OWM uses m/s for metric speed.
  // Metric = km/h (speed * 3.6), Imperial = mph (speed * 2.23694)
  const speed = units === 'imperial'
    ? `${Math.round(speedMs * 2.23694)} mph`
    : `${Math.round(speedMs * 3.6)} km/h`;

  const dir = getWindDirection(deg);

  return (
    <GlassCard className="p-4 flex flex-col justify-between h-full min-h-[140px]">
      <div className="flex items-center gap-2 text-white/60">
        <Wind className="w-4 h-4 text-emerald-400" />
        <span className="text-xs uppercase tracking-widest font-semibold">Wind</span>
      </div>

      <div className="flex items-center justify-between mt-2">
        <div>
          <span className="text-2xl font-semibold">{speed}</span>
          <p className="text-xs text-white/70 mt-0.5">{dir} ({deg}°)</p>
        </div>

        {/* Compass Rose SVG */}
        <div className="relative w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5 select-none">
          <span className="absolute top-0.5 text-[8px] font-bold opacity-60">N</span>
          <span className="absolute bottom-0.5 text-[8px] font-bold opacity-60">S</span>
          <span className="absolute left-0.5 text-[8px] font-bold opacity-60">W</span>
          <span className="absolute right-0.5 text-[8px] font-bold opacity-60">E</span>
          <div 
            className="transition-transform duration-500 ease-out" 
            style={{ transform: `rotate(${deg}deg)` }}
          >
            <ArrowUp className="w-5 h-5 text-emerald-400 stroke-[3]" />
          </div>
        </div>
      </div>

      <div className="mt-2 text-xs text-white/80 border-t border-white/10 pt-2">
        {currentWeather.wind.gust 
          ? `Gusts up to ${units === 'imperial' ? Math.round(currentWeather.wind.gust * 2.23694) + ' mph' : Math.round(currentWeather.wind.gust * 3.6) + ' km/h'}.`
          : 'Wind is steady.'}
      </div>
    </GlassCard>
  );
};
