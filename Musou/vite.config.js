import {defineConfig} from 'vite'
import {prerender} from '../.github/scripts/prerender.mjs'
export default defineConfig({
  plugins:[prerender()],
  base: './',
  cacheDir: '../node_modules/.vite/musou',
  server: {fs: {allow: ['.', '../common']}},
  build: {rollupOptions: {input: ['index.html','en/index.html','privacy-policy.html','en/privacy-policy.html']}}
})
