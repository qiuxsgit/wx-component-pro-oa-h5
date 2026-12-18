import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: { rollupOptions: { input: resolve(import.meta.dirname, 'h5/oauth/callback/index.html') } },
})
