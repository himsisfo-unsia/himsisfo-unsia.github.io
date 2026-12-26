import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const routes = [
  "akademik/faq/index.html",
  "akademik/index.html",
  "akademik/kontak-dosen/index.html",
  "aspirasi/index.html",
  "index.html",
  "kegiatan/index.html",
  "panduan-desain/index.html",
  "pedoman/index.html",
  "rekrutmen/index.html",
  "tentang/index.html"
]
const read = file => readFileSync(file, 'utf8')

test('Tailwind memuat kelas dari paket UI', () => {
  const css = read('dist/assets/css/app.css')
  assert.ok(css.includes('bg-action{'))
  assert.ok(css.includes('--c-lime-500:'))
})

for (const route of routes) {
  test(route, () => {
    const file = resolve('dist', route)
    const html = read(file)
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.match(html, /<title>[^<|—–]+ · HIMSISFO UNSIA<\/title>/)
    assert.match(html, /href="(?:\.\.?\/)+assets\/css\/app\.css(?:\?v=[a-f0-9]+)?"/)
    assert.doesNotMatch(html, /\.directory-private|community-draft\.json/)
    if (route.includes('kontak-dosen')) {
      assert.match(html, /content="noindex, nosnippet"/)
      assert.doesNotMatch(html, /rel="canonical"/)
    } else {
      assert.match(html, /rel="canonical" href="https:\/\/[^"]+"/)
      assert.match(html, /property="og:image" content="https:\/\/[^"]+assets\/img\/share\/himsisfo\.jpg"/)
    }
    for (const [, url] of html.matchAll(/(?:data-file-href|href|src)="(\.\.?\/[^"#?]+)/g)) {
      if (url.includes('/himsisfo-') && !process.env.TEST_PEER) continue
      assert.ok(existsSync(resolve(dirname(file), url)), url)
    }
  })
}

test('Menu ringkas, tombol Gabung di luar halaman pendaftaran, dan tanpa panduan dummy', () => {
  const html = read('dist/index.html')
  const akademikHtml = read('dist/akademik/index.html')
  assert.equal(html.match(/class="nav-link"/g).length, 5)
  assert.match(html, /class="join-float /)
  assert.doesNotMatch(read('dist/rekrutmen/index.html'), /class="join-float /)
  assert.match(html, /index.html#karya/)
  assert.match(html, /artikel\/pedoman-sikap-mahasiswa-dan-organisasi\//)
  assert.match(html, /karya\/savora\//)
  assert.match(html, /artikel\/study-visit-bank-indonesia-2026\//)
  assert.doesNotMatch(html, /kelas-malam-bukan-kelas-kedua|karya\/sigap|kegiatan\/sekolah-data/)
  assert.match(read('dist/kegiatan/index.html'), /data-file-href="[^"]*himsisfo-redaksi\/dist\/index\.html#kegiatan"/)
  assert.doesNotMatch(akademikHtml, /akademik\/(?:alur|krs|kalender|cuti|ta|surat)\//)
  assert.doesNotMatch(akademikHtml, /Contoh jadwal|ilustrasi prototipe/)
  assert.doesNotMatch(read('dist/tentang/index.html'), /Dokumen contoh belum dilampirkan|PDF · 1,8 MB/)
})

test('SEO, sitemap, robots, dan halaman 404 tersedia', () => {
  const robots = read('dist/robots.txt')
  const sitemap = read('dist/sitemap.xml')
  const notFound = read('dist/404.html')
  assert.match(robots, /Disallow:\s*\/akademik\/kontak-dosen\//)
  assert.match(robots, /Sitemap:\s*https:\/\/himsisfo-unsia\.github\.io\/sitemap\.xml/)
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/)
  assert.doesNotMatch(sitemap, /kontak-dosen/)
  assert.match(notFound, /content="noindex, nosnippet"/)
  assert.equal(notFound.match(/<h1\b/g)?.length, 1)
})
