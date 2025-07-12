import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['vite.svg'],
    manifest: {
      name: 'Language Learning',
      short_name: 'LangLearn',
      description: 'Learn German through music and games',
      theme_color: '#ffffff',
      icons: [
        {
          src: 'vite.svg',
          sizes: '192x192',
          type: 'image/svg+xml',
        },
        {
          src: 'vite.svg',
          sizes: '512x512',
          type: 'image/svg+xml',
        },
      ],
    },
  })],
})
