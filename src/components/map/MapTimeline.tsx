import React, { useState } from 'react';
import { Play, Pause, Info } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { toast } from 'sonner';

export const MapTimeline: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeIndex, setTimeIndex] = useState(0);

  const steps = [
    { label: 'Now', delay: '0h' },
    { label: 'Thu 16', delay: '+24h' },
    { label: 'Fri 17', delay: '+48h' },
    { label: 'Sat 18', delay: '+72h' },
    { label: 'Sun 19', delay: '+96h' },
    { label: 'Mon 20', delay: '+120h' },
  ];

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    toast.info('Live data shown — forecast tile animations are locked to OpenWeatherMap paid plans', {
      icon: <Info className="w-4 h-4 text-sky-400" />,
    });
  };

  const handleIndexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const idx = parseInt(e.target.value);
    setTimeIndex(idx);
    toast.info(`Forecasting ${steps[idx].label} (${steps[idx].delay}) — paid API credentials needed to shift weather overlays in real-time.`, {
      id: 'timeline-toast',
    });
  };

  return (
    <GlassCard className="p-3 w-full max-w-xl mx-auto shadow-2xl flex items-center gap-4 select-none text-white">
      {/* Play/Pause action */}
      <button
        type="button"
        onClick={handlePlayToggle}
        className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all active:scale-95 flex-shrink-0"
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
      </button>

      {/* Progress slider bar */}
      <div className="flex-1 flex flex-col gap-1.5">
        <input
          type="range"
          min="0"
          max={steps.length - 1}
          value={timeIndex}
          onChange={handleIndexChange}
          className="w-full accent-sky-400 cursor-pointer bg-white/10 h-1 rounded-full"
        />
        
        {/* Step ticks */}
        <div className="flex justify-between text-[9px] text-white/50 font-bold px-1">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center gap-0.5">
              <span className={idx === timeIndex ? 'text-sky-300 font-semibold' : ''}>
                {step.label}
              </span>
              <span className="opacity-60 text-[8px]">{step.delay}</span>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};
