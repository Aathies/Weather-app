import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CurrentWeather, ForecastItem, AirQuality } from '../types';

export interface MapState {
  activeOverlay: 'wind_new' | 'temp_new' | 'precipitation_new' | 'clouds_new' | 'pressure_new';
  overlayOpacity: number;
  clickedLocation: { lat: number; lon: number } | null;
  clickedWeather: CurrentWeather | null;
  clickedWeatherLoading: boolean;
  selectedCountry: string;
  selectedState: string;
  selectedDistrict: string;
  cityMarkerWeather: Record<string, number>; // city name -> current temp in Celsius
  temperatureFilter: 'all' | 'hot' | 'warm' | 'mild' | 'cool' | 'cold';
}

interface WeatherState {
  currentWeather: CurrentWeather | null;
  forecast: ForecastItem[];
  airQuality: AirQuality | null;
  isLoading: boolean;
  error: string | null;
  lastCity: string;
  units: 'metric' | 'imperial';
  favorites: string[];
  mapStore: MapState;
  
  setWeatherData: (current: CurrentWeather, forecast: ForecastItem[], aqi: AirQuality) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setLastCity: (city: string) => void;
  toggleUnits: () => void;
  addFavorite: (city: string) => void;
  removeFavorite: (city: string) => void;
  updateMapStore: (update: Partial<MapState>) => void;
}

const initialMapState: MapState = {
  activeOverlay: 'temp_new',
  overlayOpacity: 0.7,
  clickedLocation: null,
  clickedWeather: null,
  clickedWeatherLoading: false,
  selectedCountry: '',
  selectedState: '',
  selectedDistrict: '',
  cityMarkerWeather: {},
  temperatureFilter: 'all',
};

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set) => ({
      currentWeather: null,
      forecast: [],
      airQuality: null,
      isLoading: false,
      error: null,
      lastCity: 'Chennai', // default start city
      units: 'metric',
      favorites: ['Chennai', 'Mumbai', 'London', 'New York'],
      mapStore: initialMapState,

      setWeatherData: (current, forecast, aqi) =>
        set({ currentWeather: current, forecast, airQuality: aqi, isLoading: false, error: null }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error, isLoading: false }),
      setLastCity: (lastCity) => set({ lastCity }),
      toggleUnits: () => set((state) => ({ units: state.units === 'metric' ? 'imperial' : 'metric' })),
      addFavorite: (city) =>
        set((state) => {
          if (state.favorites.includes(city)) return {};
          return { favorites: [...state.favorites, city] };
        }),
      removeFavorite: (city) =>
        set((state) => ({ favorites: state.favorites.filter((c) => c.toLowerCase() !== city.toLowerCase()) })),
      updateMapStore: (update) =>
        set((state) => ({ mapStore: { ...state.mapStore, ...update } })),
    }),
    {
      name: 'atmosai-storage',
      partialize: (state) => ({
        lastCity: state.lastCity,
        units: state.units,
        favorites: state.favorites,
      }),
    }
  )
);
