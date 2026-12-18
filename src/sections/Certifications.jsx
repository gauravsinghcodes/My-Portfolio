import { ArrowUpRight, Award, CodeXml, Orbit } from 'lucide-react'
import { codingMilestone, credentials, eventExperience } from '../data/profile'
import './certifications.css'

const icons = {
  'NASA Hackathon': Orbit,
  'Civora Nexus': CodeXml,
}

function Achievements() {
  return (
    <div className="achievement-highlights">
      <div>
        <h3>Problem solving</h3>
        <p className="coding-milestone">
          <strong>{codingMilestone.count}</strong>{' '}
          {codingMilestone.platform} problems solved in {codingMilestone.language}
        </p>
      </div>
      <div>
        <h3>Leadership &amp; event experience</h3>
        <ul className="event-list">
          {eventExperience.map(({ role, event, description }) => (
            <li key={event}>
              <h4><span>{role}</span> — {event}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Certifications() {
  return (
    <>
      <h2 id="certifications-title">Certifications &amp; achievements</h2>
      <ul className="credentials">
        {credentials.map(({ title, organization, period, url }) => {
          const Icon = icons[organization] ?? Award
          return (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer">
                <span className="credential-icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <span className="credential-issuer">{organization}</span>
                <span className="credential-period">{period}</span>
                <ArrowUpRight className="credential-arrow" size={22} aria-hidden="true" />
                <span className="sr-only">Opens in a new tab</span>
              </a>
            </li>
          )
        })}
      </ul>
      <Achievements />
    </>
  )
}
