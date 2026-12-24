import { Container, Button } from '@himsisfo/ui'
import { email, instagram } from '../../lib/links'
import { period } from '../../lib/organization'
export default function Lpj() {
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
              Kami percaya organisasi mahasiswa harus bisa dipertanggungjawabkan. Dokumen berikut adalah
              placeholder untuk menggambarkan di mana laporan akan dipublikasikan.
            </p>
          </div>
        </div>
        <div className="doc-list tw:grid tw:mt-3">
          <article className="doc-row tw:grid tw:gap-4 tw:items-center">
            <span className="doc-icon tw:grid tw:place-items-center">
              <svg className="icon" aria-hidden="true">
                <use href="#i-file"></use>
              </svg>
            </span>
            <div>
              <h3>Laporan Pertanggungjawaban 2025/2026</h3>
              <p>Ringkasan program, capaian, evaluasi, dan penggunaan anggaran.</p>
            </div>
            <span className="doc-meta tw:whitespace-nowrap">PDF · 1,8 MB · Contoh</span>
            <Button
              variant="outline"
              size="sm"
              type="button"
              data-toast="Dokumen contoh belum dilampirkan pada prototipe."
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-download"></use>
              </svg>
              <span>Unduh</span>
            </Button>
          </article>
          <article className="doc-row tw:grid tw:gap-4 tw:items-center">
            <span className="doc-icon tw:grid tw:place-items-center">
              <svg className="icon" aria-hidden="true">
                <use href="#i-file"></use>
              </svg>
            </span>
            <div>
              <h3>Rencana Kerja {period}</h3>
              <p>Tujuan, program, indikator, dan jadwal pelaksanaan satu periode.</p>
            </div>
            <span className="doc-meta tw:whitespace-nowrap">PDF · 640 KB · Contoh</span>
            <Button
              variant="outline"
              size="sm"
              type="button"
              data-toast="Dokumen contoh belum dilampirkan pada prototipe."
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-download"></use>
              </svg>
              <span>Unduh</span>
            </Button>
          </article>
          <article className="doc-row tw:grid tw:gap-4 tw:items-center">
            <span className="doc-icon tw:grid tw:place-items-center">
              <svg className="icon" aria-hidden="true">
                <use href="#i-file"></use>
              </svg>
            </span>
            <div>
              <h3>Laporan Keuangan Semester Ganjil</h3>
              <p>Rincian pemasukan, pengeluaran, dan saldo kas organisasi.</p>
            </div>
            <span className="doc-meta tw:whitespace-nowrap">PDF · 420 KB · Contoh</span>
            <Button
              variant="outline"
              size="sm"
              type="button"
              data-toast="Dokumen contoh belum dilampirkan pada prototipe."
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-download"></use>
              </svg>
              <span>Unduh</span>
            </Button>
          </article>
          <article className="doc-row tw:grid tw:gap-4 tw:items-center">
            <span className="doc-icon tw:grid tw:place-items-center">
              <svg className="icon" aria-hidden="true">
                <use href="#i-file"></use>
              </svg>
            </span>
            <div>
              <h3>Anggaran Dasar &amp; Anggaran Rumah Tangga</h3>
              <p>Landasan nilai, struktur, hak, dan kewajiban anggota HIMSISFO.</p>
            </div>
            <span className="doc-meta tw:whitespace-nowrap">PDF · 310 KB · Contoh</span>
            <Button
              variant="outline"
              size="sm"
              type="button"
              data-toast="Dokumen contoh belum dilampirkan pada prototipe."
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-download"></use>
              </svg>
              <span>Unduh</span>
            </Button>
          </article>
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
              <a href={'https://instagram.com/' + instagram} target="_blank" rel="noopener">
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
