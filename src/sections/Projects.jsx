import { useRef } from 'react'
import { ArrowUpRight, Expand, X } from 'lucide-react'
import { GithubIcon } from '../components/Icons'
import TechList from '../components/TechList'
import { projects } from '../data/work'
import './projects.css'

function ProjectPreview({ project }) {
  const dialog = useRef(null)

  return (
    <>
      <button className={`preview ${project.id}`} aria-label={`Enlarge ${project.title} screenshot`}
        aria-haspopup="dialog" onClick={() => dialog.current.showModal()}
      >
        <span className="preview-window">
          <img src={project.image} alt={project.alt} loading="lazy" />
        </span>
        <span className="expand"><Expand size={17} /></span>
      </button>
      <dialog className="screenshot" ref={dialog} aria-label={project.title}
        onClick={event => {
          if (event.target === dialog.current) dialog.current.close()
        }}
      >
        <div>
          <div className="flex items-center justify-between gap-3 px-4 py-2">
            <strong>{project.title}</strong>
            <button className="icon-button" aria-label="Close screenshot" onClick={() => dialog.current.close()}>
              <X size={21} />
            </button>
          </div>
          <img src={project.image} alt={project.alt} loading="lazy" />
        </div>
      </dialog>
    </>
  )
}
function ProjectCard({ project }) {
  return (
    <article className="project">
      <ProjectPreview project={project} />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <TechList items={project.tech} />
      <div className="mt-auto flex items-center gap-6 pt-6 text-sm">
        <a className="text-link" href={project.github} target="_blank" rel="noreferrer"
          aria-label={`${project.title} on GitHub`}>
          <GithubIcon className="size-[18px]" /> GitHub
        </a>
        <a className="text-link" href={project.demo} target="_blank" rel="noreferrer"
          aria-label={`${project.demoLabel} for ${project.title}`}>
          {project.demoLabel} <ArrowUpRight size={17} />
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  const runway = useRef(null)

  // Keep keyboard focus visible when tabbing into a card outside the clipped row.
  function revealFocusedCard(event) {
    if (!event.target.matches(':focus-visible')) return
    const grid = event.currentTarget
    if (getComputedStyle(grid).animationName === 'none') return
    const card = event.target.closest('.project').getBoundingClientRect()
    const bounds = runway.current.getBoundingClientRect()
    const offset = Math.min(0, card.left - bounds.left) + Math.max(0, card.right - bounds.right)
    if (Math.abs(offset) > 1) window.scrollBy({ top: offset, behavior: 'instant' })
  }

  return (
    <div className="projects-scroll" ref={runway} style={{ '--count': projects.length }}>
      <div className="projects-pin">
        <h2 id="projects-title" className="projects-heading">Selected projects</h2>
        <div className="project-grid" onFocus={revealFocusedCard}>
          {projects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </div>
  )
}
