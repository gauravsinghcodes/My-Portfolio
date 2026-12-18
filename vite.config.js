import 'dotenv/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import sendEmail from './api/send-email.js'
import { siteUrlPlugin } from './config/site-url.js'

function mountContactApi(server) {
  server.middlewares.use('/api/send-email', sendEmail)
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-contact',
      configureServer: mountContactApi,
      configurePreviewServer: mountContactApi,
    },
    siteUrlPlugin(),
  ],
})
