import React from 'react';
import { Toaster as SonnerToaster } from 'sonner';

export const Toaster: React.FC = () => {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          color: '#ffffff',
          backdropFilter: 'blur(12px)',
          borderRadius: '16px',
        },
      }}
      richColors
    />
  );
};
