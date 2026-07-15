import React from 'react';
import { useWeatherStore } from '../../store/weatherStore';
import { HourlyItem } from './HourlyItem';

export const HourlyStrip: React.FC = () => {
  const { forecast, currentWeather, units } = useWeatherStore();

  if (!forecast || forecast.length === 0 || !currentWeather) return null;

  // 5-day / 3-hour forecast returns items every 3 hours.
  // 8 items = 24 hours of hourly data.
  const hourlyData = forecast.slice(0, 8);
  const timezone = currentWeather.timezone;

  return (
    <div className="w-full select-none">
      <h3 className="text-xs uppercase tracking-wider text-white/60 font-semibold mb-2.5 px-1">
        Hourly Forecast (24h)
      </h3>
      {/* Scrollable list with scrollbar hidden */}
      <div className="flex gap-3.5 overflow-x-auto py-2.5 px-1 scrollbar-hide">
        {hourlyData.map((item, index) => (
          <HourlyItem
            key={item.dt}
            item={item}
            timezone={timezone}
            isCurrent={index === 0}
            units={units}
          />
        ))}
      </div>
    </div>
  );
};
