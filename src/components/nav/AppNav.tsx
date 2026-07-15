import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CloudSun, Map } from 'lucide-react';
import { UnitToggle } from '../ui/UnitToggle';
import { ShareCard } from '../ui/ShareCard';

export const AppNav: React.FC = () => {
  const location = useLocation();
  const isMapRoute = location.pathname === '/map';

  return (
    <nav className="sticky top-0 z-50 w-full h-16 bg-slate-950/40 border-b border-white/10 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between text-white select-none">
      {/* Brand Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400">
          <CloudSun className="w-5 h-5 animate-pulse" />
        </div>
        <span className="font-semibold text-base tracking-wide font-sora hidden sm:inline-block">
          AtmosAI
        </span>
      </div>

      {/* Navigation Links */}
      <div className="flex gap-4 md:gap-6">
        <NavLink
          to="/weather"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-all duration-300 ${
              isActive
                ? 'border-sky-400 text-white font-semibold'
                : 'border-transparent text-white/50 hover:text-white/80'
            }`
          }
        >
          <CloudSun className="w-4 h-4" />
          <span>Weather</span>
        </NavLink>

        <NavLink
          to="/map"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-all duration-300 ${
              isActive
                ? 'border-sky-400 text-white font-semibold'
                : 'border-transparent text-white/50 hover:text-white/80'
            }`
          }
        >
          <Map className="w-4 h-4" />
          <span>Weather Map</span>
        </NavLink>
      </div>

      {/* Right Side Utility Actions */}
      <div className="flex items-center gap-3">
        <UnitToggle />
        {!isMapRoute && <ShareCard />}
      </div>
    </nav>
  );
};
