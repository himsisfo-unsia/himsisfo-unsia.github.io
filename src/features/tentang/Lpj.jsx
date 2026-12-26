import { Container, LinkButton, Icon } from '@himsisfo/ui'
import { email, instagram } from '../../lib/links'
import { period } from '../../lib/organization'

export default function Lpj({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="lpj">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Transparansi · 05
            </p>
            <h2>
              Kinerja yang bisa <span className="mark">diperiksa bersama.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Dokumen pertanggungjawaban, rencana kerja, laporan kas, dan AD/ART periode {period} akan
              dipublikasikan terbuka di sini begitu disahkan agar setiap mahasiswa dapat memeriksanya.
            </p>
          </div>
        </div>

        <div className="empty-state tw:bg-panel tw:text-center tw:mt-3">
          <svg className="icon" aria-hidden="true">
            <use href="#i-file"></use>
          </svg>
          <h3>Arsip dokumen resmi periode {period} sedang disiapkan.</h3>
          <p>
            Kami tidak memasang dokumen contoh atau angka fiktif. Setiap laporan resmi (Rencana Kerja,
            Laporan Keuangan, AD/ART, dan LPJ) akan ditautkan langsung di bagian ini setelah
            disahkan.
          </p>
          <div className="tw:mt-5 tw:flex tw:flex-wrap tw:justify-center tw:gap-2.5">
            {link && (
              <>
                <LinkButton variant="navy" size="sm" {...link('pedoman')}>
                  Baca Pedoman Sikap{' '}
                  <Icon name="arrow-right" size={16} className="action-icon" />
                </LinkButton>
                <LinkButton variant="outline" size="sm" {...link('aspirasi')}>
                  Ajukan pertanyaan transparansi
                </LinkButton>
              </>
            )}
          </div>
        </div>

        <div className="contact-grid tw:grid tw:gap-4" style={{ marginTop: '44px' }}>
          <article className="contact-card tw:p-5.5 tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-mail"></use>
            </svg>
            <h3>Surel</h3>
            <p>
              <a href={'mailto:' + email}>{email}</a>
            </p>
          </article>
          <article className="contact-card tw:p-5.5 tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-instagram"></use>
            </svg>
            <h3>Instagram</h3>
            <p>
              <a href={'https://instagram.com/' + instagram} target="_blank" rel="noopener noreferrer">
                @{instagram}
              </a>
            </p>
          </article>
          <article className="contact-card tw:p-5.5 tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-map-pin"></use>
            </svg>
            <h3>Basis kegiatan</h3>
            <p>
              Daring · Universitas Siber Asia
              <br />
              Tanpa kantor fisik, selalu bisa dihubungi lewat kanal digital.
            </p>
          </article>
        </div>
      </Container>
    </section>
  )
}
