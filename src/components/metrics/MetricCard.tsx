import React from 'react';
import { GlassCard } from '../ui/GlassCard';

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  icon,
  label,
  value,
  subValue,
  className = '',
}) => {
  return (
    <GlassCard className={`p-4 flex flex-col justify-between h-full min-h-[140px] ${className}`}>
      <div className="flex items-center gap-2 text-white/60">
        <span className="text-white/70" aria-hidden="true">{icon}</span>
        <span className="text-xs uppercase tracking-widest font-semibold">{label}</span>
      </div>
      
      <div className="mt-2.5">
        <span className="text-2xl font-semibold">{value}</span>
      </div>

      {subValue && (
        <div className="mt-2 text-xs text-white/80 border-t border-white/10 pt-2 line-clamp-2">
          {subValue}
        </div>
      )}
    </GlassCard>
  );
};
