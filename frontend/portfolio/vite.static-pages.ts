import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import type { Plugin, ResolvedConfig } from 'vite'
import { workWithMeFallbackHtml } from './src/content/workWithMeHtml.ts'

// GitHub Pages answers 404 for any path without a file, even when 404.html then loads the app.
// This writes an HTML file for each route, with its own title and link-preview tags, so that
// pages and posts answer 200. Add new routes here as well as in src/main.tsx.
const origin = 'https://duartecaldascardoso.github.io'
const siteName = 'Duarte Cardoso'

type Page = { path: string; title: string; description: string }

const pages: Page[] = [
  { path: 'blog', title: 'Blog', description: 'Notes on LLMs, agents and document extraction.' },
  { path: 'projects', title: 'Projects', description: 'Open-source tools and other things I have built, including complydoc and Veil.' },
  { path: 'speaking', title: 'Speaking', description: 'Talks and conference presentations on document intelligence and validating AI systems.' },
  { path: 'about', title: 'About', description: 'Work, education and life outside work.' },
  { path: 'learning', title: 'Learning', description: 'Courses I have finished and books I keep going back to.' },
]

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const unquote = (value: string) => value.replace(/^(["'])(.*)\1$/, '$2')

function posts(root: string): Page[] {
  const folder = join(root, 'src/content/blog')
  return readdirSync(folder)
    .filter((file) => file.endsWith('.md'))
    .flatMap((file) => {
      const header = readFileSync(join(folder, file), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
      const field = (key: string) => unquote(header.match(new RegExp(`^${key}:(.*)$`, 'm'))?.[1].trim() ?? '')
      if (field('draft') === 'true') return []
      const slug = file.replace(/\.md$/, '')
      return [{ path: `blog/${slug}`, title: field('title') || slug, description: field('summary') }]
    })
}

function render(template: string, base: string, page: Page) {
  const title = page.path ? `${page.title} · ${siteName}` : siteName
  const url = `${origin}${base}${page.path}`
  const tags = [
    `<meta property="og:type" content="${page.path.startsWith('blog/') ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${siteName}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${origin}${base}images/profile.jpg" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<link rel="canonical" href="${url}" />`,
  ].join('\n  ')
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace('</head>', () => `  ${tags}\n</head>`)
  // The "Work with me" no-JavaScript fallback belongs to the home page only.
  return page.path ? html.replace(workWithMeFallbackHtml, '') : html
}

export function staticPages(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    closeBundle() {
      const out = resolve(config.root, config.build.outDir)
      const template = readFileSync(join(out, 'index.html'), 'utf8')
      const home: Page = {
        path: '',
        title: siteName,
        description: template.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '',
      }
      for (const page of [home, ...pages, ...posts(config.root)]) {
        // Both forms, so /blog and /blog/ are served.
        const files = page.path ? [`${page.path}.html`, `${page.path}/index.html`] : ['index.html']
        for (const file of files) {
          mkdirSync(dirname(join(out, file)), { recursive: true })
          writeFileSync(join(out, file), render(template, config.base, page))
        }
      }
    },
  }
}
