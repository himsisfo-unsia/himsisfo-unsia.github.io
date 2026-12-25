import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'

const contentRoot = resolve(process.cwd(), '../himsisfo-redaksi-content')
const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
const shortMonths = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des']

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: normalized }
  const meta: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const entry = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!entry) continue
    meta[entry[1]] = entry[2].trim().replace(/^["']|["']$/g, '')
  }
  return { meta, body: match[2].trim() }
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase()
}

function formatDate(raw: string) {
  const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return { label: raw, day: '', monthYear: raw }
  const [, y, mo, d] = m
  const idx = Number(mo) - 1
  return {
    label: `${Number(d)} ${months[idx] || mo} ${y}`,
    day: d,
    monthYear: `${shortMonths[idx] || mo} ${y}`,
  }
}

export function getHomeArticles() {
  const dir = join(contentRoot, 'articles')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const slug = file.slice(0, -3)
      const { meta, body } = parseFrontmatter(readFileSync(join(dir, file), 'utf8'))
      const author = meta.author || 'Tim Redaksi HIMSISFO'
      const category = meta.category || 'Opini'
      const dateInfo = formatDate(meta.date || '')
      const words = body.split(/\s+/).filter(Boolean).length
      const readingMinutes = Number(meta.readingMinutes) || Math.max(2, Math.ceil(words / 180))
      const cover = meta.cover ? 'img/artikel/' + basename(meta.cover) : undefined
      return {
        slug,
        title: meta.title || slug,
        summary: meta.summary || '',
        author,
        initials: getInitials(author),
        category,
        categoryKey: category.toLowerCase(),
        date: meta.date || '',
        dateLabel: dateInfo.label,
        day: dateInfo.day,
        monthYear: dateInfo.monthYear,
        readingMinutes,
        cover,
        featured: meta.featured === 'true',
        status: meta.status || 'Terbitan Redaksi',
      }
    })
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'id'))
}

export function getHomeWorks() {
  const dir = join(contentRoot, 'works')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const slug = file.slice(0, -3)
      const { meta } = parseFrontmatter(readFileSync(join(dir, file), 'utf8'))
      const author = meta.author || 'Mahasiswa Sistem Informasi UNSIA'
      const dateInfo = formatDate(meta.date || '')
      return {
        slug,
        title: meta.title || slug,
        summary: meta.summary || '',
        author,
        initials: getInitials(author),
        category: meta.category || 'Proyek Teknologi',
        event: meta.event || 'HWIC Series #1',
        status: meta.status || 'Top 5 HWIC #1',
        order: Number(meta.order) || 99,
        date: meta.date || '',
        dateLabel: dateInfo.label,
        cover: meta.cover ? 'img/karya/' + basename(meta.cover) : undefined,
      }
    })
    .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'id'))
}
