import {defineConfig} from 'vite'
export default defineConfig({
  base: './',
  server: {fs: {allow: ['.', '../common']}},
  build: {rollupOptions: {input: ['index.html','en/index.html','privacy-policy.html','en/privacy-policy.html']}}
})
