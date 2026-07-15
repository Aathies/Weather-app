import React from 'react';
import { useWeatherStore } from '../../store/weatherStore';

export const UnitToggle: React.FC = () => {
  const { units, toggleUnits } = useWeatherStore();

  return (
    <button
      type="button"
      onClick={toggleUnits}
      className="relative flex items-center bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md rounded-full p-1 transition-all duration-300 w-16 h-8 text-xs font-semibold select-none group"
      aria-label={`Switch units. Current unit: ${units === 'metric' ? 'Celsius' : 'Fahrenheit'}`}
    >
      {/* Sliding Highlight Block */}
      <div
        className={`absolute top-1 bottom-1 w-[26px] rounded-full bg-white text-slate-900 shadow-md transition-all duration-300 flex items-center justify-center font-bold ${
          units === 'metric' ? 'left-1' : 'left-[32px]'
        }`}
      >
        {units === 'metric' ? '°C' : '°F'}
      </div>
      
      {/* Background Labels */}
      <span className="w-1/2 text-center text-white/60 pl-1">°C</span>
      <span className="w-1/2 text-center text-white/60 pr-1">°F</span>
    </button>
  );
};
