import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ADMIN_CODE = 'death2026'
const ROOT = path.dirname(fileURLToPath(import.meta.url))
const FILE = path.join(ROOT, '..', 'data', 'projects.json')

function ensureFile() {
  const dir = path.dirname(FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify({ projects: [] }, null, 2))
  }
}

export function readProjects() {
  ensureFile()
  try {
    const parsed = JSON.parse(fs.readFileSync(FILE, 'utf8'))
    return Array.isArray(parsed.projects) ? parsed.projects : []
  } catch {
    return []
  }
}

export function writeProjects(projects) {
  ensureFile()
  fs.writeFileSync(FILE, JSON.stringify({ projects }, null, 2))
  return projects
}

export function isAdmin(code) {
  return String(code || '') === ADMIN_CODE
}

export function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      if (!raw) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch (error) {
        reject(error)
      }
    })
    req.on('error', reject)
  })
}

function cleanProject(input, fallbackId) {
  const now = Date.now()
  return {
    id: String(input.id || fallbackId || now),
    name: String(input.name || '').trim(),
    year: String(input.year || new Date().getFullYear()),
    description: String(input.description || '').trim(),
    url: String(input.url || '').trim(),
    image: String(input.image || '').trim(),
    featured: Boolean(input.featured),
    archived: Boolean(input.archived),
    updatedAt: now,
  }
}

export async function handleProjectsApi(req, res, sendJson) {
  const url = new URL(req.url || '/', 'http://localhost')
  let pathname = url.pathname
  if (!pathname.startsWith('/api/projects')) {
    pathname = `/api/projects${pathname === '/' ? '' : pathname}`
  }
  const parts = pathname.split('/').filter(Boolean)
  const id = parts[2]
  const code = req.headers['x-admin-code'] || url.searchParams.get('code')

  if (req.method === 'GET') {
    sendJson(res, 200, { projects: readProjects() })
    return
  }

  if (!isAdmin(code)) {
    sendJson(res, 401, { error: 'Invalid code' })
    return
  }

  const projects = readProjects()

  if (req.method === 'POST' && !id) {
    const body = await readBody(req)
    const project = cleanProject(body)
    if (!project.name) {
      sendJson(res, 400, { error: 'Name is required' })
      return
    }
    if (project.featured) {
      for (const item of projects) item.featured = false
    }
    projects.unshift(project)
    sendJson(res, 200, { projects: writeProjects(projects), project })
    return
  }

  if ((req.method === 'PATCH' || req.method === 'PUT') && id) {
    const body = await readBody(req)
    const index = projects.findIndex((item) => item.id === id)
    if (index < 0) {
      sendJson(res, 404, { error: 'Project not found' })
      return
    }
    const next = cleanProject({ ...projects[index], ...body, id })
    if (next.featured) {
      for (const item of projects) item.featured = false
    }
    projects[index] = next
    sendJson(res, 200, { projects: writeProjects(projects), project: next })
    return
  }

  if (req.method === 'DELETE' && id) {
    const next = projects.filter((item) => item.id !== id)
    sendJson(res, 200, { projects: writeProjects(next) })
    return
  }

  sendJson(res, 405, { error: 'Method not allowed' })
}
