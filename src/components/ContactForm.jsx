import { useState } from 'react'
import { ArrowUpRight, LoaderCircle } from 'lucide-react'
import { limits, validateContact } from '../../shared/contact'
import { profile } from '../data/profile'

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject' },
  { name: 'message', label: 'Message', as: 'textarea' },
]

async function submitMessage(values) {
  const response = await fetch(import.meta.env.VITE_API_URL || '/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(30000),
  })
  return response.ok && (await response.json()).success === true
}

export default function ContactForm() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [draft, setDraft] = useState('')
  const [messageLength, setMessageLength] = useState(0)
  const sending = status === 'sending'

  function handleInput({ target }) {
    if (target.name === 'message') setMessageLength(target.value.length)
    if (errors[target.name]) setErrors({ ...errors, [target.name]: undefined })
    if (!sending) setStatus('idle')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const { values, errors } = validateContact(Object.fromEntries(new FormData(form)))
    setErrors(errors)
    const firstError = Object.keys(errors)[0]
    if (firstError) {
      form.elements.namedItem(firstError).focus()
      return
    }

    setStatus('sending')
    try {
      if (await submitMessage(values)) {
        form.reset()
        setMessageLength(0)
        setStatus('success')
        return
      }
    } catch {
      // Keep the draft when the email service cannot be reached.
    }

    const subject = encodeURIComponent(values.subject || 'Portfolio inquiry')
    const body = encodeURIComponent(values.message)
    setDraft(`mailto:${profile.email}?subject=${subject}&body=${body}`)
    setStatus('error')
  }

  return (
    <form onSubmit={handleSubmit} onInput={handleInput} noValidate>
      <fieldset disabled={sending} className="grid gap-5 sm:grid-cols-2">
        <legend className="sr-only">Send a message</legend>
        {fields.map(({ name, label, as: Field = 'input', ...attributes }) => (
          <div key={name} className={['name', 'email'].includes(name) ? '' : 'sm:col-span-2'}>
            <div className="flex justify-between gap-2">
              <label htmlFor={name}>{label}</label>
              {name === 'message' && <p className="text-xs">{messageLength} / {limits.message}</p>}
            </div>
            <Field id={name} name={name} required={name !== 'subject'} maxLength={limits[name]}
              aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined}
              {...attributes} />
            {errors[name] && <p id={`${name}-error`} className="field-error">{errors[name]}</p>}
          </div>
        ))}
      </fieldset>
      <div className="mt-6 flex justify-center">
        <button type="submit" className="button primary" disabled={sending}>
          {sending ? <>Sending… <LoaderCircle className="animate-spin" size={18} /></>
            : <>Send message <ArrowUpRight size={18} /></>}
        </button>
      </div>
      <div role="status" aria-live="polite">
        {status === 'success' && <p className="mt-4">Thanks for reaching out! Your message was sent.</p>}
        {status === 'error' && (
          <p className="mt-4">
            Delivery couldn’t be confirmed. Try again or <a className="underline" href={draft}>open your draft in your email app</a>.
          </p>
        )}
      </div>
    </form>
  )
}
