import { useEffect, useState } from 'react'
import { ADMIN_CODE, ADMIN_KEY } from '../lib/site'
import {
  createProject,
  deleteProject,
  loadProjects,
  updateProject,
} from '../lib/projects'

const EMPTY = {
  name: '',
  year: String(new Date().getFullYear()),
  description: '',
  url: '',
  image: '',
  featured: false,
  archived: false,
}

export default function Admin() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(ADMIN_KEY) === '1')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editing, setEditing] = useState('')

  useEffect(() => {
    if (unlocked) loadProjects().then(setProjects)
  }, [unlocked])

  function unlock(event) {
    event.preventDefault()
    if (code === ADMIN_CODE) {
      sessionStorage.setItem(ADMIN_KEY, '1')
      setUnlocked(true)
      setError('')
      return
    }
    setError('Wrong code.')
  }

  function change(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function save(event) {
    event.preventDefault()
    if (!form.name.trim()) {
      setError('Name is required.')
      return
    }
    const payload = { ...form, name: form.name.trim() }
    try {
      const result = editing
        ? await updateProject(editing, payload)
        : await createProject(payload)
      setProjects(result.projects)
      setForm(EMPTY)
      setEditing('')
      setError('')
    } catch (err) {
      setError(err.message || 'Could not save project.')
    }
  }

  function edit(project) {
    setEditing(project.id)
    setForm({
      name: project.name || '',
      year: project.year || '',
      description: project.description || '',
      url: project.url || '',
      image: project.image || '',
      featured: Boolean(project.featured),
      archived: Boolean(project.archived),
    })
  }

  async function toggleArchive(project) {
    try {
      const result = await updateProject(project.id, { archived: !project.archived })
      setProjects(result.projects)
      setError('')
    } catch (err) {
      setError(err.message || 'Could not update project.')
    }
  }

  async function remove(project) {
    try {
      const result = await deleteProject(project.id)
      setProjects(result.projects)
      if (editing === project.id) {
        setEditing('')
        setForm(EMPTY)
      }
      setError('')
    } catch (err) {
      setError(err.message || 'Could not delete project.')
    }
  }

  if (!unlocked) {
    return (
      <div className="page">
        <form className="admin-gate" onSubmit={unlock}>
          <h1 className="section-title">admin</h1>
          <p className="section-sub">enter the code to manage projects.</p>
          <div className="field">
            <label htmlFor="code">code</label>
            <input
              id="code"
              type="password"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              autoComplete="off"
            />
          </div>
          {error ? <p className="error">{error}</p> : null}
          <div className="admin-actions">
            <button className="pill" type="submit">
              Unlock
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="admin-panel">
        <h1 className="section-title">admin</h1>
        <p className="section-sub">add projects and archive old ones. saves go live for everyone.</p>

        <form onSubmit={save}>
          <div className="field">
            <label htmlFor="name">name</label>
            <input id="name" value={form.name} onChange={(event) => change('name', event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="year">year</label>
            <input id="year" value={form.year} onChange={(event) => change('year', event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="description">description</label>
            <textarea
              id="description"
              value={form.description}
              onChange={(event) => change('description', event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="url">url</label>
            <input id="url" value={form.url} onChange={(event) => change('url', event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="image">image url</label>
            <input id="image" value={form.image} onChange={(event) => change('image', event.target.value)} />
          </div>
          <div className="check-row">
            <label>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => change('featured', event.target.checked)}
              />{' '}
              featured
            </label>
            <label>
              <input
                type="checkbox"
                checked={form.archived}
                onChange={(event) => change('archived', event.target.checked)}
              />{' '}
              archived
            </label>
          </div>
          {error ? <p className="error">{error}</p> : null}
          <div className="admin-actions">
            <button className="pill" type="submit">
              {editing ? 'Save project' : 'Add project'}
            </button>
            {editing ? (
              <button
                className="pill ghost"
                type="button"
                onClick={() => {
                  setEditing('')
                  setForm(EMPTY)
                }}
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div className="admin-list">
          {projects.map((project) => (
            <div className="admin-item" key={project.id}>
              <div>
                <strong>{project.name}</strong>
                <div>
                  <small>
                    {project.year}
                    {project.featured ? ' · featured' : ''}
                    {project.archived ? ' · archived' : ''}
                  </small>
                </div>
              </div>
              <div className="row-actions">
                <button className="pill ghost" type="button" onClick={() => edit(project)}>
                  Edit
                </button>
                <button className="pill ghost" type="button" onClick={() => toggleArchive(project)}>
                  {project.archived ? 'Unarchive' : 'Archive'}
                </button>
                <button className="pill ghost" type="button" onClick={() => remove(project)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
