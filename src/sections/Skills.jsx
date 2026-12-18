import { Braces, Database, KeyRound, PanelsTopLeft, Server, Wrench } from 'lucide-react'
import { skillGroups } from '../data/work'

const icons = {
  Programming: Braces,
  Frontend: PanelsTopLeft,
  Backend: Server,
  'Databases & storage': Database,
  'Authentication & APIs': KeyRound,
  'Tools & deployment': Wrench,
}

export default function Skills() {
  return (
    <>
      <h2 id="skills-title">Skills & technologies</h2>
      <ul className="skills-grid">
        {skillGroups.map(({ title, skills }) => {
          const Icon = icons[title] ?? Braces
          return (
            <li key={title}>
              <Icon size={25} />
              <h3>{title}</h3>
              <ul className="skill-list">
                {skills.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </li>
          )
        })}
      </ul>
    </>
  )
}
