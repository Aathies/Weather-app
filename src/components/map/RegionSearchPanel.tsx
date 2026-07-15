import React, { useState } from 'react';
import { Search, MapPin, Filter, BarChart } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import { REGION_INFO } from '../../data/regionData';
import { GlassCard } from '../ui/GlassCard';
import { RegionStatsCard } from './RegionStatsCard';
import L from 'leaflet';
import { toast } from 'sonner';

interface RegionSearchPanelProps {
  mapInstance: L.Map | null;
}

export const RegionSearchPanel: React.FC<RegionSearchPanelProps> = ({ mapInstance }) => {
  const { mapStore, updateMapStore } = useWeatherStore();
  const { selectedCountry, selectedState, temperatureFilter } = mapStore;
  const map = mapInstance;

  const countries = ['India', 'United Kingdom', 'United States', 'Japan', 'Australia', 'South Africa', 'Brazil', 'Egypt'];
  const statesByCountry: Record<string, string[]> = {
    'India': ['Tamil Nadu', 'Kerala', 'Maharashtra', 'Karnataka', 'Delhi', 'Gujarat', 'Rajasthan', 'West Bengal', 'Uttar Pradesh', 'Madhya Pradesh', 'Jammu and Kashmir', 'Goa'],
    'United States': ['New York'],
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateMapStore({ selectedCountry: e.target.value, selectedState: '' });
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateMapStore({ selectedState: e.target.value });
  };

  const handleFlyTo = () => {
    const target = selectedState || selectedCountry;
    if (!target) {
      toast.warning('Please select a country or state first');
      return;
    }

    const info = REGION_INFO[target];
    if (info) {
      map.flyTo(info.center, info.zoom, { animate: true, duration: 1.5 });
      toast.success(`Panning map to ${target}`);
    } else {
      toast.error(`Coordinate data not found for ${target}`);
    }
  };

  const handleFilterChange = (filter: typeof mapStore['temperatureFilter']) => {
    updateMapStore({ temperatureFilter: filter });
  };

  return (
    <GlassCard className="p-4 w-full flex flex-col gap-4 text-white select-none max-h-full overflow-y-auto">
      {/* Region Selector */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <MapPin className="w-4 h-4 text-sky-400" />
          <span className="text-xs uppercase tracking-widest font-semibold">Region Finder</span>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-white/60">Country</span>
            <select
              value={selectedCountry}
              onChange={handleCountryChange}
              className="bg-slate-900/80 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
            >
              <option value="">Select Country</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {selectedCountry && statesByCountry[selectedCountry] && (
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-white/60">State / Province</span>
              <select
                value={selectedState}
                onChange={handleStateChange}
                className="bg-slate-900/80 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-400"
              >
                <option value="">Select State</option>
                {statesByCountry[selectedCountry].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={handleFlyTo}
            className="w-full py-2 rounded-full bg-sky-500/25 border border-sky-400/40 text-xs font-semibold hover:bg-sky-500/40 transition active:scale-95 mt-1.5"
          >
            Fly to Region
          </button>
        </div>
      </div>

      {/* Temperature Climate Filters */}
      <div className="flex flex-col gap-3 border-t border-white/10 pt-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-sky-400" />
          <span className="text-xs uppercase tracking-widest font-semibold">Climate Ranges</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          {(['all', 'hot', 'warm', 'mild', 'cool', 'cold'] as const).map((filter) => {
            const isActive = temperatureFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                className={`py-1.5 px-2 rounded-lg border text-center capitalize transition active:scale-95 font-medium ${
                  isActive
                    ? 'bg-sky-500/25 border-sky-400 text-sky-300 font-semibold'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/70'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Climate Stats Card */}
      {(selectedState || selectedCountry) && (
        <div className="border-t border-white/10 pt-3 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <BarChart className="w-4 h-4 text-sky-400" />
            <span className="text-xs uppercase tracking-widest font-semibold">Climate Stats</span>
          </div>
          <RegionStatsCard region={selectedState || selectedCountry} />
        </div>
      )}
    </GlassCard>
  );
};
export default RegionSearchPanel;
