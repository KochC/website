import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public')

// Vite dev resolves exact files from public/ but not directory indexes, so
// /apps/cronlet/ falls through to the SPA root instead of the static page.
// Rewrite directory URLs to their index.html, matching GitHub Pages.
function publicDirectoryIndex() {
  return {
    name: 'public-directory-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url?.split('?')[0] ?? ''
        if (url !== '/' && url.endsWith('/')) {
          const file = path.join(PUBLIC_DIR, decodeURIComponent(url), 'index.html')
          if (existsSync(file)) req.url = `${url}index.html${req.url.slice(url.length)}`
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [vue(), publicDirectoryIndex()],
})
