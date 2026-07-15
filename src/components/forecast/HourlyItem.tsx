import React from 'react';
import type { ForecastItem } from '../../types';
import { GlassCard } from '../ui/GlassCard';
import { WeatherIcon } from '../current/WeatherIcon';
import { formatTime, formatTemp } from '../../lib/utils';

interface HourlyItemProps {
  item: ForecastItem;
  timezone: number;
  isCurrent: boolean;
  units: 'metric' | 'imperial';
}

export const HourlyItem: React.FC<HourlyItemProps> = ({
  item,
  timezone,
  isCurrent,
  units,
}) => {
  const time = formatTime(item.dt, timezone, 'h a');
  const temp = item.main.temp;
  // Convert precip probability (pop) which is 0 to 1, to a percentage
  const popPercent = Math.round(item.pop * 100);
  const condition = item.weather[0];

  return (
    <GlassCard
      className={`flex flex-col items-center justify-between p-3.5 min-w-[80px] text-center select-none ${
        isCurrent ? 'bg-white/25 border-white/40 shadow-lg scale-105' : ''
      }`}
    >
      <span className="text-xs text-white/70 font-medium">{time}</span>
      
      <div className="my-2.5">
        <WeatherIcon
          code={condition?.id || 800}
          isNight={item.sys.pod === 'n'}
          size="sm"
          className="drop-shadow-sm"
        />
      </div>

      <span className="text-sm font-semibold">{formatTemp(temp, units)}</span>

      {popPercent > 0 ? (
        <span className="text-[10px] text-sky-300 font-bold mt-1">
          {popPercent}%🌧
        </span>
      ) : (
        <span className="text-[10px] text-white/40 mt-1">-</span>
      )}
    </GlassCard>
  );
};
