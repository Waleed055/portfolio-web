import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  // Served from https://waleed055.github.io/portfolio-web/ on GitHub Pages
  base: '/portfolio-web/',
  plugins: [react(),tailwindcss(),
],
})
