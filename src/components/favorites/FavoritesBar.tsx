import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { useWeather } from '../../hooks/useWeather';
import { FavoriteChip } from './FavoriteChip';
import { fetchCurrentWeather } from '../../lib/api';
import { toast } from 'sonner';

export const FavoritesBar: React.FC = () => {
  const { favorites, currentWeather, addFavorite, removeFavorite, units } = useWeatherStore();
  const { searchCity } = useWeather();
  const [temps, setTemps] = useState<Record<string, number>>({});

  const currentCityName = currentWeather?.name || '';
  const isSaved = favorites.some((f) => f.toLowerCase() === currentCityName.toLowerCase());

  // Fetch mini temperatures for saved cities
  useEffect(() => {
    if (favorites.length === 0) return;
    
    const fetchTemps = async () => {
      const results: Record<string, number> = {};
      await Promise.all(
        favorites.map(async (city) => {
          try {
            const data = await fetchCurrentWeather(city, 'metric');
            results[city.toLowerCase()] = data.main.temp;
          } catch (e) {
            console.error('Failed fetching favorite temp for', city, e);
          }
        })
      );
      setTemps(results);
    };

    fetchTemps();
  }, [favorites]);

  const handleAddCurrent = () => {
    if (favorites.length >= 8) {
      toast.warning('Favorites full — remove a city first');
      return;
    }
    if (currentCityName) {
      addFavorite(currentCityName);
      toast.success(`${currentCityName} saved to favorites`);
    }
  };

  const handleChipClick = (city: string) => {
    searchCity(city);
  };

  return (
    <div className="w-full flex items-center gap-3 overflow-x-auto py-2 scrollbar-hide select-none h-12">
      <div className="flex gap-2">
        {favorites.map((city) => {
          const isActive = city.toLowerCase() === currentCityName.toLowerCase();
          const temp = temps[city.toLowerCase()];
          
          return (
            <FavoriteChip
              key={city}
              city={city}
              temp={temp}
              isActive={isActive}
              units={units}
              onClick={() => handleChipClick(city)}
              onRemove={() => {
                removeFavorite(city);
                toast.info(`${city} removed from favorites`);
              }}
            />
          );
        })}

        {currentCityName && !isSaved && (
          <button
            type="button"
            onClick={handleAddCurrent}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/10 text-xs font-semibold bg-white/5 text-white/70 hover:bg-white/15 hover:text-white transition-all duration-300 h-8"
          >
            <Plus className="w-3 h-3" />
            <span>Save current</span>
          </button>
        )}
      </div>
    </div>
  );
};
