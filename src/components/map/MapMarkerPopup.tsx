import React from 'react';
import { Popup } from 'react-leaflet';
import type { CityMarker } from '../../data/cityMarkers';
import { useWeatherStore } from '../../store/weatherStore';
import { formatTemp } from '../../lib/utils';

interface MapMarkerPopupProps {
  city: CityMarker;
}

export const MapMarkerPopup: React.FC<MapMarkerPopupProps> = ({ city }) => {
  const { mapStore, units } = useWeatherStore();
  const temp = mapStore.cityMarkerWeather[city.name.toLowerCase()];

  return (
    <Popup className="custom-leaflet-popup">
      <div className="text-slate-900 p-1 flex flex-col gap-1 min-w-[120px] select-none text-xs font-inter">
        <span className="font-bold text-sm tracking-wide font-sora">{city.name}</span>
        {city.state && <span className="text-[10px] text-slate-500">{city.state}</span>}
        <div className="border-t border-slate-100 pt-1.5 flex items-center justify-between font-semibold mt-1">
          <span className="text-slate-600">Temp</span>
          <span className="text-slate-900 text-sm">
            {temp !== undefined ? formatTemp(temp, units) : '--'}
          </span>
        </div>
      </div>
    </Popup>
  );
};
