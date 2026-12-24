import { features } from '@himsisfo/ui'
import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Agenda from './Agenda'

export default function Kegiatan({ site }) {
  return (
    <MainLayout
      site={site}
      title="Kegiatan"
      description="Agenda, kelas asinkron, sesi daring, tantangan, dan arsip kegiatan HIMSISFO UNSIA."
    >
      <main id="konten">
        {!features.kegiatan && <a data-category-redirect {...site.link('kegiatan')}>Buka Kegiatan di Redaksi</a>}
        <Hero {...site} />
        <Agenda {...site} />
      </main>
    </MainLayout>
  )
}
