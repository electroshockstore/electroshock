import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return undefined;

          const path = id.replace(/\\/g, '/');

          if (/\/node_modules\/(react|react-dom|scheduler|react-is)\//.test(path)) {
            return 'react-core';
          }
          if (/\/node_modules\/(react-router|react-router-dom|@remix-run\/router)\//.test(path)) {
            return 'react-router';
          }
          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(path)) {
            return 'framer-motion';
          }
          if (/\/node_modules\/lucide-react\//.test(path)) {
            return 'lucide-icons';
          }
          // recharts and its private dependency tree are only reachable from the
          // lazily imported PriceChart, so let Rollup keep them in that chunk.
          if (/\/node_modules\/(recharts|recharts-scale|react-smooth|victory-vendor|d3-[a-z0-9-]+|internmap|lodash|clsx|eventemitter3|tiny-invariant)\//.test(path)) {
            return undefined;
          }
          return 'vendor';
        }
      }
    },
    minify: 'esbuild',
    chunkSizeWarningLimit: 250,
    cssCodeSplit: true,
    sourcemap: false,
    target: 'es2020',
    reportCompressedSize: false,
    commonjsOptions: {
      transformMixedEsModules: true
    }
  },
  server: {
    port: 3000,
    open: true
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
  esbuild: {
    logOverride: { 'this-is-undefined-in-esm': 'silent' },
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
  }
})
