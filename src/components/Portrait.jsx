import portrait from '../assets/gaurav-transparent.png'
import { profile } from '../data/profile'

export default function Portrait() {
  return (
    <div className="hero-portrait">
      <img src={portrait} alt={profile.name} width="1288" height="1221" fetchPriority="high" />
    </div>
  )
}
