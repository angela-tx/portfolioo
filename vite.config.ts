import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { getTabTitle, missing, origin, pages } from './src/data/metadata'

const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function metadata(path: string) {
  const page = pages.get(path) ?? missing
  const title = escape(page.title)
  const description = escape(page.description)
  const tags = [
    `<title>${escape(getTabTitle(path))}</title>`,
    `<meta name="description" content="${description}" />`,
  ]
  if (page === missing) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')
  const url = origin + path
  tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`,
    '<meta property="og:type" content="website" />', '<meta name="twitter:card" content="summary_large_image" />')
  for (const [key, value] of Object.entries({ title, description, image: origin + page.image, 'image:alt': escape(page.imageAlt) })) {
    tags.push(`<meta property="og:${key}" content="${value}" />`, `<meta name="twitter:${key}" content="${value}" />`)
  }
  return tags.join('\n    ')
}

// Each URL needs its own HTML before a crawler runs JavaScript.
export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-pages',
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html
      const path = (ctx.originalUrl ?? '/').split('?')[0].replace(/\/+$/, '') || '/'
      return html.replace('<!-- metadata -->', () => metadata(path))
    },
    writeBundle({ dir = 'dist' }) {
      const template = readFileSync(join(dir, 'index.html'), 'utf8')
      if (!template.includes('<!-- metadata -->')) throw new Error('Missing metadata placeholder')
      for (const path of [...pages.keys(), '/404']) {
        const file = join(dir, path === '/' ? 'index.html' : path.slice(1) + '.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, template.replace('<!-- metadata -->', () => metadata(path)))
      }
      const urls = Array.from(pages.keys(), path => `  <url><loc>${origin}${path}</loc></url>`)
      writeFileSync(join(dir, 'sitemap.xml'), ['<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n'))
    },
  }],
})
