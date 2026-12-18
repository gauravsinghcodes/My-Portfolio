import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { profile } from '../data/profile'
import SocialLinks from '../components/SocialLinks'
import ContactForm from '../components/ContactForm'

function EmailAddress() {
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (!feedback) return
    const timeout = setTimeout(() => setFeedback(''), 3000)
    return () => clearTimeout(timeout)
  }, [feedback])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFeedback('Email copied')
    } catch {
      setFeedback('Select the address to copy it manually.')
    }
  }

  return (
    <div className="my-5">
      <div className="flex items-center gap-2">
        <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
        <button className="icon-button" onClick={copyEmail} aria-label="Copy email" title="Copy email">
          {feedback === 'Email copied' ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </div>
      <p className="text-sm" role="status">{feedback}</p>
    </div>
  )
}

export default function Contact() {
  return (
    <div className="contact-grid">
      <div>
        <h2 id="contact-title">Get in touch</h2>
        <p className="max-w-sm">Have a project in mind? I’m based in {profile.location} and open to full-time, remote, and contract opportunities.</p>
        <EmailAddress />
        <SocialLinks />
      </div>
      <ContactForm />
    </div>
  )
}
