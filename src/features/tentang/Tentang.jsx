import { period } from '../../lib/organization'
import MainLayout from '../../layouts/MainLayout'
import Hero from './Hero'
import Visi from './Visi'
import Nilai from './Nilai'
import Struktur from './Struktur'
import Program from './Program'
import Lpj from './Lpj'

export default function Tentang({ site }) {
  return (
    <MainLayout
      site={site}
      title="Tentang Kami"
      description={
        'Profil, visi-misi, nilai kerja, struktur kepengurusan, program kerja, dan transparansi HIMSISFO UNSIA ' +
        period +
        '.'
      }
    >
      <main id="konten">
        <Hero {...site} />
        <Visi />
        <Nilai {...site} />
        <Struktur {...site} />
        <Program />
        <Lpj {...site} />
      </main>
    </MainLayout>
  )
}
