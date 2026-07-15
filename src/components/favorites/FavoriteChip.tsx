import React from 'react';
import { X, MapPin } from 'lucide-react';
import { formatTemp } from '../../lib/utils';

interface FavoriteChipProps {
  city: string;
  temp: number | undefined;
  isActive: boolean;
  units: 'metric' | 'imperial';
  onClick: () => void;
  onRemove: (e: React.MouseEvent) => void;
}

export const FavoriteChip: React.FC<FavoriteChipProps> = ({
  city,
  temp,
  isActive,
  units,
  onClick,
  onRemove,
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-all duration-300 backdrop-blur-md select-none group h-8 ${
        isActive
          ? 'bg-white/25 border-white/40 text-white shadow-md scale-105'
          : 'bg-white/10 border-white/10 text-white/80 hover:bg-white/15 hover:border-white/25 hover:text-white'
      }`}
    >
      {isActive && <MapPin className="w-3 h-3 text-sky-300 animate-bounce" />}
      
      <span className="capitalize">{city}</span>

      {temp !== undefined && (
        <span className="opacity-75 font-semibold">
          {formatTemp(temp, units)}
        </span>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(e);
        }}
        className="opacity-0 group-hover:opacity-100 hover:bg-white/10 p-0.5 rounded-full transition-all duration-200"
        title={`Remove ${city} from favorites`}
      >
        <X className="w-3 h-3 text-white/60 hover:text-white" />
      </button>
    </div>
  );
};
