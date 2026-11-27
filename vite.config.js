import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Garante caminhos relativos perfeitos para deploy no GitHub Pages
  server: {
    port: 3000,
    open: false,
  }
})
