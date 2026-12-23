import { useEffect, useState } from 'react'
import { loadProjects } from '../lib/projects'

function ProjectCard({ project }) {
  const featured = Boolean(project.image)
  const inner = featured ? (
    <>
      <img className="cover" src={project.image} alt="" />
      <span className="featured-shade" />
      <span className="featured-body">
        <span className="featured-top">
          <span className="lead-icon">
            <img src={project.image} alt="" />
          </span>
          <span className="name-row">
            <span className="project-name">{project.name}</span>
            <span className="project-year">{project.year}</span>
          </span>
          {project.url ? <span className="project-arrow" aria-hidden="true">↗</span> : null}
        </span>
        <span className="project-desc">{project.description}</span>
      </span>
    </>
  ) : (
    <>
      <span className="lead-icon">{project.name.slice(0, 1)}</span>
      <span>
        <span className="name-row">
          <span className="project-name">{project.name}</span>
          <span className="project-year">{project.year}</span>
        </span>
        <span className="project-desc">{project.description}</span>
      </span>
      <span aria-hidden="true">{project.url ? '↗' : ''}</span>
    </>
  )

  const className = featured ? 'featured' : 'compact'
  if (project.url) {
    return (
      <a className={className} href={project.url} target="_blank" rel="noreferrer">
        {inner}
      </a>
    )
  }
  return <div className={className}>{inner}</div>
}

export default function Projects() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const refresh = () => loadProjects().then(setProjects)
    refresh()
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [])

  const live = projects.filter((item) => !item.archived)
  const archived = projects.filter((item) => item.archived)
  const featured = live.filter((item) => item.featured)
  const rest = live.filter((item) => !item.featured)
  const ordered = [...featured, ...rest]

  return (
    <div className="page">
      <h1 className="section-title">projects</h1>
      <p className="section-sub">things i&apos;ve shipped or helped ship.</p>

      {!live.length && !archived.length ? (
        <p className="empty">No projects yet.</p>
      ) : (
        <div className="projects-list">
          {ordered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {archived.length ? (
        <details className="archive">
          <summary>
            archived projects <span className="archive-count">{archived.length}</span>
          </summary>
          <div className="archive-list">
            {archived.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </details>
      ) : null}
    </div>
  )
}
