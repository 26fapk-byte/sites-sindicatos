import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { sites } from './src/sites/index.ts'

const site = process.env.SITE ?? 'sintrajf'
const cfg = sites[site]
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'seo-por-site',
      transformIndexHtml: (html) =>
        html
          .replaceAll('%TITULO%', esc(cfg.seo.titulo))
          .replaceAll('%DESCRICAO%', esc(cfg.seo.descricao))
          .replaceAll('%COR%', cfg.cores.primaria)
          .replaceAll('%FAVICON%', cfg.logo ? '<link rel="icon" type="image/png" href="./favicon.png"><link rel="apple-touch-icon" href="./apple-touch-icon.png">' : ''),
    },
  ],
  base: './',
  publicDir: `public/${site}`,
  define: { __SITE__: JSON.stringify(site) },
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  build: { outDir: `dist/${site}`, emptyOutDir: true },
})
