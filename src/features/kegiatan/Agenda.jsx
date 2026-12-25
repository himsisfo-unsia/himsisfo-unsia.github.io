import { Container, LinkButton } from '@himsisfo/ui'

export default function Agenda({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="agenda">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Agenda · 01
            </p>
            <h2>
              Pilih kegiatan yang <span className="mark">sesuai ritmemu.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Agenda kelas asinkron, diskusi daring, dan tantangan portofolio HIMSISFO UNSIA akan
              ditampilkan di halaman ini begitu jadwal resmi dibuka.
            </p>
          </div>
        </div>

        <div className="kegiatan-toolbar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3.5 tw:mb-6.5">
          <div
            className="chip-row"
            data-filter-group="kegiatan"
            role="group"
            aria-label="Filter format kegiatan"
          >
            <button className="chip" type="button" data-filter="all" aria-pressed="true">
              Semua <span className="chip-count">0</span>
            </button>
            <button className="chip" type="button" data-filter="asinkron" aria-pressed="false">
              Asinkron
            </button>
            <button className="chip" type="button" data-filter="daring" aria-pressed="false">
              Daring
            </button>
            <button className="chip" type="button" data-filter="tantangan" aria-pressed="false">
              Tantangan
            </button>
            <button className="chip" type="button" data-filter="selesai" aria-pressed="false">
              Selesai
            </button>
          </div>
          <p className="result-count">
            Menampilkan <strong data-count-for="kegiatan">0</strong> kegiatan
          </p>
        </div>

        <div className="events-grid tw:grid tw:gap-5" data-filter-target="kegiatan">
          <div className="empty-state tw:bg-panel tw:text-center" data-filter-empty="kegiatan">
            <svg className="icon" aria-hidden="true">
              <use href="#i-calendar"></use>
            </svg>
            <h3>Belum ada kegiatan yang dijadwalkan.</h3>
            <p>
              Jadwal resmi kegiatan HIMSISFO UNSIA periode 2026/2027 akan segera diumumkan di sini.
              Punya usulan topik atau kegiatan? Sampaikan lewat kanal aspirasi.
            </p>
            <div className="tw:mt-5">
              <LinkButton variant="navy" size="sm" {...link('aspirasi')}>
                Usulkan kegiatan →
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
