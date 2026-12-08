import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the root of https://claracfcfonseca.github.io/
// (repo must be named claracfcfonseca.github.io).
export default defineConfig({
  base: '/',
  plugins: [react()],
})
