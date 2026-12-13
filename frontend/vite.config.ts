/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: { setupFiles: ['src/test-setup.ts'] },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: { manualChunks: { konva: ['konva', 'react-konva'], react: ['react', 'react-dom'] } },
    },
  },
  server: {
    port: 5173,
    // the user manual is read from ../docs/manual
    fs: { allow: [path.resolve(__dirname, '..')] },
    proxy: {
      '/health': 'http://localhost:8000',
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
