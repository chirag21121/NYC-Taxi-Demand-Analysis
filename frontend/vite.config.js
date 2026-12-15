import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Use pure-WASM rollup to avoid native .node binary (blocked by Application Control)
    },
  },
})
