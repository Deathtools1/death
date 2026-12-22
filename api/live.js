import { fetchLive, sendJson } from '../server/live.js'

export default async function handler(_req, res) {
  try {
    const payload = await fetchLive()
    sendJson(res, 200, payload)
  } catch (error) {
    sendJson(res, 500, { error: error.message || 'Failed to load live data' })
  }
}
