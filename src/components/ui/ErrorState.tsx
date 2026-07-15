import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <div className="w-full max-w-md mx-auto select-none p-4">
      <GlassCard className="p-8 text-center flex flex-col items-center justify-center gap-4 border-red-500/30 bg-red-950/10">
        <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
          <AlertCircle className="w-6 h-6" />
        </div>
        
        <h3 className="text-lg font-semibold tracking-wide text-white">Something went wrong</h3>
        
        <p className="text-sm text-white/80 leading-relaxed max-w-xs">
          {message}
        </p>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 border border-white/30 text-xs font-semibold text-white hover:bg-white/30 transition-all duration-300 shadow-md active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
        )}
      </GlassCard>
    </div>
  );
};
