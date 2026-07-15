export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night';

export interface WeatherTheme {
  gradients: string[]; // Gradient steps for tailwind or canvas
  particleType: 'none' | 'rain' | 'snow' | 'drizzle' | 'haze';
  particleIntensity: number; // 0 to 1
  label: string;
}

export function getTimeOfDay(sunrise: number, sunset: number, now: number): TimeOfDay {
  const dawnEnd = sunrise + 30 * 60;       // 30min after sunrise
  const duskStart = sunset - 30 * 60;      // 30min before sunset
  
  if (now < sunrise || now > sunset + 30 * 60) return 'night';
  if (now < dawnEnd) return 'dawn';
  if (now > duskStart) return 'dusk';
  return 'day';
}

export function getWeatherTheme(code: number, timeOfDay: TimeOfDay): WeatherTheme {
  // Determine if it is night or daytime-like theme colors
  const isNight = timeOfDay === 'night';
  const isDawn = timeOfDay === 'dawn';
  const isDusk = timeOfDay === 'dusk';

  // 2xx = Thunderstorm
  if (code >= 200 && code < 300) {
    return {
      gradients: ['#09090b', '#1e1b4b', '#4c1d95'],
      particleType: 'rain',
      particleIntensity: 0.9,
      label: 'Thunderstorm',
    };
  }

  // 3xx = Drizzle
  if (code >= 300 && code < 400) {
    const grads = isNight 
      ? ['#0f172a', '#1e293b', '#334155']
      : isDawn ? ['#c2410c', '#64748b', '#334155']
      : isDusk ? ['#475569', '#334155', '#1e293b']
      : ['#475569', '#64748b', '#94a3b8'];
    return {
      gradients: grads,
      particleType: 'drizzle',
      particleIntensity: 0.4,
      label: 'Drizzle',
    };
  }

  // 5xx = Rain
  if (code >= 500 && code < 600) {
    const grads = isNight
      ? ['#020617', '#0f172a', '#1e293b']
      : isDawn ? ['#9f1239', '#475569', '#1e3a5f']
      : isDusk ? ['#7c2d12', '#334155', '#0f4c75']
      : ['#334155', '#1e3a5f', '#0f4c75'];
    return {
      gradients: grads,
      particleType: 'rain',
      particleIntensity: 0.7,
      label: 'Rain',
    };
  }

  // 6xx = Snow
  if (code >= 600 && code < 700) {
    const grads = isNight
      ? ['#0f172a', '#1e3a5f', '#e2e8f0']
      : isDawn ? ['#881337', '#581c87', '#cbd5e1']
      : isDusk ? ['#4c1d95', '#1e3a5f', '#94a3b8']
      : ['#1e3a5f', '#3b82f6', '#f8fafc'];
    return {
      gradients: grads,
      particleType: 'snow',
      particleIntensity: 0.6,
      label: 'Snow',
    };
  }

  // 7xx = Atmosphere (fog/haze)
  if (code >= 700 && code < 800) {
    const grads = isNight
      ? ['#09090b', '#1c1917', '#44403c']
      : isDawn ? ['#78716c', '#a8a29e', '#f5f5f4']
      : isDusk ? ['#44403c', '#292524', '#0c0a09']
      : ['#78716c', '#a8a29e', '#d6d3d1'];
    return {
      gradients: grads,
      particleType: 'haze',
      particleIntensity: 0.3,
      label: 'Haze/Fog',
    };
  }

  // 800 = Clear
  if (code === 800) {
    if (isNight) {
      return {
        gradients: ['#020617', '#0f172a', '#1e1b4b'],
        particleType: 'none',
        particleIntensity: 0,
        label: 'Clear Night',
      };
    }
    if (isDawn) {
      return {
        gradients: ['#881337', '#f59e0b', '#c4b5fd'],
        particleType: 'none',
        particleIntensity: 0,
        label: 'Dawn',
      };
    }
    if (isDusk) {
      return {
        gradients: ['#c2410c', '#be185d', '#0f172a'],
        particleType: 'none',
        particleIntensity: 0,
        label: 'Dusk',
      };
    }
    return {
      gradients: ['#0369a1', '#0ea5e9', '#fbbf24'],
      particleType: 'none',
      particleIntensity: 0,
      label: 'Clear Day',
    };
  }

  // 80x = Clouds
  const grads = isNight
    ? ['#09090b', '#0f172a', '#334155']
    : isDawn ? ['#9f1239', '#f59e0b', '#cbd5e1']
    : isDusk ? ['#c2410c', '#334155', '#1e293b']
    : ['#475569', '#64748b', '#94a3b8'];

  return {
    gradients: grads,
    particleType: 'none',
    particleIntensity: 0,
    label: 'Cloudy',
  };
}
