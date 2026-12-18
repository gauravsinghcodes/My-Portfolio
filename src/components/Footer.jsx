import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="container-width flex flex-wrap items-center justify-between gap-4 text-sm">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <span className="footer-motto">Code like you mean it</span>
      <SocialLinks />
      <a className="icon-button button primary border border-[var(--accent)]" href="#home" aria-label="Back to top">
        <ArrowUp size={22} aria-hidden="true" />
      </a>
    </footer>
  )
}
