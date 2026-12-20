import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ isSsrBuild }) => ({
  // Caminhos relativos: o site funciona em qualquer domínio ou subpasta.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    copyPublicDir: !isSsrBuild,
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    rollupOptions: isSsrBuild ? {} : { output: { format: 'iife' } },
  },
}))
