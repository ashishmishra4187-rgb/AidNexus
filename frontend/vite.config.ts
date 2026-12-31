import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'

const proxy = {
  '/ws': { target: 'ws://127.0.0.1:8080', ws: true },
  '/api': { target: 'http://127.0.0.1:8080', changeOrigin: true },
}
function validateHostedConfig(mode: string) {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const base = env.VITE_API_BASE_URL
  const api = base && URL.canParse(base) ? new URL(base) : null
  if (!api || api.protocol !== 'https:' || base !== api.origin + '/api' ||
      /^(localhost|127\..*|0\.0\.0\.0|\[::1\])$|\.(localhost|test|invalid|example)$|(^|\.)example\.(org|com|net)$/i.test(api.hostname)) {
    throw new Error('Set VITE_API_BASE_URL to the public HTTPS backend URL ending in /api, without a trailing slash.')
  }
  if (env.VITE_TILE_URL && !env.VITE_TILE_URL.startsWith('https://')) {
    throw new Error('Use HTTPS for VITE_TILE_URL.')
  }
}

export default defineConfig(({ command, mode }) => {
  if (command === 'build' && mode === 'hosted') validateHostedConfig(mode)
  return {
    devtools: false,
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    plugins: [react(), tailwindcss(), {
      name: 'offline-shell',
      apply: 'build',
      writeBundle({dir}) {
        if (!dir) return
        const assets = readdirSync(join(dir, 'assets')).filter(name => /\.(js|css|woff2|png|svg)$/.test(name))
        const files = ['/index.html','/delhi.svg','/aidnexus.svg','/relief-landscape.jpg','/favicon.svg', ...assets.map(name => '/assets/'+name)]
        const worker = readFileSync('offline-worker.js','utf8')
        writeFileSync(join(dir,'sw.js'), worker.replace('BUILD_ID',JSON.stringify(randomUUID())).replace('BUILD_FILES',JSON.stringify(files)))
      },
    }],
    server: { proxy },
    preview: { proxy },
  }
})
