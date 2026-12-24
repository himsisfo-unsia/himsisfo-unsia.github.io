import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Navigasi from './Navigasi'
import Warna from './Warna'
import Tipografi from './Tipografi'
import Logo from './Logo'
import Komponen from './Komponen'
import Prinsip from './Prinsip'

export default function PanduanDesain({ site }) {
  return (
    <MainLayout
      site={site}
      title="Panduan Desain"
      description="Fondasi visual HIMSISFO UNSIA 2026/2027: palet warna, tipografi, logo, komponen, dan prinsip aksesibilitas."
    >
      <main id="konten">
        <Hero {...site} />
        <Navigasi />
        <Warna />
        <Tipografi />
        <Logo {...site} />
        <Komponen />
        <Prinsip />
      </main>
    </MainLayout>
  )
}
