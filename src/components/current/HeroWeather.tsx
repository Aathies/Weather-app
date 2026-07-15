import React, { useEffect, useState } from 'react';
import { format, fromUnixTime } from 'date-fns';
import { useWeatherStore } from '../../store/weatherStore';
import { WeatherIcon } from './WeatherIcon';
import { formatTime, formatTemp } from '../../lib/utils';
import { getTimeOfDay } from '../../lib/weatherTheme';

export const HeroWeather: React.FC = () => {
  const { currentWeather, units } = useWeatherStore();
  const [localTime, setLocalTime] = useState<Date>(new Date());

  useEffect(() => {
    if (!currentWeather) return;

    // Update local clock every minute
    const updateTime = () => {
      const systemNow = new Date();
      // Adjust system time by the target city's timezone offset
      const utcTime = systemNow.getTime() + systemNow.getTimezoneOffset() * 60 * 1000;
      const targetLocalTime = new Date(utcTime + currentWeather.timezone * 1000);
      setLocalTime(targetLocalTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [currentWeather]);

  if (!currentWeather) return null;

  const temp = currentWeather.main.temp;
  const feelsLike = currentWeather.main.feels_like;
  const tempHigh = currentWeather.main.temp_max;
  const tempLow = currentWeather.main.temp_min;
  const condition = currentWeather.weather[0];
  const locationName = [
    currentWeather.name,
    currentWeather.sys.country,
  ]
    .filter(Boolean)
    .join(', ');

  const timeString = format(localTime, "EEEE, dd MMMM · hh:mm a");
  const isNight = getTimeOfDay(
    currentWeather.sys.sunrise,
    currentWeather.sys.sunset,
    currentWeather.dt
  ) === 'night';

  return (
    <div className="flex flex-col items-center justify-center text-center text-white py-6 md:py-10 select-none">
      {/* Animated Custom SVG Icon */}
      <WeatherIcon
        code={condition?.id || 800}
        isNight={isNight}
        size="hero"
        className="drop-shadow-lg animate-drift-slow"
      />

      {/* Temperature */}
      <div className="mt-4 flex items-start justify-center">
        <h1 className="text-[100px] sm:text-[120px] leading-none font-extralight tracking-tighter font-sora select-all drop-shadow-md">
          {Math.round(temp)}
        </h1>
        <span className="text-4xl sm:text-5xl font-light mt-2 opacity-90">
          {units === 'metric' ? '°' : '°'}
        </span>
      </div>

      {/* Feels Like & High/Low */}
      <p className="text-sm sm:text-base font-light opacity-90 mt-2">
        Feels like {formatTemp(feelsLike, units)} · H: {formatTemp(tempHigh, units)} L: {formatTemp(tempLow, units)}
      </p>

      {/* City & Country */}
      <h2 className="text-2xl sm:text-3xl font-light tracking-wide mt-4 drop-shadow-sm font-sora">
        {locationName}
      </h2>

      {/* Condition Text */}
      <p className="text-base sm:text-lg font-normal opacity-85 mt-1 capitalize">
        {condition?.description || 'Clear'}
      </p>

      {/* Live Date / Time */}
      <p className="text-xs sm:text-sm font-light opacity-75 mt-3 tracking-wider">
        {timeString}
      </p>
    </div>
  );
};
