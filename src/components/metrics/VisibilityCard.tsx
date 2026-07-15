import React from 'react';
import { Eye } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { MetricCard } from './MetricCard';

export const VisibilityCard: React.FC = () => {
  const { currentWeather, units } = useWeatherStore();

  if (!currentWeather) return null;

  const visMeters = currentWeather.visibility;

  // Metric = km, Imperial = miles
  const value = units === 'imperial'
    ? `${(visMeters / 1609.34).toFixed(1)} miles`
    : `${(visMeters / 1000).toFixed(1)} km`;

  let desc = 'Clear';
  if (visMeters < 1000) {
    desc = 'Dense fog';
  } else if (visMeters < 4000) {
    desc = 'Haze or mist';
  } else if (visMeters < 9000) {
    desc = 'Moderate haze';
  }

  return (
    <MetricCard
      icon={<Eye className="w-4 h-4 text-purple-400" />}
      label="Visibility"
      value={value}
      subValue={`Visually classified as: ${desc}.`}
    />
  );
};
