import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { fetchGeocode } from '../../lib/api';
import type { GeoResult } from '../../types';
import { SearchSuggestions } from './SearchSuggestions';
import { VoiceSearch } from './VoiceSearch';
import { useWeather } from '../../hooks/useWeather';

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeoResult[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const debouncedQuery = useDebounce(query, 400);
  const { searchCity } = useWeather();
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Fetch autocomplete suggestions
  useEffect(() => {
    const getSuggestions = async () => {
      if (debouncedQuery.trim().length < 3) {
        setSuggestions([]);
        return;
      }
      try {
        const results = await fetchGeocode(debouncedQuery);
        setSuggestions(results || []);
        setShowSuggestions(true);
        setActiveIndex(-1);
      } catch (err) {
        console.error('Failed fetching geocodes', err);
      }
    };
    getSuggestions();
  }, [debouncedQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && activeIndex < suggestions.length) {
      handleSelect(suggestions[activeIndex]);
    } else if (query.trim()) {
      searchCity(query);
      setShowSuggestions(false);
    }
  };

  const handleSelect = (item: GeoResult) => {
    const displayLabel = item.name + (item.state ? `, ${item.state}` : '') + `, ${item.country}`;
    setQuery(displayLabel);
    searchCity(displayLabel);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1 >= suggestions.length ? 0 : prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 < 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto z-40">
      <form onSubmit={handleSubmit} className="flex gap-2 items-center">
        <div className="relative flex-1 group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search any city in the world..."
            className="w-full pl-11 pr-10 py-3 rounded-full text-white bg-white/10 border border-white/20 placeholder-white/60 focus:bg-white/15 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/30 backdrop-blur-md transition-all duration-300 shadow-lg text-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 group-focus-within:text-white transition-colors duration-300" />
          
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(''); setSuggestions([]); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors duration-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <VoiceSearch onResult={(text) => { setQuery(text); searchCity(text); }} />
      </form>

      <SearchSuggestions
        suggestions={suggestions}
        activeIndex={activeIndex}
        onSelect={handleSelect}
        visible={showSuggestions}
      />
    </div>
  );
};
