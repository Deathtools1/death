import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fetchLive, sendJson } from './server/live.js'
import { handleProjectsApi } from './server/projects.js'

function apiPlugin() {
  const attach = (server) => {
    server.middlewares.use('/api/live', async (_req, res) => {
      try {
        sendJson(res, 200, await fetchLive())
      } catch (error) {
        sendJson(res, 500, { error: error.message || 'Failed to load live data' })
      }
    })

    server.middlewares.use('/api/projects', async (req, res) => {
      try {
        await handleProjectsApi(req, res, sendJson)
      } catch (error) {
        sendJson(res, 500, { error: error.message || 'Projects API failed' })
      }
    })
  }

  return {
    name: 'death-api',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

export default defineConfig({
  plugins: [react(), apiPlugin()],
  appType: 'spa',
  server: { port: 5180, strictPort: true },
  preview: { port: 5180, strictPort: true },
})
