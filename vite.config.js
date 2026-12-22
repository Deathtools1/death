import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fetchLive, sendJson } from './server/live.js'

function liveApi() {
  const attach = (server) => {
    server.middlewares.use('/api/live', async (_req, res) => {
      try {
        sendJson(res, 200, await fetchLive())
      } catch (error) {
        sendJson(res, 500, { error: error.message || 'Failed to load live data' })
      }
    })
  }

  return {
    name: 'live-api',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

export default defineConfig({
  plugins: [react(), liveApi()],
  server: { port: 5180, strictPort: true },
  preview: { port: 5180, strictPort: true },
})
