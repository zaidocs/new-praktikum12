import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    proxy: {
      '/ci3_project_1': {
        target: 'http://localhost',
        changeOrigin: true,
      },
    },
  },
})