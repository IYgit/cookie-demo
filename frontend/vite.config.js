import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true, // Allow external connections
    allowedHosts: [
      'localhost',
      '.ngrok.app',
      'web.api-cco.ngrok.app',
      'api-cco.ngrok.app'
    ],
  },
})
