import type { TimeOfDay } from '../../lib/weatherTheme';

export interface GradientDefinition {
  colors: string[]; // 3 colors for linear-gradient(160deg, c1, c2, c3)
  textColor: string;
}

export const gradientsMap: Record<string, Record<TimeOfDay, GradientDefinition>> = {
  // Clear
  clear: {
    dawn: { colors: ['#881337', '#f59e0b', '#c4b5fd'], textColor: 'text-white' },
    day: { colors: ['#0369a1', '#0ea5e9', '#fbbf24'], textColor: 'text-white' },
    dusk: { colors: ['#c2410c', '#be185d', '#0f172a'], textColor: 'text-white' },
    night: { colors: ['#020617', '#0f172a', '#1e1b4b'], textColor: 'text-white' },
  },
  // Clouds
  clouds: {
    dawn: { colors: ['#9f1239', '#f59e0b', '#cbd5e1'], textColor: 'text-white' },
    day: { colors: ['#475569', '#64748b', '#94a3b8'], textColor: 'text-white' },
    dusk: { colors: ['#c2410c', '#334155', '#1e293b'], textColor: 'text-white' },
    night: { colors: ['#09090b', '#0f172a', '#334155'], textColor: 'text-white' },
  },
  // Rain
  rain: {
    dawn: { colors: ['#9f1239', '#475569', '#1e3a5f'], textColor: 'text-white' },
    day: { colors: ['#334155', '#1e3a5f', '#0f4c75'], textColor: 'text-white' },
    dusk: { colors: ['#7c2d12', '#334155', '#0f4c75'], textColor: 'text-white' },
    night: { colors: ['#020617', '#0f172a', '#1e293b'], textColor: 'text-white' },
  },
  // Snow
  snow: {
    dawn: { colors: ['#881337', '#581c87', '#cbd5e1'], textColor: 'text-white' },
    day: { colors: ['#1e3a5f', '#3b82f6', '#f8fafc'], textColor: 'text-slate-800' },
    dusk: { colors: ['#4c1d95', '#1e3a5f', '#94a3b8'], textColor: 'text-white' },
    night: { colors: ['#0f172a', '#1e3a5f', '#e2e8f0'], textColor: 'text-white' },
  },
  // Thunderstorm
  thunderstorm: {
    dawn: { colors: ['#09090b', '#1e1b4b', '#4c1d95'], textColor: 'text-white' },
    day: { colors: ['#09090b', '#1e1b4b', '#4c1d95'], textColor: 'text-white' },
    dusk: { colors: ['#09090b', '#1e1b4b', '#4c1d95'], textColor: 'text-white' },
    night: { colors: ['#09090b', '#1e1b4b', '#4c1d95'], textColor: 'text-white' },
  },
  // Haze/Fog
  haze: {
    dawn: { colors: ['#78716c', '#a8a29e', '#f5f5f4'], textColor: 'text-slate-800' },
    day: { colors: ['#78716c', '#a8a29e', '#d6d3d1'], textColor: 'text-slate-800' },
    dusk: { colors: ['#44403c', '#292524', '#0c0a09'], textColor: 'text-white' },
    night: { colors: ['#09090b', '#1c1917', '#44403c'], textColor: 'text-white' },
  },
};

export function getGradientConfig(code: number, timeOfDay: TimeOfDay): GradientDefinition {
  let type = 'clouds';
  if (code === 800) type = 'clear';
  else if (code >= 200 && code < 300) type = 'thunderstorm';
  else if (code >= 300 && code < 600) type = 'rain';
  else if (code >= 600 && code < 700) type = 'snow';
  else if (code >= 700 && code < 800) type = 'haze';

  const category = gradientsMap[type] || gradientsMap.clouds;
  return category[timeOfDay] || category.day;
}
