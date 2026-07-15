import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWeatherStore } from '../../store/weatherStore';
import { getTimeOfDay, getWeatherTheme } from '../../lib/weatherTheme';
import { getGradientConfig } from './gradientConfig';
import { ParticleCanvas } from './ParticleCanvas';

export const WeatherBackground: React.FC = () => {
  const { currentWeather } = useWeatherStore();
  const [themeState, setThemeState] = useState({
    gradientColors: ['#0369a1', '#0ea5e9', '#fbbf24'],
    particleType: 'none' as 'none' | 'rain' | 'snow' | 'drizzle' | 'haze',
    particleIntensity: 0,
  });

  useEffect(() => {
    if (!currentWeather) return;

    const weatherCode = currentWeather.weather[0]?.id || 800;
    const sunrise = currentWeather.sys.sunrise;
    const sunset = currentWeather.sys.sunset;
    const dt = currentWeather.dt;
    
    const timeOfDay = getTimeOfDay(sunrise, sunset, dt);
    const theme = getWeatherTheme(weatherCode, timeOfDay);
    const gradConfig = getGradientConfig(weatherCode, timeOfDay);

    setThemeState({
      gradientColors: gradConfig.colors,
      particleType: theme.particleType,
      particleIntensity: theme.particleIntensity,
    });
  }, [currentWeather]);

  // Construct background CSS
  const backgroundStyle = `linear-gradient(160deg, ${themeState.gradientColors.join(', ')})`;

  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden select-none">
      {/* Dynamic Gradient Layer with 2s crossfade transition */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={themeState.gradientColors.join('-')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full"
          style={{ background: backgroundStyle }}
        />
      </AnimatePresence>

      {/* Subtle color overlay for readability */}
      <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none" />

      {/* Particle Overlay */}
      <ParticleCanvas type={themeState.particleType} intensity={themeState.particleIntensity} />
    </div>
  );
};
