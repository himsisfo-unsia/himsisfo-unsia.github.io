import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'

const contentRoot = resolve(process.cwd(), '../himsisfo-redaksi-content')
const artikelDest = resolve(process.cwd(), 'public/assets/img/artikel')
const karyaDest = resolve(process.cwd(), 'public/assets/img/karya')

function parseMeta(raw) {
  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)
  if (!match) return {}
  const meta = {}
  for (const line of match[1].split('\n')) {
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (m) meta[m[1]] = m[2].trim().replace(/^["']|["']$/g, '')
  }
  return meta
}

function resetDir(dir) {
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
}

resetDir(artikelDest)
resetDir(karyaDest)

// Copy only the featured article cover displayed on the homepage
const articlesDir = join(contentRoot, 'articles')
if (existsSync(articlesDir)) {
  const articles = readdirSync(articlesDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.slice(0, -3), ...parseMeta(readFileSync(join(articlesDir, f), 'utf8')) }))
    .sort((a, b) => Number(b.featured === 'true') - Number(a.featured === 'true') || (b.date || '').localeCompare(a.date || '') || a.slug.localeCompare(b.slug, 'id'))
  const featured = articles.find((a) => a.featured === 'true') || articles[0]
  if (featured?.cover) {
    const file = basename(featured.cover)
    const src = join(contentRoot, 'assets', 'covers', file)
    if (existsSync(src)) copyFileSync(src, join(artikelDest, file))
  }
}

// Copy only the top 3 work covers displayed on the homepage
const worksDir = join(contentRoot, 'works')
if (existsSync(worksDir)) {
  const works = readdirSync(worksDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.slice(0, -3), ...parseMeta(readFileSync(join(worksDir, f), 'utf8')) }))
    .sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99) || (b.date || '').localeCompare(a.date || '') || a.slug.localeCompare(b.slug, 'id'))
    .slice(0, 3)
  for (const work of works) {
    if (!work.cover) continue
    const file = basename(work.cover)
    const src = join(contentRoot, 'assets', 'works', file)
    if (existsSync(src)) copyFileSync(src, join(karyaDest, file))
  }
}
