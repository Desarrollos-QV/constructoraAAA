import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-vendor', test: /node_modules[\\/]three/ },
            { name: 'motion-vendor', test: /node_modules[\\/](framer-motion|lenis)/ },
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom)/ },
          ],
        },
      },
    },
  },
})
