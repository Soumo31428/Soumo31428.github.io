import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: false,
      includeAssets: ['favicon.webp', 'pwa-icon-192.png', 'pwa-icon-512.png'],
      workbox: {
        globPatterns: ['**/*.{css,html,ico,js,png,svg,webmanifest,webp,woff2}'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },
    }),
  ],
  server: {
    host: true,
    allowedHosts: ['.monkeycode-ai.live'],
  },
  preview: {
    host: true,
    allowedHosts: ['.monkeycode-ai.live'],
  },
  resolve: {
    alias: {
      'react-icons/si': fileURLToPath(
        new URL('./node_modules/react-icons/si/index.js', import.meta.url)
      ),
      'react-icons/tb': fileURLToPath(
        new URL('./node_modules/react-icons/tb/index.js', import.meta.url)
      ),
    },
  },
  base: './',
  build: {
    assetsDir: 'assets',
    minify: 'terser',
    terserOptions: {
      compress: {},
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
})
