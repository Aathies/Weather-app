import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          // React core — tiny, loaded first
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Framer Motion animation library
          'vendor-motion': ['framer-motion'],
          // Recharts — only used on /weather
          'vendor-recharts': ['recharts'],
          // Leaflet + react-leaflet — heavy, only needed on /map
          'vendor-leaflet': ['leaflet', 'react-leaflet'],
          // Zustand state management
          'vendor-zustand': ['zustand'],
        },
      },
    },
  },
})
