import { Container, Icon } from '@himsisfo/ui'
import MainLayout from '../../layouts/MainLayout'
import { FaqCatalog, FaqNotice } from './Faq'

export default function FaqPage({ site }) {
  return (
    <MainLayout
      site={site}
      title="FAQ Akademik"
      description="Cari jawaban tentang kuliah PJJ, presensi, KRS, ujian, Kerja Praktik, Tugas Akhir, dan administrasi di UNSIA."
    >
      <main id="konten" className="reader-page faq-catalog">
        <Container className="faq-catalog-wrap">
          <nav className="reader-nav tw:py-6" aria-label="Navigasi FAQ">
            <a {...site.link('akademik')}>
              <Icon name="arrow-left" size={16} className="action-icon" />{' '}
              Kembali ke Akademik
            </a>
          </nav>
          <header className="faq-catalog-intro">
            <h1 className="reader-title">FAQ Akademik</h1>
            <p>Cari jawaban tentang kuliah PJJ, dari akses EdLink sampai Tugas Akhir.</p>
          </header>
          <FaqNotice />
          <FaqCatalog link={site.link} />
          <a className="link-arrow faq-help" {...site.link('aspirasi', '?mode=pendampingan')}>
            Minta pendampingan <Icon name="arrow-right" size={17} />
          </a>
        </Container>
      </main>
    </MainLayout>
  )
}
