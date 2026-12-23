import { handleProjectsApi } from '../server/projects.js'

function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

export default async function handler(req, res) {
  try {
    await handleProjectsApi(req, res, sendJson)
  } catch (error) {
    sendJson(res, 500, { error: error.message || 'Projects API failed' })
  }
}
