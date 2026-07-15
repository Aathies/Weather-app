import React from 'react';
import { cn } from '../../lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        'backdrop-blur-md rounded-2xl border transition-all duration-300',
        'bg-white/10 border-white/20 text-white',
        'hover:bg-white/15 hover:border-white/30',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
