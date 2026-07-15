import React from 'react';
import { Droplets } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { MetricCard } from './MetricCard';
import { celsiusToFahrenheit } from '../../lib/utils';

export const HumidityCard: React.FC = () => {
  const { currentWeather, units } = useWeatherStore();

  if (!currentWeather) return null;

  const humidity = currentWeather.main.humidity;
  const temp = currentWeather.main.temp;

  // Dew point approximation: Td = T - ((100 - RH)/5)
  const dewPointC = temp - (100 - humidity) / 5;
  const dewPointDisplay = units === 'imperial' 
    ? `${celsiusToFahrenheit(dewPointC)}°F`
    : `${Math.round(dewPointC)}°C`;

  let comfort = 'Comfortable';
  if (humidity > 70) {
    comfort = 'Very Humid';
  } else if (humidity > 55) {
    comfort = 'Humid';
  } else if (humidity < 35) {
    comfort = 'Dry';
  }

  return (
    <MetricCard
      icon={<Droplets className="w-4 h-4 text-sky-400" />}
      label="Humidity"
      value={`${humidity}%`}
      subValue={`The dew point is ${dewPointDisplay}. Comfort: ${comfort}.`}
    />
  );
};
