import { GithubIcon, InstagramIcon, LinkedinIcon } from './Icons'
import { profile } from '../data/profile'

const icons = { GitHub: GithubIcon, LinkedIn: LinkedinIcon, Instagram: InstagramIcon }

export default function SocialLinks() {
  return (
    <ul className="social-links flex items-center">
      {Object.entries(profile.socials).map(([name, href]) => {
        const Icon = icons[name]
        return (
          <li key={name}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}>
              <Icon className="size-[23px]" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
