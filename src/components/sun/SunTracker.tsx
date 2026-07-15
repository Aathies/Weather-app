import React from 'react';
import { Sunrise, Sunset } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { GlassCard } from '../ui/GlassCard';
import { formatTime } from '../../lib/utils';

export const SunTracker: React.FC = () => {
  const { currentWeather } = useWeatherStore();

  if (!currentWeather) return null;

  const sunrise = currentWeather.sys.sunrise;
  const sunset = currentWeather.sys.sunset;
  const now = currentWeather.dt;
  const timezone = currentWeather.timezone;

  const sunriseStr = formatTime(sunrise, timezone, 'h:mm a');
  const sunsetStr = formatTime(sunset, timezone, 'h:mm a');

  // Daylight calculations
  const totalDaylightSecs = sunset - sunrise;
  const daylightHrs = Math.floor(totalDaylightSecs / 3600);
  const daylightMins = Math.round((totalDaylightSecs % 3600) / 60);

  // Position calculation along a semi-circle (0 = sunrise, 1 = sunset)
  let progress = (now - sunrise) / (sunset - sunrise);
  progress = Math.max(0, Math.min(1, progress));

  const isDay = now >= sunrise && now <= sunset;

  // Arc properties for SVG
  const width = 280;
  const height = 110;
  const rx = 130;
  const ry = 90;
  const cx = width / 2; // 140
  const cy = height;     // 110

  // Calculate sun dot coordinates: angle goes from Math.PI (180deg) to 0
  const angle = Math.PI - progress * Math.PI;
  const sunX = cx + rx * Math.cos(angle);
  const sunY = cy - ry * Math.sin(angle);

  return (
    <GlassCard className="p-4 flex flex-col items-center justify-between h-[200px]">
      <h4 className="text-xs uppercase tracking-widest opacity-60 font-semibold self-start mb-2">
        Sun Position
      </h4>

      {/* SVG Solar Arc */}
      <div className="relative w-[280px] h-[110px] flex items-center justify-center">
        <svg width={width} height={height} className="overflow-visible">
          {/* Semicircle dotted background path */}
          <path
            d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* Semicircle elapsed daylight pathway */}
          {isDay && (
            <path
              d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${sunX} ${sunY}`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.5"
            />
          )}

          {/* Horizon ground line */}
          <line
            x1="0"
            y1={cy}
            x2={width}
            y2={cy}
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="1.5"
          />

          {/* Animated Sun Dot */}
          <circle
            cx={sunX}
            cy={sunY}
            r="7"
            className="fill-amber-400 stroke-yellow-200"
            style={{ filter: 'drop-shadow(0px 0px 4px rgba(251,191,36,0.8))' }}
          />
        </svg>

        {/* Dynamic labels floating underneath the endpoints */}
        <div className="absolute bottom-1.5 left-2 flex items-center gap-1 text-[10px] text-white/70">
          <Sunrise className="w-3.5 h-3.5 text-amber-300" />
          <span>{sunriseStr}</span>
        </div>

        <div className="absolute bottom-1.5 right-2 flex items-center gap-1 text-[10px] text-white/70">
          <Sunset className="w-3.5 h-3.5 text-sky-400" />
          <span>{sunsetStr}</span>
        </div>
      </div>

      <span className="text-xs text-white/80 mt-1 font-medium select-none">
        {isDay 
          ? `${daylightHrs}h ${daylightMins}m of daylight total`
          : `Night time · ${daylightHrs}h ${daylightMins}m of daylight tomorrow`}
      </span>
    </GlassCard>
  );
};
