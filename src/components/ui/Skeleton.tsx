import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-white/10 rounded-xl ${className}`} />
  );
};

export const HeroSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-4">
      {/* Icon placeholder */}
      <Skeleton className="w-40 h-40 rounded-full" />
      {/* Temp placeholder */}
      <Skeleton className="w-36 h-28" />
      {/* High/Low placeholder */}
      <Skeleton className="w-52 h-5" />
      {/* City name placeholder */}
      <Skeleton className="w-64 h-8" />
      {/* Condition placeholder */}
      <Skeleton className="w-32 h-6" />
    </div>
  );
};

export const MetricSkeleton: React.FC = () => {
  return (
    <div className="backdrop-blur-md rounded-2xl border border-white/20 bg-white/10 p-4 flex flex-col justify-between h-[140px]">
      <div className="flex items-center gap-2">
        <Skeleton className="w-5 h-5 rounded-full" />
        <Skeleton className="w-16 h-3" />
      </div>
      <Skeleton className="w-20 h-8 mt-2" />
      <div className="mt-2 border-t border-white/10 pt-2">
        <Skeleton className="w-full h-4" />
      </div>
    </div>
  );
};

export const HourlySkeleton: React.FC = () => {
  return (
    <div className="flex flex-col w-full gap-2">
      <Skeleton className="w-32 h-4 mb-2.5" />
      <div className="flex gap-3.5 overflow-x-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="backdrop-blur-md rounded-2xl border border-white/20 bg-white/10 flex flex-col items-center justify-between p-3.5 min-w-[80px] h-[120px]"
          >
            <Skeleton className="w-10 h-3" />
            <Skeleton className="w-8 h-8 rounded-full my-2" />
            <Skeleton className="w-10 h-4" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const DailyRowSkeleton: React.FC = () => {
  return (
    <div className="backdrop-blur-md rounded-2xl border border-white/20 bg-white/10 p-4 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <Skeleton className="w-5 h-5 rounded-full" />
        <Skeleton className="w-24 h-4" />
      </div>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center justify-between py-2">
          <Skeleton className="w-12 h-4" />
          <Skeleton className="w-10 h-6" />
          <Skeleton className="flex-1 mx-4 h-2 rounded-full" />
          <Skeleton className="w-16 h-4" />
        </div>
      ))}
    </div>
  );
};
