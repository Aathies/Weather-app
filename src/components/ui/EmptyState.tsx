import React from 'react';
import { Search, Navigation } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface EmptyStateProps {
  onDetectLocation?: () => void;
  isLocating?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onDetectLocation,
  isLocating = false,
}) => {
  return (
    <div className="w-full max-w-md mx-auto p-4 select-none">
      <GlassCard className="p-8 text-center flex flex-col items-center justify-center gap-6">
        <div className="w-16 h-16 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-300 animate-pulse">
          <Search className="w-8 h-8" />
        </div>

        <div>
          <h3 className="text-xl font-light tracking-wide text-white font-sora">
            Welcome to AtmosAI
          </h3>
          <p className="text-sm text-white/70 mt-2 leading-relaxed">
            Search for any city in the world at the top, or let us locate you to show your local forecast.
          </p>
        </div>

        {onDetectLocation && (
          <button
            type="button"
            onClick={onDetectLocation}
            disabled={isLocating}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-500/30 border border-sky-400/40 text-xs font-semibold text-white hover:bg-sky-500/45 transition-all duration-300 shadow-md active:scale-95 disabled:opacity-50"
          >
            <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : ''}`} />
            <span>{isLocating ? 'Locating...' : 'Detect My Location'}</span>
          </button>
        )}
      </GlassCard>
    </div>
  );
};
