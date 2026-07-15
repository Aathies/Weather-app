import React from 'react';
import { WeatherIcon } from '../current/WeatherIcon';
import { formatTemp } from '../../lib/utils';

interface DailyRowProps {
  dayName: string;
  iconCode: number;
  tempMin: number;
  tempMax: number;
  pop: number; // probability of precipitation (0 to 1)
  weekMin: number;
  weekMax: number;
  units: 'metric' | 'imperial';
}

export const DailyRow: React.FC<DailyRowProps> = ({
  dayName,
  iconCode,
  tempMin,
  tempMax,
  pop,
  weekMin,
  weekMax,
  units,
}) => {
  const popPercent = Math.round(pop * 100);

  // Range calculations for the visual temperature bar
  const rangeSpan = weekMax - weekMin;
  const leftPercent = rangeSpan > 0 ? ((tempMin - weekMin) / rangeSpan) * 100 : 0;
  const widthPercent = rangeSpan > 0 ? ((tempMax - tempMin) / rangeSpan) * 100 : 100;

  return (
    <div className="flex items-center justify-between py-2 text-white/90 text-sm select-none">
      {/* Day Name */}
      <span className="w-12 font-medium text-left">{dayName}</span>

      {/* Condition Icon + Precip */}
      <div className="flex items-center gap-1.5 w-16 justify-center">
        <WeatherIcon code={iconCode} size="sm" />
        {popPercent > 10 ? (
          <span className="text-[10px] text-sky-300 font-bold leading-none">{popPercent}%</span>
        ) : (
          <span className="w-4 h-2" />
        )}
      </div>

      {/* Visual Temperature Range Bar */}
      <div className="flex-1 mx-4 h-2.5 rounded-full bg-white/10 relative overflow-hidden max-w-[120px] sm:max-w-none">
        <div
          className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400 opacity-90"
          style={{
            left: `${leftPercent}%`,
            width: `${widthPercent}%`,
          }}
        />
      </div>

      {/* Temperatures */}
      <div className="flex items-center gap-2.5 w-20 justify-end font-medium">
        <span className="opacity-60 text-xs">{formatTemp(tempMin, units)}</span>
        <span className="text-white/40">/</span>
        <span>{formatTemp(tempMax, units)}</span>
      </div>
    </div>
  );
};
