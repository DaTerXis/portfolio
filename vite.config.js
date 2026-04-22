import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
  
export default defineConfig({
  plugins: [react()],
  base: '/B-POR-200-LYN-1-1-portfolio-25/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          fiber: ['@react-three/fiber', '@react-three/drei'],
          motion: ['framer-motion', 'gsap'],
        }
      }
    }
  }
})