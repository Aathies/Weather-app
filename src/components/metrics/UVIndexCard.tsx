import React from 'react';
import { Sun } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';

export const UVIndexCard: React.FC = () => {
  const { currentWeather } = useWeatherStore();

  if (!currentWeather) return null;

  // Approximate UV Index based on Latitude, Cloud Cover, and Time of Day
  const calculateUV = (): number => {
    const lat = currentWeather.coord.lat;
    const clouds = currentWeather.clouds.all;
    
    // Get local hour
    const systemNow = new Date();
    const utcTime = systemNow.getTime() + systemNow.getTimezoneOffset() * 60 * 1000;
    const localTime = new Date(utcTime + currentWeather.timezone * 1000);
    const hour = localTime.getHours() + localTime.getMinutes() / 60;

    // UV is 0 at night (before sunrise / after sunset)
    if (hour < 6 || hour > 18) return 0;

    // Peak UV based on latitude proximity to equator
    const maxUV = Math.max(2, 12 - Math.abs(lat) / 8);
    // Solar noon factor (peaks at 12 PM)
    const timeFactor = Math.max(0, Math.cos(((hour - 12) * Math.PI) / 12));
    // Clouds block UV (up to 70% reduction)
    const cloudsFactor = 1 - (clouds / 100) * 0.7;

    return Math.min(12, Math.round(maxUV * timeFactor * cloudsFactor * 10) / 10);
  };

  const uv = calculateUV();

  let category = 'Low';
  let color = 'bg-green-500';
  let desc = 'No protection needed.';

  if (uv >= 11) {
    category = 'Extreme';
    color = 'bg-violet-600';
    desc = 'Avoid sun exposure. Shirt, sunscreen, hat are essential.';
  } else if (uv >= 8) {
    category = 'Very High';
    color = 'bg-red-500';
    desc = 'Extra protection required. Minimize midday sun exposure.';
  } else if (uv >= 6) {
    category = 'High';
    color = 'bg-orange-500';
    desc = 'Protection required. Seek shade during midday hours.';
  } else if (uv >= 3) {
    category = 'Moderate';
    color = 'bg-yellow-400 text-slate-900';
    desc = 'Take precautions. Apply SPF 15+ sunscreen and wear a hat.';
  }

  // Calculate percentage for position indicator dot
  const percent = Math.min(100, (uv / 12) * 100);

  return (
    <GlassCard className="p-4 flex flex-col justify-between h-full min-h-[140px]">
      <div className="flex items-center gap-2 text-white/60">
        <Sun className="w-4 h-4 text-yellow-400" />
        <span className="text-xs uppercase tracking-widest font-semibold">UV Index</span>
      </div>

      <div className="mt-2 flex flex-col gap-1.5">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold">{uv}</span>
          <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${color}`}>
            {category}
          </span>
        </div>

        {/* Gradient UV Index Scale Bar */}
        <div className="relative w-full h-2 rounded-full bg-gradient-to-r from-green-500 via-yellow-400 via-orange-500 via-red-500 to-violet-600 mt-1">
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border border-slate-900 shadow-md transition-all duration-300"
            style={{ left: `calc(${percent}% - 7px)` }}
          />
        </div>
      </div>

      <div className="mt-2 text-xs text-white/80 border-t border-white/10 pt-2 leading-relaxed">
        {desc}
      </div>
    </GlassCard>
  );
};
