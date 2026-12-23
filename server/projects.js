import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { get, put } from '@vercel/blob'
import seedData from '../data/projects.json' with { type: 'json' }

const ADMIN_CODE = 'death2026'
const BLOB_PATH = 'death-projects.json'
const ROOT = path.dirname(fileURLToPath(import.meta.url))
const FILE_CANDIDATES = [
  path.join(process.cwd(), 'data', 'projects.json'),
  path.join(ROOT, '..', 'data', 'projects.json'),
]

function seedProjects() {
  return Array.isArray(seedData.projects) ? seedData.projects : []
}

function onVercel() {
  return Boolean(process.env.VERCEL)
}

function blobEnabled() {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      process.env.BLOB_STORE_ID ||
      onVercel(),
  )
}

function blobAccessModes() {
  const preferred = process.env.BLOB_ACCESS === 'public' ? 'public' : 'private'
  return preferred === 'public' ? ['public', 'private'] : ['private', 'public']
}

function existingFile() {
  return FILE_CANDIDATES.find((file) => fs.existsSync(file)) || FILE_CANDIDATES[0]
}

function readFileProjects() {
  for (const file of FILE_CANDIDATES) {
    try {
      if (!fs.existsSync(file)) continue
      const parsed = JSON.parse(fs.readFileSync(file, 'utf8'))
      if (Array.isArray(parsed.projects)) return parsed.projects
    } catch {
      // Try the next path, then the bundled seed.
    }
  }
  return seedProjects()
}

async function readBlobProjects() {
  let lastError
  for (const access of blobAccessModes()) {
    try {
      const result = await get(BLOB_PATH, { access, useCache: false })
      if (!result || result.statusCode !== 200 || !result.stream) return null
      const parsed = await new Response(result.stream).json()
      return Array.isArray(parsed.projects) ? parsed.projects : []
    } catch (error) {
      lastError = error
    }
  }
  if (lastError) throw lastError
  return null
}

async function writeBlobProjects(projects) {
  const body = JSON.stringify({ projects }, null, 2)
  let lastError
  for (const access of blobAccessModes()) {
    try {
      await put(BLOB_PATH, body, {
        access,
        addRandomSuffix: false,
        allowOverwrite: true,
        cacheControlMaxAge: 60,
        contentType: 'application/json',
      })
      return projects
    } catch (error) {
      lastError = error
    }
  }
  throw lastError || new Error('Could not save projects')
}

export async function readProjects() {
  if (blobEnabled()) {
    try {
      const stored = await readBlobProjects()
      if (stored) return stored
      if (onVercel()) return seedProjects()
    } catch (error) {
      if (!onVercel()) throw error
      return seedProjects()
    }
  }
  return readFileProjects()
}

export async function writeProjects(projects) {
  if (blobEnabled()) {
    return writeBlobProjects(projects)
  }
  if (onVercel()) {
    throw new Error('Connect a Vercel Blob store to this project, then redeploy once.')
  }

  const file = existingFile()
  const dir = path.dirname(file)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(file, JSON.stringify({ projects }, null, 2))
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
  const id = parts[2] || url.searchParams.get('id')
  const code = req.headers['x-admin-code'] || url.searchParams.get('code')

  if (req.method === 'GET') {
    sendJson(res, 200, { projects: await readProjects() })
    return
  }

  if (!isAdmin(code)) {
    sendJson(res, 401, { error: 'Invalid code' })
    return
  }

  const projects = await readProjects()

  try {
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
      sendJson(res, 200, { projects: await writeProjects(projects), project })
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
      sendJson(res, 200, { projects: await writeProjects(projects), project: next })
      return
    }

    if (req.method === 'DELETE' && id) {
      const next = projects.filter((item) => item.id !== id)
      sendJson(res, 200, { projects: await writeProjects(next) })
      return
    }
  } catch (error) {
    sendJson(res, 503, {
      error: error.message || 'Could not save projects.',
    })
    return
  }

  sendJson(res, 405, { error: 'Method not allowed' })
}
