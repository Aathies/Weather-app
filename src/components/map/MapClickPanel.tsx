import React from 'react';
import { motion } from 'framer-motion';
import { X, Heart, Eye, Droplets, Wind, Compass, Calendar, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { WeatherIcon } from '../current/WeatherIcon';
import { formatTemp } from '../../lib/utils';
import { toast } from 'sonner';

export const MapClickPanel: React.FC = () => {
  const { mapStore, updateMapStore, addFavorite, favorites, units } = useWeatherStore();
  const { clickedLocation, clickedWeather, clickedWeatherLoading } = mapStore;
  const navigate = useNavigate();

  if (!clickedLocation) return null;

  const handleClose = () => {
    updateMapStore({ clickedLocation: null, clickedWeather: null });
  };

  const handleSaveFavorite = () => {
    if (clickedWeather) {
      if (favorites.length >= 8) {
        toast.warning('Favorites full — remove a city first');
        return;
      }
      addFavorite(clickedWeather.name);
      toast.success(`${clickedWeather.name} saved to favorites`);
    }
  };

  const handleViewForecast = () => {
    if (clickedWeather) {
      useWeatherStore.getState().setLastCity(clickedWeather.name);
      navigate('/weather');
    }
  };

  return (
    <motion.div
      initial={{ x: 320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 320, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute top-16 right-0 bottom-0 w-80 bg-slate-950/85 border-l border-white/10 backdrop-blur-lg z-30 flex flex-col overflow-y-auto text-white"
    >
      {/* Panel Header */}
      <div className="flex justify-between items-center p-4 border-b border-white/10">
        <div className="text-left">
          <span className="text-[10px] uppercase tracking-wider text-white/50">Location Coords</span>
          <p className="text-xs font-semibold text-white/80">
            {clickedLocation.lat.toFixed(4)}°, {clickedLocation.lon.toFixed(4)}°
          </p>
        </div>
        <button onClick={handleClose} className="p-1 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition">
          <X className="w-5 h-5" />
        </button>
      </div>

      {clickedWeatherLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-full border-4 border-t-sky-400 border-white/20 animate-spin" />
          <span className="text-xs text-white/60">Fetching weather data...</span>
        </div>
      ) : clickedWeather ? (
        <div className="flex-1 flex flex-col p-5 gap-5">
          {/* Main Weather details */}
          <div className="flex flex-col items-center text-center gap-1.5 py-4 border-b border-white/5">
            <WeatherIcon code={clickedWeather.weather[0]?.id || 800} size="lg" />
            <h3 className="text-xl font-bold tracking-wide mt-1 font-sora">{clickedWeather.name}</h3>
            <span className="text-3xl font-light">
              {formatTemp(clickedWeather.main.temp, units)}
            </span>
            <span className="text-xs uppercase tracking-widest text-sky-300 font-bold mt-1">
              {clickedWeather.weather[0]?.description}
            </span>
            <span className="text-[10px] text-white/60">
              Feels like {formatTemp(clickedWeather.main.feels_like, units)}
            </span>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex flex-col gap-1">
              <span className="opacity-60 flex items-center gap-1"><Droplets className="w-3.5 h-3.5 text-sky-400" /> Humidity</span>
              <span className="font-bold text-sm">{clickedWeather.main.humidity}%</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex flex-col gap-1">
              <span className="opacity-60 flex items-center gap-1"><Wind className="w-3.5 h-3.5 text-emerald-400" /> Wind</span>
              <span className="font-bold text-sm">
                {units === 'imperial' 
                  ? `${Math.round(clickedWeather.wind.speed * 2.23694)} mph`
                  : `${Math.round(clickedWeather.wind.speed * 3.6)} km/h`}
              </span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex flex-col gap-1">
              <span className="opacity-60 flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-purple-400" /> Visibility</span>
              <span className="font-bold text-sm">
                {units === 'imperial'
                  ? `${(clickedWeather.visibility / 1609.34).toFixed(1)} mi`
                  : `${(clickedWeather.visibility / 1000).toFixed(1)} km`}
              </span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex flex-col gap-1">
              <span className="opacity-60 flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-orange-400" /> Pressure</span>
              <span className="font-bold text-sm">{clickedWeather.main.pressure} hPa</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-white/10">
            <button
              onClick={handleSaveFavorite}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold transition active:scale-95"
            >
              <Heart className="w-4 h-4 text-red-400" />
              <span>Add to Favorites</span>
            </button>

            <button
              onClick={handleViewForecast}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-sky-500/30 hover:bg-sky-500/40 border border-sky-400/40 text-xs font-semibold transition active:scale-95"
            >
              <span>View Full Forecast</span>
              <ArrowRight className="w-4 h-4 text-sky-300" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-4 text-center">
          <span className="text-xs text-white/50">Click on a city marker or land mass to inspect.</span>
        </div>
      )}
    </motion.div>
  );
};
