import { useWeatherStore } from '../store/weatherStore';
import { fetchCurrentWeather, fetchForecast, fetchAirQuality, fetchCurrentWeatherByCoords, fetchForecastByCoords } from '../lib/api';

export function useWeather() {
  const { setWeatherData, setLoading, setError, setLastCity, units } = useWeatherStore();

  const searchCity = async (city: string) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    try {
      // Fetch current weather first to get coordinates for air pollution API
      const current = await fetchCurrentWeather(city, 'metric');
      const lat = current.coord.lat;
      const lon = current.coord.lon;

      // Fetch forecast and AQI in parallel
      const [forecast, aqi] = await Promise.all([
        fetchForecast(city, 'metric'),
        fetchAirQuality(lat, lon),
      ]);

      setWeatherData(current, forecast.list, aqi);
      setLastCity(current.name);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching weather data');
    }
  };

  const searchCoords = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch by coordinates
      const current = await fetchCurrentWeatherByCoords(lat, lon, 'metric');
      
      const [forecast, aqi] = await Promise.all([
        fetchForecastByCoords(lat, lon, 'metric'),
        fetchAirQuality(lat, lon),
      ]);

      setWeatherData(current, forecast.list, aqi);
      setLastCity(current.name);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching weather data');
    }
  };

  return {
    searchCity,
    searchCoords,
  };
}
