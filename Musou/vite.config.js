import {defineConfig} from 'vite'
export default defineConfig({
  base: './',
  cacheDir: '../node_modules/.vite/musou',
  server: {fs: {allow: ['.', '../common']}},
  build: {rollupOptions: {input: ['index.html','en/index.html','privacy-policy.html','en/privacy-policy.html']}}
})
