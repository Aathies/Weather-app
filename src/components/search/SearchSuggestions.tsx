import React from 'react';
import type { GeoResult } from '../../types';

interface SearchSuggestionsProps {
  suggestions: GeoResult[];
  activeIndex: number;
  onSelect: (item: GeoResult) => void;
  visible: boolean;
}

export const SearchSuggestions: React.FC<SearchSuggestionsProps> = ({
  suggestions,
  activeIndex,
  onSelect,
  visible,
}) => {
  if (!visible || suggestions.length === 0) return null;

  // Simple country code to flag emoji helper
  const getFlagEmoji = (countryCode: string) => {
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map((char) => 127397 + char.charCodeAt(0));
    try {
      return String.fromCodePoint(...codePoints);
    } catch {
      return countryCode;
    }
  };

  return (
    <div className="absolute top-full left-0 right-0 mt-2 z-50 overflow-hidden rounded-2xl bg-slate-900/90 border border-white/20 backdrop-blur-lg shadow-2xl transition-all duration-300">
      <ul className="py-1.5 max-h-64 overflow-y-auto">
        {suggestions.map((item, index) => {
          const isActive = index === activeIndex;
          const displayLabel = [
            item.name,
            item.state,
            item.country,
          ]
            .filter(Boolean)
            .join(', ');

          return (
            <li key={`${item.lat}-${item.lon}-${index}`}>
              <button
                type="button"
                onClick={() => onSelect(item)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between text-sm transition-colors duration-200 text-white ${
                  isActive
                    ? 'bg-white/20 font-medium'
                    : 'hover:bg-white/10'
                }`}
              >
                <span>{displayLabel}</span>
                <span className="text-lg" aria-hidden="true">
                  {getFlagEmoji(item.country)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
