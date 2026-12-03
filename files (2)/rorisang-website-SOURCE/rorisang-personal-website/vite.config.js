import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base + classic (non-module) script so the built site also opens by double-clicking index.html.
const classicScript = {
  name: 'classic-script',
  enforce: 'post',
  transformIndexHtml: (html) =>
    html.replace('<script type="module" crossorigin', '<script defer').replace('<link rel="stylesheet" crossorigin', '<link rel="stylesheet"'),
}

export default defineConfig({
  base: './',
  plugins: [react(), classicScript],
  build: {
    outDir: 'dist',
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'iife',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (a) => {
          const n = a.name || ''
          if (n.endsWith('.css')) return 'assets/css/[name]-[hash][extname]'
          if (/\.(woff2?|ttf|otf)$/.test(n)) return 'assets/fonts/[name]-[hash][extname]'
          return 'assets/other/[name]-[hash][extname]'
        },
      },
    },
  },
})
