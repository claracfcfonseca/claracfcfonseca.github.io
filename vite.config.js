import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://claracfcfonseca.github.io/portifolio/ on GitHub Pages.
// Change base to '/' if moved to a custom domain or a <user>.github.io repo.
export default defineConfig({
  base: '/portifolio/',
  plugins: [react()],
})
