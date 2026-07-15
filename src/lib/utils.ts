import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, fromUnixTime } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(timestamp: number, timezoneOffset: number, formatStr = 'hh:mm a'): string {
  // OpenWeatherMap gives timezone offset in seconds.
  // We construct the date matching that local offset.
  const date = fromUnixTime(timestamp);
  // Simple offset adjustment
  const localTime = new Date(date.getTime() + timezoneOffset * 1000 + date.getTimezoneOffset() * 60 * 1000);
  return format(localTime, formatStr);
}

export function getWindDirection(deg: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((deg % 360) / 22.5) % 16;
  return directions[index];
}

export function getAQILabel(aqi: number): { label: string; color: string; note: string } {
  switch (aqi) {
    case 1:
      return { label: 'Good', color: 'bg-green-500', note: 'Air quality is satisfactory, and air pollution poses little or no risk.' };
    case 2:
      return { label: 'Fair', color: 'bg-yellow-400 text-slate-900', note: 'Air quality is acceptable; however, some pollutants may affect highly sensitive people.' };
    case 3:
      return { label: 'Moderate', color: 'bg-orange-400 text-slate-900', note: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.' };
    case 4:
      return { label: 'Poor', color: 'bg-red-500', note: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.' };
    case 5:
      return { label: 'Very Poor', color: 'bg-purple-600', note: 'Health warnings of emergency conditions. The entire population is more likely to be affected.' };
    default:
      return { label: 'Unknown', color: 'bg-gray-400', note: 'Data unavailable.' };
  }
}

export function celsiusToFahrenheit(c: number): number {
  return Math.round((c * 9) / 5 + 32);
}

export function fahrenheitToCelsius(f: number): number {
  return Math.round(((f - 32) * 5) / 9);
}

// Convert temperature depending on target units
export function formatTemp(celsiusValue: number, unit: 'metric' | 'imperial'): string {
  if (unit === 'imperial') {
    return `${celsiusToFahrenheit(celsiusValue)}°F`;
  }
  return `${Math.round(celsiusValue)}°C`;
}
