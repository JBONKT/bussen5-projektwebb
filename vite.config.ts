import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Project Pages URL: https://jbonkt.github.io/bussen5-projektwebb/
const pagesBase = '/bussen5-projektwebb/'
const base = process.env.GITHUB_PAGES === 'true' ? pagesBase : '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Inventering Bussen 5',
        short_name: 'Bussen 5',
        description: 'Hub och fältinventering för Bussen 5 (Sodexo 1751)',
        theme_color: '#1a3d45',
        background_color: '#f3f6f5',
        display: 'standalone',
        lang: 'sv',
        icons: [
          {
            src: `${base}favicon.svg`,
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,svg,woff2}'],
        navigateFallback: `${base}index.html`,
      },
    }),
  ],
  server: {
    // 0.0.0.0 so phone/tablet on same LAN can open hub and /falt
    host: true,
    port: 5174,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 4174,
    strictPort: true,
  },
})
