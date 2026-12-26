import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Navigasi from './Navigasi'
import Panduan from './Panduan'
import Kalender from './Kalender'
import Alur from './Alur'
import Integritas from './Integritas'
import Faq from './Faq'

export default function Akademik({ site }) {
  return (
    <MainLayout
      site={site}
      title="Akademik"
      description="Panduan perkuliahan, KRS, kalender akademik, prosedur, FAQ, dan edukasi integritas akademik untuk mahasiswa PJJ Sistem Informasi UNSIA."
    >
      <main id="konten" className="academic-page">
        <Hero {...site} />
        <Navigasi {...site} />
        <Panduan {...site} />
        <Kalender {...site} />
        <Alur {...site} />
        <Integritas {...site} />
        <Faq {...site} />
      </main>
    </MainLayout>
  )
}
