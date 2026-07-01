import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for the CRM frontend
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,       // Frontend runs on this port
    open: true,       // Auto-open browser when you run 'npm run dev'
  }
})
