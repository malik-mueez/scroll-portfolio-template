import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// DEMO=1 builds the public demo with placeholder content from src/data.demo.js
const demo = !!process.env.DEMO

const demoContent = {
  name: 'demo-content',
  transformIndexHtml: (html) =>
    html
      .replace(/<title>.*<\/title>/, '<title>Alex Carter — Portfolio template demo</title>')
      .replace(/(<meta (?:name="description"|property="og:\w+") content=")[^"]*"/g, (m, start) =>
        m.includes('og:type') ? m : `${start}Demo of an open-source horizontal-scroll portfolio template (React + WebGL)."`),
}

export default defineConfig({
  // '/' for Vercel/Netlify; the GitHub Pages workflow sets BASE_PATH to '/<repo>/'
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
