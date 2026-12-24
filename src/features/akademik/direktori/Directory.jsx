import MainLayout from '../../../layouts/MainLayout'
import Hero from './Hero'
import Pencarian from './Pencarian'

export default function Directory({ site, enabled }) {
  return (
    <MainLayout
      site={site}
      title="Direktori Kontak Kampus"
      scripts={enabled ? ['directory', 'directory-wasm'] : []}
      noIndex
    >
      <main id="konten">
        <Hero {...site} />
        <Pencarian />
      </main>
    </MainLayout>
  )
}
