import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Layanan from './Layanan'
import Manifesto from './Manifesto'
import Aspirasi from './Aspirasi'

export default function Home({ site }) {
  return (
    <MainLayout
      site={site}
      title="Beranda"
      description="Kenali Himpunan Mahasiswa Sistem Informasi Universitas Siber Asia, pengurus periode 2026/2027, rancangan pedoman sikap, dan kontak HIMSISFO."
    >
      <main id="konten" className="home">
        <Hero {...site} />
        <Layanan {...site} />
        <Manifesto {...site} />

        <Aspirasi {...site} />
      </main>
    </MainLayout>
  )
}
