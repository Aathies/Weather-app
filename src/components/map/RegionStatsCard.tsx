import React, { useEffect, useState } from 'react';
import { REGION_INFO } from '../../data/regionData';
import { fetchCurrentWeatherByCoords, fetchAirQuality } from '../../lib/api';
import { formatTemp, getAQILabel } from '../../lib/utils';
import { useWeatherStore } from '../../store/weatherStore';

interface RegionStatsCardProps {
  region: string;
}

export const RegionStatsCard: React.FC<RegionStatsCardProps> = ({ region }) => {
  const { units } = useWeatherStore();
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<{
    temp: number;
    feelsLike: number;
    condition: string;
    aqi: number;
  } | null>(null);

  const info = REGION_INFO[region];

  useEffect(() => {
    if (!info) return;

    const fetchRegionLiveStats = async () => {
      setLoading(true);
      try {
        const [lat, lon] = info.center;
        const weather = await fetchCurrentWeatherByCoords(lat, lon, 'metric');
        const air = await fetchAirQuality(lat, lon);
        
        setStats({
          temp: weather.main.temp,
          feelsLike: weather.main.feels_like,
          condition: weather.weather[0]?.description || 'Clear',
          aqi: air.list[0]?.main.aqi || 1,
        });
      } catch (err) {
        console.error('Failed fetching region live stats', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRegionLiveStats();
  }, [region, info]);

  if (!info) return null;

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-col gap-2.5 text-xs text-white/95 leading-normal">
      <div className="border-b border-white/10 pb-1.5 flex justify-between items-baseline">
        <span className="font-semibold text-sky-300 text-sm capitalize">{region}</span>
        <span className="text-[10px] text-white/50">Climate Summary</span>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-4">
          <div className="w-5 h-5 rounded-full border-2 border-t-sky-400 border-white/20 animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {stats && (
            <div className="grid grid-cols-2 gap-2 border-b border-white/5 pb-2 text-[11px]">
              <div>
                <span className="opacity-60 block">Live Temp</span>
                <span className="font-bold text-white text-xs">
                  {formatTemp(stats.temp, units)}
                </span>
              </div>
              <div>
                <span className="opacity-60 block">Condition</span>
                <span className="font-bold text-white text-xs capitalize truncate block">
                  {stats.condition}
                </span>
              </div>
              <div>
                <span className="opacity-60 block">Air Quality</span>
                <span className="font-bold text-white text-xs block">
                  AQI {stats.aqi} ({getAQILabel(stats.aqi).label})
                </span>
              </div>
              <div>
                <span className="opacity-60 block">Feels Like</span>
                <span className="font-bold text-white text-xs">
                  {formatTemp(stats.feelsLike, units)}
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1 text-[11px]">
            <div className="flex justify-between">
              <span className="opacity-60">Climate Zone</span>
              <span className="font-semibold text-right max-w-[130px] truncate">{info.climateZone}</span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-60">Rainy Season</span>
              <span className="font-semibold">{info.rainSeason}</span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-60">Avg Annual</span>
              <span className="font-semibold">{info.avgAnnualTemp}</span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-60">Typical Season</span>
              <span className="font-semibold">{info.season}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
