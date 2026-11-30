import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// DEMO=1 builds the public demo with placeholder content from src/data.demo.js
const demo =
  !!process.env.DEMO ||
  // the template's own Vercel deployment shows the demo; forks build with their own data.js
  (process.env.VERCEL_GIT_REPO_OWNER === 'malik-mueez' && process.env.VERCEL_GIT_REPO_SLUG === 'scroll-portfolio-template')

const demoContent = {
  name: 'demo-content',
  transformIndexHtml: (html) =>
    html
      .replace(/<title>.*<\/title>/, '<title>Malik Mueez — Portfolio template demo</title>')
      .replace(/(<meta (?:name="description"|property="og:\w+") content=")[^"]*"/g, (m, start) =>
        m.includes('og:type') ? m : `${start}Demo of an open-source horizontal-scroll portfolio template (React + WebGL)."`),
}

export default defineConfig({
  // '/' by default; set BASE_PATH (e.g. '/<repo>/') when serving from a sub-path
  base: process.env.BASE_PATH || '/',
  plugins: [react(), demo && demoContent],
  resolve: {
    alias: demo
      ? [{ find: /^\.\.?\/data$/, replacement: fileURLToPath(new URL('./src/data.demo.js', import.meta.url)) }]
      : [],
  },
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
    reportCompressedSize: true,
  },
})
