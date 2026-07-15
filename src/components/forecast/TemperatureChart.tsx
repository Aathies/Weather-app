import React from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { formatTime, celsiusToFahrenheit } from '../../lib/utils';

export const TemperatureChart: React.FC = () => {
  const { forecast, currentWeather, units } = useWeatherStore();

  if (!forecast || forecast.length === 0 || !currentWeather) return null;

  const timezone = currentWeather.timezone;
  const chartData = forecast.slice(0, 8).map((item) => {
    const rawTemp = item.main.temp;
    const displayTemp = units === 'imperial' ? celsiusToFahrenheit(rawTemp) : Math.round(rawTemp);
    
    return {
      time: formatTime(item.dt, timezone, 'ha'),
      temp: displayTemp,
    };
  });

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 border border-white/20 backdrop-blur-md text-white p-2 rounded-xl text-[11px] shadow-lg flex flex-col items-center">
          <span className="opacity-70 font-semibold">{payload[0].payload.time}</span>
          <span className="text-sm font-bold mt-0.5">{payload[0].value}°</span>
        </div>
      );
    }
    return null;
  };

  return (
    <GlassCard className="p-4 flex flex-col h-[200px] justify-between">
      <h4 className="text-xs uppercase tracking-widest opacity-60 font-semibold mb-2">
        Temperature Trend (24h)
      </h4>
      <div className="flex-1 w-full text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 5, left: 5, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              stroke="rgba(255, 255, 255, 0.4)"
              tickLine={false}
              axisLine={false}
              fontSize={10}
              dy={6}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="#ffffff"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorTemp)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};
