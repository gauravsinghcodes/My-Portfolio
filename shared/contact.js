export const limits = { name: 100, email: 254, subject: 180, message: 5000 }

export function validateContact(body) {
  const errors = {}
  const values = {}

  for (const [key, max] of Object.entries(limits)) {
    const raw = body?.[key] ?? ''
    const value = typeof raw === 'string' ? raw.trim() : ''
    values[key] = value

    if (typeof raw !== 'string' || (key !== 'message' && /[\r\n]/.test(raw))) {
      errors[key] = 'Enter a single line of text.'
    } else if (!value && key !== 'subject') {
      errors[key] = 'This field is required.'
    } else if (value.length > max) {
      errors[key] = `Use at most ${max} characters.`
    }
  }

  if (!errors.email && !/^[^\s<>";,@]+@[^\s<>";,@]+\.[^\s<>";,@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }

  return { values, errors }
}
