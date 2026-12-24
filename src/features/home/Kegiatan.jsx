import { Container, Badge } from '@himsisfo/ui'
export default function Kegiatan({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="kegiatan">
      <Container className="agenda-grid tw:grid tw:items-start">
        <div className="agenda-intro">
          <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
            Kegiatan · 05
          </p>
          <h2>
            Hadir dengan <span className="mark">caramu sendiri.</span>
          </h2>
          <p>
            Belajar tidak harus selalu serentak. Setiap kegiatan HIMSISFO punya jalur asinkron: materi
            bisa dipelajari sesuai ritme, diskusi tertulis, dan sesi daring yang direkam untuk yang
            berhalangan.
          </p>
          <div className="agenda-note tw:flex tw:items-start tw:gap-3 tw:mt-6 tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-clock"></use>
            </svg>
            <div>
              <strong>Tanpa FOMO</strong>
              <small>Ketinggalan sesi langsung bukan berarti kehilangan kesempatan belajar.</small>
            </div>
          </div>
          <a
            className="link-arrow head-link tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
            {...link('kegiatan')}
          >
            Semua kegiatan{' '}
            <svg className="icon icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </a>
        </div>

        <div className="agenda-list tw:grid">
          <a className="event-row tw:grid tw:gap-4.5 tw:items-center" {...link('kegiatan/sekolah-data')}>
            <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
              <strong>05</strong>
              <span>Jan 2027</span>
            </span>
            <div>
              <div className="event-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mb-2">
                <Badge className="badge-cyan">Asinkron</Badge>
                <Badge className="badge-outline">4 sesi</Badge>
              </div>
              <h3>Sekolah Data untuk Pemula</h3>
              <p>
                Dari spreadsheet ke cerita data: bersihkan, olah, dan sajikan data untuk kebutuhan
                akademik maupun kerja.
              </p>
            </div>
            <span className="event-row-go tw:grid tw:place-items-center tw:text-muted">
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg>
            </span>
          </a>
          <a className="event-row tw:grid tw:gap-4.5 tw:items-center" {...link('kegiatan/bedah-karya')}>
            <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
              <strong>24</strong>
              <span>Jan 2027</span>
            </span>
            <div>
              <div className="event-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mb-2">
                <Badge className="badge-violet">Daring</Badge>
                <Badge className="badge-outline">19.30 WIB</Badge>
              </div>
              <h3>Bedah Karya: Dari Tugas Kuliah ke Portofolio</h3>
              <p>
                Mengubah proyek kelas menjadi studi kasus yang layak ditunjukkan kepada perekrut dan
                kolaborator.
              </p>
            </div>
            <span className="event-row-go tw:grid tw:place-items-center tw:text-muted">
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg>
            </span>
          </a>
          <a
            className="event-row tw:grid tw:gap-4.5 tw:items-center"
            {...link('kegiatan/pekan-literasi')}
          >
            <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
              <strong>01</strong>
              <span>Feb 2027</span>
            </span>
            <div>
              <div className="event-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mb-2">
                <Badge className="badge-cyan">Asinkron</Badge>
                <Badge className="badge-mint">Pekan tematik</Badge>
              </div>
              <h3>Pekan Literasi Akademik</h3>
              <p>
                Tantangan tujuh hari untuk merapikan sitasi, membaca kritis, dan memahami batas
                penggunaan AI dalam tugas.
              </p>
            </div>
            <span className="event-row-go tw:grid tw:place-items-center tw:text-muted">
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg>
            </span>
          </a>
        </div>
      </Container>
    </section>
  )
}
