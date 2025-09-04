import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      external: [],
      output: {
        manualChunks: {
          spline: ['@splinetool/runtime', '@splinetool/react-spline']
        }
      }
    }
  },
  optimizeDeps: {
    include: ['@splinetool/runtime', '@splinetool/react-spline'],
    esbuildOptions: {
      target: 'esnext'
    }
  },
  resolve: {
    dedupe: ['@splinetool/runtime']
  }
});