import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      external: ['@tensorflow/tfjs', '@tensorflow/tfjs-tflite'],
      output: {
        globals: {
          '@tensorflow/tfjs': 'tf',
          '@tensorflow/tfjs-tflite': 'tflite'
        }
      }
    }
  },
  optimizeDeps: {
    exclude: ['@tensorflow/tfjs-tflite', '@tensorflow/tfjs']
  }
})
