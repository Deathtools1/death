import seedData from '../../data/projects.json'
import { ADMIN_CODE } from './site'

function seedProjects() {
  return Array.isArray(seedData.projects) ? seedData.projects : []
}

export async function loadProjects() {
  try {
    const res = await fetch('/api/projects', { cache: 'no-store' })
    const type = res.headers.get('content-type') || ''
    if (res.ok && type.includes('application/json')) {
      const data = await res.json()
      if (Array.isArray(data.projects)) return data.projects
    }
  } catch {
    // Fall through to the last deployed project list.
  }

  return seedProjects()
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
  return data
}

export async function createProject(project) {
  return send('/api/projects', {
    method: 'POST',
    body: JSON.stringify(project),
  })
}

export async function updateProject(id, patch) {
  return send(`/api/projects/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  })
}

export async function deleteProject(id) {
  return send(`/api/projects/${id}`, { method: 'DELETE' })
}
