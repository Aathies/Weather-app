import React from 'react';
import { HumidityCard } from './HumidityCard';
import { WindCard } from './WindCard';
import { VisibilityCard } from './VisibilityCard';
import { PressureCard } from './PressureCard';
import { UVIndexCard } from './UVIndexCard';
import { AirQualityCard } from './AirQualityCard';

export const MetricsGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
      <HumidityCard />
      <WindCard />
      <VisibilityCard />
      <PressureCard />
      <UVIndexCard />
      <AirQualityCard />
    </div>
  );
};
