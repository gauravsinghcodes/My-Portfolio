import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const defaultOrigin = 'https://www.gauravsingh.me'

function siteOrigin(env) {
  const url = (env.VITE_SITE_URL || env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL ||
    env.VERCEL_URL || defaultOrigin).trim()
  return new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`).origin
}

// Keep the canonical URL, social previews and crawler files on the same origin.
export function siteUrlPlugin() {
  let origin
  let outDir
  return {
    name: 'portfolio-site-url',
    configResolved(config) {
      origin = siteOrigin({ ...process.env, ...config.env })
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replaceAll(defaultOrigin, origin)
    },
    writeBundle() {
      if (origin === defaultOrigin) return
      for (const fileName of ['sitemap.xml', 'robots.txt']) {
        const path = join(outDir, fileName)
        const content = readFileSync(path, 'utf8')
        writeFileSync(path, content.replaceAll(defaultOrigin, origin), 'utf8')
      }
    },
  }
}
