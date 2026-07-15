import React from 'react';

interface WeatherIconProps {
  code: number;
  isNight?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({
  code,
  isNight = false,
  size = 'md',
  className = '',
}) => {
  // Dimensions based on size variants
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-24 h-24',
    hero: 'w-40 h-40',
  };

  const currentSize = sizeMap[size];

  // Helper to determine weather condition category
  const getCondition = (): 'clear-day' | 'clear-night' | 'partly-cloudy' | 'cloudy' | 'rain' | 'thunderstorm' | 'snow' | 'mist' => {
    if (code === 800) {
      return isNight ? 'clear-night' : 'clear-day';
    }
    if (code === 801 || code === 802) {
      return 'partly-cloudy';
    }
    if (code === 803 || code === 804) {
      return 'cloudy';
    }
    if (code >= 200 && code < 300) {
      return 'thunderstorm';
    }
    if (code >= 300 && code < 600) {
      return 'rain';
    }
    if (code >= 600 && code < 700) {
      return 'snow';
    }
    if (code >= 700 && code < 800) {
      return 'mist';
    }
    return isNight ? 'clear-night' : 'clear-day'; // fallback
  };

  const cond = getCondition();

  return (
    <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full fill-none stroke-white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {cond === 'clear-day' && (
          <g className="animate-spin-slow origin-center">
            <circle cx="32" cy="32" r="12" className="fill-yellow-400 stroke-yellow-500" />
            <path d="M32 8 v4 M32 52 v4 M8 32 h4 M52 32 h4 M15 15 l3 3 M46 46 l3 3 M15 47 l3-3 M46 18 l3-3" stroke="url(#sun-gradient)" strokeWidth="3" />
            <defs>
              <linearGradient id="sun-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fca5a5" />
              </linearGradient>
            </defs>
          </g>
        )}

        {cond === 'clear-night' && (
          <g>
            <path d="M40 36 A14 14 0 1 1 30 16 A16 16 0 0 0 40 36 Z" className="fill-indigo-100 stroke-indigo-200" />
            {/* Twinkling Stars */}
            <circle cx="16" cy="20" r="1" className="animate-pulse-star fill-white stroke-none" />
            <circle cx="24" cy="44" r="1.2" className="animate-pulse-star fill-white stroke-none" style={{ animationDelay: '0.5s' }} />
            <circle cx="48" cy="22" r="0.8" className="animate-pulse-star fill-white stroke-none" style={{ animationDelay: '1s' }} />
          </g>
        )}

        {cond === 'partly-cloudy' && (
          <g>
            {/* Sun in background */}
            <g className="origin-center animate-spin-slow" style={{ animationDuration: '30s' }}>
              <circle cx="26" cy="24" r="8" className="fill-yellow-400 stroke-yellow-500" />
              <path d="M26 10v2M26 36v2M12 24h2M40 24h2" stroke="#f59e0b" />
            </g>
            {/* Cloud in foreground */}
            <path
              d="M20 44 h24 a10 10 0 0 0 4 -19.1 a12 12 0 0 0 -22.4 -2.9 a8 8 0 0 0 -5.6 22 Z"
              className="fill-white/80 stroke-white animate-drift-slow"
            />
          </g>
        )}

        {cond === 'cloudy' && (
          <g>
            {/* Back Cloud */}
            <path
              d="M16 40 h22 a8 8 0 0 0 3 -15.4 a10 10 0 0 0 -18.7 -2.4 a6 6 0 0 0 -6.3 17.8 Z"
              className="fill-white/40 stroke-white/60 animate-drift-reverse"
            />
            {/* Front Cloud */}
            <path
              d="M20 44 h24 a10 10 0 0 0 4 -19.1 a12 12 0 0 0 -22.4 -2.9 a8 8 0 0 0 -5.6 22 Z"
              className="fill-white/80 stroke-white animate-drift-slow"
            />
          </g>
        )}

        {cond === 'rain' && (
          <g>
            <path d="M20 38 h24 a10 10 0 0 0 4 -19.1 a12 12 0 0 0 -22.4 -2.9 a8 8 0 0 0 -5.6 22 Z" className="fill-slate-300/80 stroke-white" />
            {/* Raindrops */}
            <line x1="24" y1="44" x2="21" y2="52" className="stroke-sky-300 animate-rain-drop" />
            <line x1="32" y1="46" x2="29" y2="54" className="stroke-sky-300 animate-rain-drop" style={{ animationDelay: '0.2s' }} />
            <line x1="40" y1="44" x2="37" y2="52" className="stroke-sky-300 animate-rain-drop" style={{ animationDelay: '0.4s' }} />
          </g>
        )}

        {cond === 'thunderstorm' && (
          <g>
            <path d="M20 38 h24 a10 10 0 0 0 4 -19.1 a12 12 0 0 0 -22.4 -2.9 a8 8 0 0 0 -5.6 22 Z" className="fill-slate-600/80 stroke-slate-400" />
            {/* Lightning bolt */}
            <path d="M30 38 L24 48 H32 L28 58 L38 46 H30 Z" className="fill-yellow-400 stroke-yellow-500 animate-flash" />
          </g>
        )}

        {cond === 'snow' && (
          <g>
            <path d="M20 38 h24 a10 10 0 0 0 4 -19.1 a12 12 0 0 0 -22.4 -2.9 a8 8 0 0 0 -5.6 22 Z" className="fill-slate-100/80 stroke-white" />
            {/* Snowflakes (points) */}
            <circle cx="22" cy="45" r="1.5" className="fill-white stroke-none animate-rain-drop" style={{ animationDuration: '1.5s' }} />
            <circle cx="32" cy="48" r="1.5" className="fill-white stroke-none animate-rain-drop" style={{ animationDuration: '1.8s', animationDelay: '0.3s' }} />
            <circle cx="42" cy="45" r="1.5" className="fill-white stroke-none animate-rain-drop" style={{ animationDuration: '1.6s', animationDelay: '0.6s' }} />
          </g>
        )}

        {cond === 'mist' && (
          <g className="animate-fade-pulse">
            <line x1="16" y1="24" x2="48" y2="24" className="stroke-slate-200" />
            <line x1="20" y1="32" x2="44" y2="32" className="stroke-slate-200" style={{ animationDelay: '0.3s' }} />
            <line x1="14" y1="40" x2="50" y2="40" className="stroke-slate-200" style={{ animationDelay: '0.6s' }} />
          </g>
        )}
      </svg>
    </div>
  );
};
