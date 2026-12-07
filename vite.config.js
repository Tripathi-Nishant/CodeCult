import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Served from https://aviralmadhvan24.github.io/CodeCult/ on GitHub Pages,
  // so every built asset URL needs the repo name as a prefix.
  base: '/CodeCult/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
})
