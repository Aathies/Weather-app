import type { CurrentWeather, ForecastResponse, AirQuality, GeoResult } from '../types';

const BASE = 'https://api.openweathermap.org';
const KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

async function fetchWithTimeout(url: string, ms = 8000): Promise<any> {
  if (!KEY) {
    throw new Error('API key missing — add VITE_OPENWEATHER_API_KEY to your .env file');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), ms);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    
    if (!res.ok) {
      if (res.status === 404) {
        throw new Error('City not found');
      }
      throw new Error(`HTTP ${res.status}`);
    }
    
    return await res.json();
  } catch (e: any) {
    clearTimeout(timeout);
    if (e.name === 'AbortError') {
      throw new Error('Request timed out');
    }
    throw e;
  }
}

export const fetchCurrentWeather = (city: string, units: string): Promise<CurrentWeather> =>
  fetchWithTimeout(`${BASE}/data/2.5/weather?q=${encodeURIComponent(city)}&units=${units}&appid=${KEY}`);

export const fetchForecast = (city: string, units: string): Promise<ForecastResponse> =>
  fetchWithTimeout(`${BASE}/data/2.5/forecast?q=${encodeURIComponent(city)}&units=${units}&cnt=40&appid=${KEY}`);

export const fetchAirQuality = (lat: number, lon: number): Promise<AirQuality> =>
  fetchWithTimeout(`${BASE}/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${KEY}`);

export const fetchGeocode = (query: string): Promise<GeoResult[]> =>
  fetchWithTimeout(`${BASE}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${KEY}`);

export const fetchReverseGeo = (lat: number, lon: number): Promise<GeoResult[]> =>
  fetchWithTimeout(`${BASE}/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${KEY}`);

// Overloads for Lat/Lon fetching
export const fetchCurrentWeatherByCoords = (lat: number, lon: number, units: string): Promise<CurrentWeather> =>
  fetchWithTimeout(`${BASE}/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${KEY}`);

export const fetchForecastByCoords = (lat: number, lon: number, units: string): Promise<ForecastResponse> =>
  fetchWithTimeout(`${BASE}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&cnt=40&appid=${KEY}`);
