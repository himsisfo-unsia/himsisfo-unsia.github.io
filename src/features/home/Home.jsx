import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Layanan from './Layanan'
import Manifesto from './Manifesto'
import Redaksi from './Redaksi'
import Karya from './Karya'
import Kegiatan from './Kegiatan'
import Aspirasi from './Aspirasi'

export default function Home({ site }) {
  return (
    <MainLayout
      site={site}
      title="Beranda"
      description="Kenali Himpunan Mahasiswa Sistem Informasi Universitas Siber Asia, pengurus periode 2026/2027, pedoman sikap, redaksi, karya, dan kontak HIMSISFO."
    >
      <main id="konten" className="home">
        <Hero {...site} />
        <Layanan {...site} />
        <Manifesto {...site} />
        <Redaksi {...site} />
        <Karya {...site} />
        <Kegiatan {...site} />
        <Aspirasi {...site} />
      </main>
    </MainLayout>
  )
}
