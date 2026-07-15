import React from 'react';
import { Compass } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { MetricCard } from './MetricCard';

export const PressureCard: React.FC = () => {
  const { currentWeather } = useWeatherStore();

  if (!currentWeather) return null;

  const pressure = currentWeather.main.pressure;
  const standard = 1013;

  let trend = '→ Steady';
  let desc = 'Typical sea level pressure.';
  
  if (pressure > standard + 3) {
    trend = '↑ Rising';
    desc = 'High pressure system, typically brings dry and clear conditions.';
  } else if (pressure < standard - 3) {
    trend = '↓ Falling';
    desc = 'Low pressure system, often associated with clouds, wind, and precipitation.';
  }

  return (
    <MetricCard
      icon={<Compass className="w-4 h-4 text-orange-400" />}
      label="Pressure"
      value={`${pressure} hPa`}
      subValue={`${trend}. ${desc}`}
    />
  );
};
