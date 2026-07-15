import React from 'react';
import { Calendar } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { DailyRow } from './DailyRow';
import { format, fromUnixTime } from 'date-fns';

interface DayGroup {
  dateString: string;
  dayName: string;
  tempMin: number;
  tempMax: number;
  iconCode: number;
  pop: number;
}

export const WeeklyForecast: React.FC = () => {
  const { forecast, currentWeather, units } = useWeatherStore();

  if (!forecast || forecast.length === 0 || !currentWeather) return null;

  const timezone = currentWeather.timezone;

  // Group by local day
  const dailyGroups: Record<string, {
    temps: number[];
    pops: number[];
    icons: number[];
    timestamp: number;
  }> = {};

  forecast.forEach((item) => {
    // Local date string
    const date = fromUnixTime(item.dt);
    const adjustedTime = new Date(date.getTime() + timezone * 1000 + date.getTimezoneOffset() * 60 * 1000);
    const dateStr = format(adjustedTime, 'yyyy-MM-dd');

    if (!dailyGroups[dateStr]) {
      dailyGroups[dateStr] = {
        temps: [],
        pops: [],
        icons: [],
        timestamp: item.dt,
      };
    }

    dailyGroups[dateStr].temps.push(item.main.temp);
    dailyGroups[dateStr].pops.push(item.pop);
    dailyGroups[dateStr].icons.push(item.weather[0]?.id || 800);
  });

  const dailyList: DayGroup[] = Object.entries(dailyGroups).map(([dateStr, data]) => {
    const minTemp = Math.min(...data.temps);
    const maxTemp = Math.max(...data.temps);
    const maxPop = Math.max(...data.pops);

    // Get icon nearest to mid-day (index 4 out of 8, or middle element)
    const midIndex = Math.floor(data.icons.length / 2);
    const iconCode = data.icons[midIndex] || 800;

    const date = fromUnixTime(data.timestamp);
    const adjustedTime = new Date(date.getTime() + timezone * 1000 + date.getTimezoneOffset() * 60 * 1000);
    
    // Check if it is today
    const systemNow = new Date();
    const systemAdjusted = new Date(systemNow.getTime() + timezone * 1000 + systemNow.getTimezoneOffset() * 60 * 1000);
    const isToday = format(adjustedTime, 'yyyy-MM-dd') === format(systemAdjusted, 'yyyy-MM-dd');
    
    const dayName = isToday ? 'Today' : format(adjustedTime, 'EEE');

    return {
      dateString: dateStr,
      dayName,
      tempMin: minTemp,
      tempMax: maxTemp,
      iconCode,
      pop: maxPop,
    };
  });

  // Calculate absolute extremes for temperature bar alignment
  const weekMin = Math.min(...dailyList.map((d) => d.tempMin));
  const weekMax = Math.max(...dailyList.map((d) => d.tempMax));

  return (
    <GlassCard className="p-4 flex flex-col justify-between">
      <div className="flex items-center gap-2 text-white/60 mb-3 border-b border-white/10 pb-2">
        <Calendar className="w-4 h-4 text-sky-300" />
        <span className="text-xs uppercase tracking-widest font-semibold">Weekly Forecast</span>
      </div>

      <div className="flex flex-col gap-1 divide-y divide-white/5">
        {dailyList.map((day) => (
          <DailyRow
            key={day.dateString}
            dayName={day.dayName}
            iconCode={day.iconCode}
            tempMin={day.tempMin}
            tempMax={day.tempMax}
            pop={day.pop}
            weekMin={weekMin}
            weekMax={weekMax}
            units={units}
          />
        ))}
      </div>
    </GlassCard>
  );
};
