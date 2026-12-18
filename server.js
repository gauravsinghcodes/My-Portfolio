import 'dotenv/config'
import express from 'express'
import sendEmail from './api/send-email.js'

const port = process.env.PORT || 5000
const app = express()
app.disable('x-powered-by')
app.all('/api/send-email', sendEmail)

app.listen(port, () => {
  console.log(`Contact API listening at http://localhost:${port}/api/send-email`)
})
