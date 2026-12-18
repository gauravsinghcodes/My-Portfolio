import { ArrowDown, Mail, MapPin } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import Portrait from '../components/Portrait'
import { profile } from '../data/profile'
import './hero.css'

const canMoveLayers = window.matchMedia(
  '(prefers-reduced-motion: no-preference) and (hover: hover) and (min-width: 960px)'
)

function moveLayers(event) {
  if (event.pointerType !== 'mouse' || !canMoveLayers.matches) return

  const hero = event.currentTarget
  const bounds = hero.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - .5
  const y = (event.clientY - bounds.top) / bounds.height - .5
  hero.style.setProperty('--mouse-x', `${x * 14}px`)
  hero.style.setProperty('--mouse-y', `${y * 10}px`)
}

function resetLayers(event) {
  event.currentTarget.style.removeProperty('--mouse-x')
  event.currentTarget.style.removeProperty('--mouse-y')
}

export default function Hero() {
  const [firstName, lastName] = profile.name.split(' ')

  return (
    <div className="hero" onPointerMove={moveLayers} onPointerLeave={resetLayers}>
      <svg className="hero-word" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
        <text x="0" y="235" textLength="985" lengthAdjust="spacingAndGlyphs">GAURAV</text>
      </svg>
      <Portrait />
      <div className="hero-identity">
        <h1 id="home-title" aria-label={profile.name}>
          <span className="hero-line">{firstName}</span>{' '}
          <span className="hero-line">{lastName}<span>.</span></span>
        </h1>
        <p className="role">{profile.role}</p>
      </div>
      <p className="intro">{profile.intro}</p>
      <div className="hero-actions flex flex-wrap gap-3 sm:gap-4">
        <a className="button primary" href="#projects">View projects <ArrowDown size={18} /></a>
        <a className="button secondary" href="#contact"><Mail size={18} /> Get in touch</a>
      </div>
      <div className="hero-meta flex items-center">
        <SocialLinks />
        <span className="location"><MapPin size={17} /> {profile.location}</span>
      </div>
    </div>
  )
}
