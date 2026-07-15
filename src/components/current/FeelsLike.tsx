import React from 'react';
import { Thermometer } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { formatTemp } from '../../lib/utils';

export const FeelsLike: React.FC = () => {
  const { currentWeather, units } = useWeatherStore();

  if (!currentWeather) return null;

  const temp = currentWeather.main.temp;
  const feelsLike = currentWeather.main.feels_like;
  const diff = feelsLike - temp;

  let advice = 'Similar to the actual temperature.';
  if (diff > 1.5) {
    advice = 'Humidity is making it feel warmer.';
  } else if (diff < -1.5) {
    advice = 'Wind chill is making it feel colder.';
  }

  return (
    <GlassCard className="p-4 flex flex-col justify-between h-full min-h-[140px]">
      <div className="flex items-center gap-2 text-white/70">
        <Thermometer className="w-4.5 h-4.5" />
        <span className="text-xs uppercase tracking-widest font-medium">Feels Like</span>
      </div>
      
      <div className="mt-2">
        <span className="text-2xl font-semibold">{formatTemp(feelsLike, units)}</span>
      </div>

      <div className="mt-2 text-xs text-white/80 border-t border-white/10 pt-2">
        {advice}
      </div>
    </GlassCard>
  );
};
