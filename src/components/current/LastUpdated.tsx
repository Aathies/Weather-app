import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { useWeather } from '../../hooks/useWeather';

export const LastUpdated: React.FC = () => {
  const { currentWeather, lastCity, isLoading } = useWeatherStore();
  const { searchCity } = useWeather();
  const [timeAgo, setTimeAgo] = useState('Just now');

  useEffect(() => {
    if (!currentWeather) return;

    const calculateTime = () => {
      // OWM dt is in seconds, system time in milliseconds
      const diffMs = Date.now() - currentWeather.dt * 1000;
      const diffMins = Math.floor(diffMs / 60000);
      
      if (diffMins < 1) {
        setTimeAgo('Just now');
      } else if (diffMins === 1) {
        setTimeAgo('1 minute ago');
      } else {
        setTimeAgo(`${diffMins} minutes ago`);
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 30000); // refresh time ago string every 30s
    return () => clearInterval(interval);
  }, [currentWeather]);

  if (!currentWeather) return null;

  const handleRefresh = () => {
    if (isLoading) return;
    searchCity(lastCity);
  };

  return (
    <div className="flex items-center justify-center gap-2.5 text-xs text-white/60 select-none">
      <span>Updated {timeAgo}</span>
      <button
        onClick={handleRefresh}
        disabled={isLoading}
        className={`p-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all duration-300 ${
          isLoading ? 'animate-spin text-white/40' : ''
        }`}
        title="Refresh weather data"
      >
        <RefreshCw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
