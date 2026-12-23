import { ADMIN_CODE } from './site'

const LOCAL_KEY = 'death-projects'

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

export async function loadProjects() {
  try {
    const res = await fetch('/api/projects', { cache: 'no-store' })
    if (res.ok) {
      const data = await res.json()
      const projects = Array.isArray(data.projects) ? data.projects : []
      writeLocal(projects)
      return projects
    }
  } catch {
    // Use the last local copy when the API is unavailable.
  }
  return readLocal()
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

export async function createProject(project) {
  try {
    return await send('/api/projects', {
      method: 'POST',
      body: JSON.stringify(project),
    })
  } catch {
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
}

export async function updateProject(id, patch) {
  try {
    return await send(`/api/projects/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    })
  } catch {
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
  } catch {
    const projects = readLocal().filter((item) => item.id !== id)
    writeLocal(projects)
    return { projects }
  }
}
