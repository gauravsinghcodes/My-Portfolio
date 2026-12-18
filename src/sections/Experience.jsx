import { ArrowUpRight } from 'lucide-react'
import TechList from '../components/TechList'
import { experience } from '../data/work'

function InternshipProject({ project }) {
  return (
    <div className="job-project">
      <p className="job-project-type">{project.type}</p>
      <h4>{project.title}</h4>
      <p>{project.description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-6 text-sm">
        <a className="text-link" href={project.url} target="_blank" rel="noreferrer"
          aria-label={`${project.linkLabel} for ${project.title}`}>
          {project.linkLabel} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <>
      <h2 id="experience-title">Work experience</h2>
      {experience.map(job => (
        <article className="job" key={job.organization}>
          <div>
            <div className="flex items-center gap-4">
              <img src={job.logo} alt="" width="86" height="54" loading="lazy" />
              <div>
                <h3>{job.organization}</h3>
                <p className="mt-1 text-sm">{job.period}</p>
              </div>
            </div>
            <p className="job-role">{job.role}</p>
            <p className="mb-4 text-[.95rem]">{job.details}</p>
            <TechList items={job.tech} />
          </div>
          {job.project && <InternshipProject project={job.project} />}
        </article>
      ))}
    </>
  )
}
