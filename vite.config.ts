import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    chunkSizeWarningLimit: 650,
  },
  server: {
    host: true,
    allowedHosts: true,
    watch: {
      ignored: [/\.pdf$/i],
    },
  },
})
