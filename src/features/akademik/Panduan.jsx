import { Container, LinkButton } from '@himsisfo/ui'

export default function Panduan({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="panduan">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Panduan · 01
            </p>
            <h2>
              Cari panduan, <span className="mark">tanpa harus bertanya dulu.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Panduan akademik terverifikasi untuk perkuliahan PJJ, KRS, administrasi, dan tugas
              akhir akan ditampilkan di sini begitu naskah resminya selesai disusun.
            </p>
          </div>
        </div>

        <div className="guide-toolbar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3.5 tw:mb-5.5">
          <div
            className="chip-row"
            data-filter-group="akademik"
            role="group"
            aria-label="Filter topik panduan"
          >
            <button className="chip" type="button" data-filter="all" aria-pressed="true">
              Semua <span className="chip-count">0</span>
            </button>
            <button className="chip" type="button" data-filter="perkuliahan" aria-pressed="false">
              Perkuliahan
            </button>
            <button className="chip" type="button" data-filter="krs" aria-pressed="false">
              KRS
            </button>
            <button className="chip" type="button" data-filter="administrasi" aria-pressed="false">
              Administrasi
            </button>
            <button className="chip" type="button" data-filter="tugas-akhir" aria-pressed="false">
              Tugas Akhir
            </button>
          </div>
          <div className="search-box tw:relative">
            <svg className="icon" aria-hidden="true">
              <use href="#i-search"></use>
            </svg>
            <label className="sr-only" htmlFor="cari-panduan">
              Cari panduan akademik
            </label>
            <input
              type="search"
              id="cari-panduan"
              data-search-for="akademik"
              placeholder="Cari: KRS, cuti, judul…"
              autoComplete="off"
            />
            <button
              className="search-clear tw:absolute tw:grid tw:place-items-center"
              type="button"
              data-search-clear="akademik"
              aria-label="Hapus pencarian"
              hidden
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-x"></use>
              </svg>
            </button>
          </div>
        </div>
        <p className="result-line tw:mb-4">
          Menampilkan <strong data-count-for="akademik">0</strong> panduan
        </p>

        <div className="guide-grid tw:grid tw:gap-4.5" data-filter-target="akademik">
          <div className="empty-state tw:bg-panel tw:text-center" data-filter-empty="akademik">
            <svg className="icon" aria-hidden="true">
              <use href="#i-book-open"></use>
            </svg>
            <h3>Belum ada panduan akademik yang dipublikasikan.</h3>
            <p>
              Naskah panduan resmi sedang disusun agar akurat sesuai prosedur terbaru UNSIA.
              Sementara itu, kamu bisa membuka FAQ mahasiswa atau bertanya lewat kanal aspirasi.
            </p>
            <div className="tw:mt-5 tw:flex tw:flex-wrap tw:justify-center tw:gap-2.5">
              <LinkButton variant="navy" size="sm" {...link('akademik/faq')}>
                Buka FAQ mahasiswa →
              </LinkButton>
              <LinkButton variant="outline" size="sm" {...link('aspirasi')}>
                Tanya lewat Aspirasi
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
