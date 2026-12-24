import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const routes = [
  "akademik/alur/index.html",
  "akademik/cuti/index.html",
  "akademik/index.html",
  "akademik/kalender/index.html",
  "akademik/kontak-dosen/index.html",
  "akademik/krs/index.html",
  "akademik/surat/index.html",
  "akademik/ta/index.html",
  "aspirasi/index.html",
  "index.html",
  "kegiatan/bedah-karya/index.html",
  "kegiatan/index.html",
  "kegiatan/pekan-literasi/index.html",
  "kegiatan/sekolah-data/index.html",
  "kegiatan/tantangan-portofolio/index.html",
  "kegiatan/temu-angkatan/index.html",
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
    assert.match(html, /href="(?:\.\.?\/)+assets\/css\/app\.css"/)
    assert.doesNotMatch(html, /\.directory-private|community-draft\.json/)
    if (route.includes('kontak-dosen')) assert.match(html, /content="noindex, nosnippet"/)
    for (const [, url] of html.matchAll(/(?:data-file-href|href|src)="(\.\.?\/[^"#?]+)/g)) {
      if (url.includes('/himsisfo-') && !process.env.TEST_PEER) continue
      assert.ok(existsSync(resolve(dirname(file), url)), url)
    }
  })
}

test('Menu ringkas dan tombol Gabung di luar halaman pendaftaran', () => {
  const html = read('dist/index.html')
  assert.equal(html.match(/class="nav-link"/g).length,5)
  assert.match(html,/class="join-float /)
  assert.doesNotMatch(read('dist/rekrutmen/index.html'),/class="join-float /)
  assert.match(html,/index.html#karya/)
  assert.match(read('dist/kegiatan/index.html'), /data-file-href="[^"]*himsisfo-redaksi\/dist\/index\.html#kegiatan"/)
})
