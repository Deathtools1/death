import seedData from '../../data/projects.json'
import { ADMIN_CODE } from './site'

const LOCAL_KEY = 'death-projects'

function seedProjects() {
  return Array.isArray(seedData.projects) ? seedData.projects : []
}

function readLocal() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLocal(projects) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(projects))
}

function isLocalHost() {
  return location.hostname === 'localhost' || location.hostname === '127.0.0.1'
}

export async function loadProjects() {
  try {
    const res = await fetch('/api/projects', { cache: 'no-store' })
    const type = res.headers.get('content-type') || ''
    if (res.ok && type.includes('application/json')) {
      const data = await res.json()
      if (Array.isArray(data.projects)) {
        writeLocal(data.projects)
        return data.projects
      }
    }
  } catch {
    // Fall through to the deployed JSON, then the last local copy.
  }

  const seeded = seedProjects()
  if (seeded.length) return seeded
  return isLocalHost() ? readLocal() : []
}

async function send(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-code': ADMIN_CODE,
      ...(options.headers || {}),
    },
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Request failed')
  if (Array.isArray(data.projects)) writeLocal(data.projects)
  return data
}

function localCreate(project) {
  const projects = readLocal()
  const next = {
    ...project,
    id: String(Date.now()),
    featured: Boolean(project.featured),
    archived: Boolean(project.archived),
  }
  if (next.featured) projects.forEach((item) => { item.featured = false })
  const list = [next, ...projects]
  writeLocal(list)
  return { projects: list, project: next }
}

export async function createProject(project) {
  try {
    return await send('/api/projects', {
      method: 'POST',
      body: JSON.stringify(project),
    })
  } catch (error) {
    if (isLocalHost()) return localCreate(project)
    throw error
  }
}

export async function updateProject(id, patch) {
  try {
    return await send(`/api/projects/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    })
  } catch (error) {
    if (!isLocalHost()) throw error
    const projects = readLocal().map((item) =>
      item.id === id ? { ...item, ...patch, id } : item,
    )
    if (patch.featured) {
      projects.forEach((item) => {
        if (item.id !== id) item.featured = false
      })
    }
    writeLocal(projects)
    return { projects }
  }
}

export async function deleteProject(id) {
  try {
    return await send(`/api/projects/${id}`, { method: 'DELETE' })
  } catch (error) {
    if (!isLocalHost()) throw error
    const projects = readLocal().filter((item) => item.id !== id)
    writeLocal(projects)
    return { projects }
  }
}

