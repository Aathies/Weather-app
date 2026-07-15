import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useWeatherStore } from '../../store/weatherStore';
import { CITY_MARKERS } from '../../data/cityMarkers';
import { fetchCurrentWeatherByCoords } from '../../lib/api';
import { getWindDirection } from '../../lib/utils';

// Helper to determine marker dot colors based on Celsius temperature
function getTempColor(temp: number): string {
  if (temp > 35) return '#ef4444'; // red (hot)
  if (temp > 25) return '#f97316'; // orange (warm)
  if (temp > 15) return '#22c55e'; // green (mild)
  if (temp > 5)  return '#38bdf8'; // light blue (cool)
  return '#818cf8';                // purple (cold)
}

// Map clicks to coordinate actions
function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lon: number) => void }) {
  useMapEvents({
    click: (e) => onMapClick(e.latlng.lat, e.latlng.lng),
  });
  return null;
}

// Coordinate flyer hook
function MapFlyer({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

// Extract map instance to parent contexts
function MapExtractor({ onMapReady }: { onMapReady: (map: L.Map) => void }) {
  const map = useMap();
  useEffect(() => {
    if (map) onMapReady(map);
  }, [map, onMapReady]);
  return null;
}

interface WeatherMapProps {
  onMapReady?: (map: L.Map) => void;
}

export const WeatherMap: React.FC<WeatherMapProps> = ({ onMapReady }) => {
  const { mapStore, updateMapStore, units } = useWeatherStore();
  const { activeOverlay, clickedLocation, cityMarkerWeather, temperatureFilter } = mapStore;
  const KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

  // Batch fetch current temperatures for the 30 cities on mount
  useEffect(() => {
    const fetchCityTemps = async () => {
      const tempsRecord: Record<string, number> = {};
      await Promise.all(
        CITY_MARKERS.map(async (city) => {
          try {
            const data = await fetchCurrentWeatherByCoords(city.lat, city.lon, 'metric');
            tempsRecord[city.name.toLowerCase()] = data.main.temp;
          } catch (e) {
            console.error('Failed to load marker temp for', city.name, e);
          }
        })
      );
      updateMapStore({ cityMarkerWeather: tempsRecord });
    };
    fetchCityTemps();
  }, []);

  const handleMapClick = async (lat: number, lon: number) => {
    updateMapStore({ clickedLocation: { lat, lon }, clickedWeatherLoading: true, clickedWeather: null });
    try {
      const data = await fetchCurrentWeatherByCoords(lat, lon, 'metric');
      updateMapStore({ clickedWeather: data, clickedWeatherLoading: false });
    } catch (e) {
      console.error(e);
      updateMapStore({ clickedWeatherLoading: false });
    }
  };

  // Center position target (defaults to India center)
  const defaultCenter: [number, number] = [20.5937, 78.9629];
  const defaultZoom = 4;

  return (
    <div className="w-full h-full relative z-10 overflow-hidden">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        {/* Dark map-filtered tile layer */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
          className="map-dark-filter"
        />

        {/* Live OWM Overlay tiles */}
        <TileLayer
          url={`https://tile.openweathermap.org/map/${activeOverlay}/{z}/{x}/{y}.png?appid=${KEY}`}
          opacity={mapStore.overlayOpacity}
          key={activeOverlay}
        />

        {/* Custom City Markers with Temperature badges */}
        {CITY_MARKERS.map((city) => {
          const temp = cityMarkerWeather[city.name.toLowerCase()];
          if (temp === undefined) return null;

          // Filter logic
          if (temperatureFilter === 'hot' && temp <= 35) return null;
          if (temperatureFilter === 'warm' && (temp < 25 || temp > 35)) return null;
          if (temperatureFilter === 'mild' && (temp < 15 || temp > 25)) return null;
          if (temperatureFilter === 'cool' && (temp < 5 || temp > 15)) return null;
          if (temperatureFilter === 'cold' && temp >= 5) return null;

          const displayTemp = units === 'imperial' 
            ? `${Math.round((temp * 9) / 5 + 32)}°F` 
            : `${Math.round(temp)}°C`;

          const markerIcon = L.divIcon({
            className: 'custom-marker',
            html: `<div class="flex items-center gap-1.5 backdrop-blur-md bg-slate-900/90 border border-white/20 px-2 py-1 rounded-full shadow-lg text-[10px] text-white font-bold whitespace-nowrap leading-none select-none">
                     <span class="w-2 h-2 rounded-full inline-block" style="background-color: ${getTempColor(temp)}"></span>
                     <span>${city.name} ${displayTemp}</span>
                   </div>`,
            iconSize: [90, 24],
            iconAnchor: [45, 12],
          });

          return (
            <Marker
              key={city.name}
              position={[city.lat, city.lon]}
              icon={markerIcon}
              eventHandlers={{
                click: () => handleMapClick(city.lat, city.lon),
              }}
            />
          );
        })}

        <MapClickHandler onMapClick={handleMapClick} />
        {onMapReady && <MapExtractor onMapReady={onMapReady} />}
      </MapContainer>
    </div>
  );
};
