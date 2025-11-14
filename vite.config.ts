import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // This proxy is for local development to forward API requests
    // to the Vercel serverless functions environment (or a custom server).
    proxy: {
      '/api': {
        target: 'http://localhost:3001', // You can run a separate server for API logic
        changeOrigin: true,
      },
    },
  },
})
