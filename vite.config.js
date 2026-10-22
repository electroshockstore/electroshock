import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    // PWA: service worker con autoUpdate (catálogo con precios/stock
    // cambiantes: siempre contenido fresco, sin prompts al usuario).
    // Genera manifest.webmanifest + sw.js en dist.
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['robots.txt', 'logotipo_tiny.webp'],
      manifest: {
        name: 'ElectroShock - Tecnología y Componentes PC',
        short_name: 'ElectroShock',
        description: 'Tu tienda de tecnología en Zona sur Buenos Aires. Componentes PC, gaming, periféricos y hardware.',
        theme_color: '#0a0a0f',
        background_color: '#0a0a0f',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // SPA en GitHub Pages (dominio custom): las navegaciones sirven index.
        navigateFallback: '/index.html',
        // Precache = SOLO app-shell (JS/CSS/HTML + iconos PWA). Las 987
        // imágenes del catálogo (~52MB) NO se precachean: van a caché
        // runtime (es-images) bajo demanda.
        globPatterns: [
          'assets/**/*.{js,css}',
          'index.html',
          '*.webmanifest',
          'pwa-*.png',
          'maskable-*.png',
          'robots.txt',
          'logotipo_tiny.webp',
        ],
        // JSON de datos: red primero (precios/stock frescos), caché de respaldo.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/data/'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'es-data',
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'es-images',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Vendors principales
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'react-core';
            }
            if (id.includes('react-router')) {
              return 'react-router';
            }
            if (id.includes('framer-motion')) {
              return 'framer-motion';
            }
            if (id.includes('lucide-react')) {
              return 'lucide-icons';
            }
            if (id.includes('recharts')) {
              return 'recharts';
            }
            if (id.includes('react-toastify')) {
              return 'toastify';
            }
            return 'vendor';
          }
          
          // CRÍTICO: Separar cada categoría en su propio chunk
          if (id.includes('src/data/categories/')) {
            const category = id.split('categories/')[1]?.split('.')[0];
            return category ? `category-${category}` : 'data';
          }

          // Header + búsqueda: se usan en TODAS las páginas. Chunk propio para
          // que no terminen fusionados con pc-builder y se carguen en el
          // critical path de Home/Catálogo.
          if (
            id.includes('src/components/layout/Header/') ||
            id.includes('src/hooks/useProductSearch') ||
            id.includes('src/hooks/useRecentSearches')
          ) {
            return 'header';
          }

          // Separar componentes grandes
          if (id.includes('src/components/PCBuilder/')) {
            return 'pc-builder';
          }
          
          if (id.includes('src/Modules/')) {
            const module = id.split('Modules/')[1]?.split('.')[0];
            return module ? `module-${module.toLowerCase()}` : 'modules';
          }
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
