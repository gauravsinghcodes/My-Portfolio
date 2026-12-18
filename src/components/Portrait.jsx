import small from '../assets/gaurav-640.webp'
import medium from '../assets/gaurav-960.webp'
import large from '../assets/gaurav-1288.webp'
import { profile } from '../data/profile'

export default function Portrait() {
  return (
    <div className="hero-portrait">
      {/* Keep the candidates and sizes in sync with the preload in index.html. */}
      <img
        src={large}
        srcSet={`${small} 640w, ${medium} 960w, ${large} 1288w`}
        sizes="(max-width: 700px) min(68vw, 355px), (max-width: 959px) 440px, min(48vw, clamp(365px, 81vh, 807px))"
        alt={profile.name}
        width="1288"
        height="1221"
        fetchPriority="high"
      />
    </div>
  )
}
