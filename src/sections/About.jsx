import { ArrowDown, CalendarDays, GraduationCap } from 'lucide-react'
import { education, profile } from '../data/profile'
import './about.css'

function Education() {
  return (
    <article className="education" aria-labelledby="education-title">
      <h3 id="education-title"><GraduationCap size={26} aria-hidden="true" /> Education</h3>
      <div>
        <p className="school">{education.school}</p>
        <p className="degree">{education.degree}</p>
      </div>
      <div className="education-details">
        <div>
          <p className="study-level">{education.status}</p>
          <p className="study-period"><CalendarDays size={16} aria-hidden="true" /> {education.period}</p>
        </div>
        <dl>
          <dt>CGPA</dt>
          <dd>{education.cgpa}</dd>
        </dl>
      </div>
    </article>
  )
}

export default function About() {
  return (
    <div className="about-grid">
      <div className="bio">
        <h2 id="about-title">About me</h2>
        {profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <a className="text-link" href="#experience">View experience <ArrowDown size={16} /></a>
      </div>
      <Education />
    </div>
  )
}
