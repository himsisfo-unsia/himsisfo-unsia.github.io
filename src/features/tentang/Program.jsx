import { Container, Badge } from '@himsisfo/ui'
import { period } from '../../lib/organization'
export default function Program() {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="program"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Program kerja · 04
            </p>
            <h2>
              Tujuh program, <span className="mark">satu arah layanan.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Rencana kerja periode {period} yang dipetakan langsung ke tujuh layanan inti HIMSISFO.
            </p>
          </div>
        </div>
        <div className="program-table">
          <article className="program-row tw:grid tw:gap-4.5 tw:items-start">
            <span className="program-num tw:pt-1 tw:font-medium">01</span>
            <h3>Pusat Informasi Akademik</h3>
            <p>
              Merapikan panduan KRS, kalender, prosedur, dan FAQ ke dalam satu halaman yang mudah dicari.
            </p>
            <Badge className="badge-cyan">Panduan &amp; FAQ</Badge>
          </article>
          <article className="program-row tw:grid tw:gap-4.5 tw:items-start">
            <span className="program-num tw:pt-1 tw:font-medium">02</span>
            <h3>Redaksi Mahasiswa</h3>
            <p>
              Menerbitkan tulisan mahasiswa secara rutin dengan proses kurasi editorial yang terbuka.
            </p>
            <Badge className="badge-violet">Edisi bulanan</Badge>
          </article>
          <article className="program-row tw:grid tw:gap-4.5 tw:items-start">
            <span className="program-num tw:pt-1 tw:font-medium">03</span>
            <h3>Aspirasi dan Pengaduan</h3>
            <p>Menyediakan Google Forms untuk masukan dan pengaduan mahasiswa.</p>
            <Badge className="badge-cyan">Kanal aktif</Badge>
          </article>
          <article className="program-row tw:grid tw:gap-4.5 tw:items-start">
            <span className="program-num tw:pt-1 tw:font-medium">04</span>
            <h3>Pendampingan Sebaya</h3>
            <p>
              Membantu mahasiswa memahami alur akademik dan administratif serta mengarahkan ke unit
              berwenang.
            </p>
            <Badge className="badge-mint">Sesi pendampingan</Badge>
          </article>
          <article className="program-row tw:grid tw:gap-4.5 tw:items-start">
            <span className="program-num tw:pt-1 tw:font-medium">05</span>
            <h3>Panggung Karya</h3>
            <p>Mengurasi dan memublikasikan penelitian, proyek, portofolio, serta prestasi mahasiswa.</p>
            <Badge className="badge-violet">Showcase karya</Badge>
          </article>
          <article className="program-row tw:grid tw:gap-4.5 tw:items-start">
            <span className="program-num tw:pt-1 tw:font-medium">06</span>
            <h3>Literasi Integritas</h3>
            <p>
              Mengadakan kelas asinkron tentang sitasi, etika data, dan penggunaan AI yang bertanggung
              jawab.
            </p>
            <Badge className="badge-mint">Kelas asinkron</Badge>
          </article>
          <article className="program-row tw:grid tw:gap-4.5 tw:items-start">
            <span className="program-num tw:pt-1 tw:font-medium">07</span>
            <h3>Tata Kelola Terbuka</h3>
            <p>
              Menerbitkan rencana kerja, laporan kegiatan, dan laporan pertanggungjawaban yang bisa
              diakses publik.
            </p>
            <Badge className="badge-lime">LPJ terbuka</Badge>
          </article>
        </div>
      </Container>
    </section>
  )
}
