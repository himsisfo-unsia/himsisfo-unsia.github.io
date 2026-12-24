import { Container, Icon } from '@himsisfo/ui'
import MainLayout from './MainLayout'
const labels = { akademik: 'Akademik', kegiatan: 'Kegiatan' }
export default function Reader({ site, section, page }) {
  const { title, default: Content } = page

  const label = labels[section]
  if (!label || !title) throw new Error('Halaman detail tidak lengkap')
  return (
    <MainLayout
      site={site}
      title={title}
      description={title + ' · ' + label + ' HIMSISFO UNSIA'}
    >
      <main id="konten" className="reader-page tw:wrap-anywhere">
        <Container className="reader-wrap">
          <nav className="reader-nav tw:py-6" aria-label="Navigasi halaman">
            <a {...site.link(section)}>
              <Icon name="arrow-left" size={16} className="action-icon" />{' '}
              Kembali ke {label}
            </a>
          </nav>
          <Content {...site} />
        </Container>
      </main>
    </MainLayout>
  )
}
