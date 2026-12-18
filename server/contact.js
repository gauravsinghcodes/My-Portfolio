import cors from 'cors'
import express from 'express'
import nodemailer from 'nodemailer'
import { validateContact } from '../shared/contact.js'
import { createMessage } from './message.js'

export function createContactApp({ env = process.env, createTransport = nodemailer.createTransport } = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.use(cors({ methods: ['POST'], allowedHeaders: ['Content-Type'] }))
  app.use((req, res, next) => {
    res.set('Allow', 'POST, OPTIONS')
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })
    if (!req.is('application/json')) return res.status(415).json({ error: 'Expected a JSON body.' })
    next()
  })
  app.use(express.json({ limit: '32kb' }))
  app.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Message too large.' })
    if (err.status === 400) return res.status(400).json({ error: 'Invalid JSON.' })
    next(err)
  })

  app.use(async (req, res) => {
    const { values, errors } = validateContact(req.body)
    if (Object.keys(errors).length) {
      return res.status(400).json({ error: 'Check the form fields.', errors })
    }

    const { SMTP_USER: user, SMTP_PASS: pass } = env
    if (!user || !pass) {
      return res.status(503).json({ error: 'Email delivery is unavailable.', missingCredentials: true })
    }

    try {
      const port = Number(env.SMTP_PORT || 465)
      const transport = createTransport({
        host: env.SMTP_HOST || 'smtp.gmail.com',
        port,
        secure: port === 465,
        auth: { user, pass },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      })
      await transport.sendMail(createMessage(values, user, env.TO_EMAIL || user))
      return res.json({ success: true, message: 'Email sent.' })
    } catch (err) {
      console.error('Portfolio email delivery failed', err.code || 'SMTP error')
      return res.status(502).json({ error: 'Could not deliver your message.' })
    }
  })

  return app
}
