import React, { useEffect } from 'react';
import { useWeatherStore } from '../store/weatherStore';
import { useWeather } from '../hooks/useWeather';
import { useGeolocation } from '../hooks/useGeolocation';
import { SearchBar } from '../components/search/SearchBar';
import { FavoritesBar } from '../components/favorites/FavoritesBar';
import { HeroWeather } from '../components/current/HeroWeather';
import { LastUpdated } from '../components/current/LastUpdated';
import { FeelsLike } from '../components/current/FeelsLike';
import { MetricsGrid } from '../components/metrics/MetricsGrid';
import { HourlyStrip } from '../components/forecast/HourlyStrip';
import { TemperatureChart } from '../components/forecast/TemperatureChart';
import { WeeklyForecast } from '../components/forecast/WeeklyForecast';
import { SunTracker } from '../components/sun/SunTracker';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { HeroSkeleton, HourlySkeleton, DailyRowSkeleton, MetricSkeleton } from '../components/ui/Skeleton';

export const WeatherPage: React.FC = () => {
  const { currentWeather, isLoading, error, lastCity } = useWeatherStore();
  const { searchCity, searchCoords } = useWeather();
  const { getLocation, coords, loading: isLocating, error: geoError } = useGeolocation();

  // Load last queried city, or try browser geolocation if empty
  useEffect(() => {
    if (lastCity) {
      searchCity(lastCity);
    } else {
      getLocation();
    }
  }, []);

  // Update on geo coords capture
  useEffect(() => {
    if (coords) {
      searchCoords(coords.latitude, coords.longitude);
    }
  }, [coords]);

  const handleRetry = () => {
    if (lastCity) searchCity(lastCity);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-4 sm:px-6 md:py-8 flex flex-col gap-5 select-none z-10 relative">
      {/* Search Header */}
      <SearchBar />
      
      {/* Favorites bar */}
      <FavoritesBar />

      {isLoading ? (
        // Loading skeleton screens
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mt-4">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <HeroSkeleton />
          </div>
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <MetricSkeleton key={i} />
              ))}
            </div>
            <HourlySkeleton />
            <DailyRowSkeleton />
          </div>
        </div>
      ) : error ? (
        // Error state display
        <div className="mt-8">
          <ErrorState message={error} onRetry={handleRetry} />
        </div>
      ) : !currentWeather ? (
        // Onboarding empty state
        <div className="mt-8">
          <EmptyState onDetectLocation={getLocation} isLocating={isLocating} />
          {geoError && <p className="text-center text-xs text-white/50 mt-2">{geoError}</p>}
        </div>
      ) : (
        // Active Dashboard content
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mt-2">
          {/* Left Column: Hero Details */}
          <div className="lg:col-span-2 flex flex-col gap-4 justify-between" id="hero-weather-card">
            <HeroWeather />
            <div className="grid grid-cols-2 gap-3.5 mt-2">
              <FeelsLike />
              <div className="flex flex-col justify-end gap-3 pb-3">
                <LastUpdated />
              </div>
            </div>
          </div>

          {/* Right Column: Metrics & Forecasts */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <MetricsGrid />
            <HourlyStrip />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TemperatureChart />
              <WeeklyForecast />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SunTracker />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center text-[10px] text-white/40 mt-10 select-none pb-4">
        Powered by OpenWeatherMap API · Built with React & Tailwind
      </footer>
    </div>
  );
};
