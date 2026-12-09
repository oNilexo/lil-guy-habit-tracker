import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Calls to /api/... go to the Java backend, e.g. /api/state -> localhost:7070/state
    proxy: {
      '/api': {
        target: 'http://localhost:7070',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
