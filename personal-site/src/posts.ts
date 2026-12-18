import { marked } from 'marked'

export type Post = {
  slug: string
  title: string
  date: string
  html: string
}

const files = import.meta.glob<string>('./posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const parsePost = (path: string, raw: string): Post => {
  const slug = path.replace('./posts/', '').replace(/\.md$/, '')
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const field = (name: string) =>
    match?.[1].match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^(["'])(.*)\1$/, '$2')

  const title = field('title')
  const date = field('date')
  if (!match || !title || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`${path} must start with front matter containing a title and a YYYY-MM-DD date`)
  }

  return { slug, title, date, html: marked.parse(match[2], { async: false }) }
}

export const posts = Object.entries(files)
  .map(([path, raw]) => parsePost(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date))

export const formatDate = (date: string, language: string) =>
  new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date))
