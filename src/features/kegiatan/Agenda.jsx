import { Container, Badge, LinkButton } from '@himsisfo/ui'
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
              Filter berdasarkan format. Kegiatan asinkron bisa diikuti tanpa hadir serentak; sesi daring
              selalu punya jalur lanjutan untuk yang berhalangan.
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
              Semua <span className="chip-count">7</span>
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
            Menampilkan <strong data-count-for="kegiatan">7</strong> kegiatan · jadwal contoh
          </p>
        </div>

        <div className="events-grid tw:grid tw:gap-5" data-filter-target="kegiatan">
          <article
            className="event-feature tw:relative tw:grid tw:bg-panel tw:overflow-hidden"
            id="event-1"
            data-category="asinkron"
          >
            <div className="event-cover tw:relative tw:overflow-hidden">
              <div className="art art-edukasi tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-ice">Pendaftaran dibuka</Badge>
                </span>
                <span className="art-rings tw:absolute tw:grid tw:place-items-center"></span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Sekolah Data · 4 sesi
                </span>
              </div>
            </div>
            <div className="event-feature-body tw:flex tw:flex-col tw:items-start tw:justify-center">
              <div className="event-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mb-2">
                <Badge className="badge-cyan">Asinkron</Badge>
                <Badge className="badge-lime">Pendaftaran dibuka</Badge>
                <Badge className="badge-outline">4 sesi</Badge>
              </div>
              <h3>Sekolah Data untuk Pemula</h3>
              <p>
                Dari spreadsheet ke cerita data: bersihkan, olah, dan sajikan data untuk kebutuhan
                akademik maupun kerja — tanpa harus hadir di jam yang sama.
              </p>
              <div className="event-info tw:flex tw:flex-wrap tw:mt-4.5">
                <span>
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-calendar"></use>
                  </svg>
                  5–16 Jan 2027
                </span>
                <span>
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-clock"></use>
                  </svg>
                  ±45 menit / sesi
                </span>
                <span>
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-users"></use>
                  </svg>
                  Semua mahasiswa UNSIA
                </span>
              </div>
              <LinkButton variant="navy" {...link('kegiatan/sekolah-data')} data-legacy="event-1">
                Lihat detail &amp; daftar{' '}
                <svg className="icon icon-sm icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </LinkButton>
            </div>
          </article>

          <article
            className="event-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel"
            id="event-2"
            data-category="daring"
          >
            <div className="event-card-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
                <strong>24</strong>
                <span>Jan 2027</span>
              </span>
              <Badge className="badge-violet">Daring</Badge>
            </div>
            <h3>Bedah Karya: Dari Tugas Kuliah ke Portofolio</h3>
            <p>
              Mengubah proyek kelas menjadi studi kasus yang layak ditunjukkan kepada perekrut dan
              kolaborator.
            </p>
            <div className="event-card-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
              <span className="event-format tw:inline-flex tw:items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-video"></use>
                </svg>
                19.30 WIB · 90 menit
              </span>
              <span className="event-more tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                Lihat detail{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="event-hit tw:absolute"
              {...link('kegiatan/bedah-karya')}
              data-legacy="event-2"
              aria-label="Lihat detail kegiatan: Bedah Karya — Dari Tugas Kuliah ke Portofolio"
            ></a>
          </article>

          <article
            className="event-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel"
            id="event-3"
            data-category="asinkron"
          >
            <div className="event-card-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
                <strong>01</strong>
                <span>Feb 2027</span>
              </span>
              <Badge className="badge-cyan">Asinkron</Badge>
            </div>
            <h3>Pekan Literasi Akademik</h3>
            <p>
              Tantangan tujuh hari untuk merapikan sitasi, membaca kritis, dan memahami batas penggunaan
              AI dalam tugas.
            </p>
            <div className="event-card-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
              <span className="event-format tw:inline-flex tw:items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-book-open"></use>
                </svg>
                7 hari · 20–30 menit/hari
              </span>
              <span className="event-more tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                Lihat detail{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="event-hit tw:absolute"
              {...link('kegiatan/pekan-literasi')}
              data-legacy="event-3"
              aria-label="Lihat detail kegiatan: Pekan Literasi Akademik"
            ></a>
          </article>

          <article
            className="event-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel"
            id="event-4"
            data-category="daring"
          >
            <div className="event-card-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
                <strong>14</strong>
                <span>Feb 2027</span>
              </span>
              <Badge className="badge-violet">Daring</Badge>
            </div>
            <h3>Temu Angkatan &amp; Open House HIMA</h3>
            <p>
              Kenalan dengan pengurus, tanya jawab terbuka, dan lihat rencana kegiatan HIMSISFO semester
              ini.
            </p>
            <div className="event-card-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
              <span className="event-format tw:inline-flex tw:items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-video"></use>
                </svg>
                19.00 WIB · 90 menit
              </span>
              <span className="event-more tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                Lihat detail{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="event-hit tw:absolute"
              {...link('kegiatan/temu-angkatan')}
              data-legacy="event-4"
              aria-label="Lihat detail kegiatan: Temu Angkatan dan Open House HIMA"
            ></a>
          </article>

          <article
            className="event-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel"
            id="event-5"
            data-category="asinkron tantangan"
          >
            <div className="event-card-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
                <strong>15</strong>
                <span>Feb 2027</span>
              </span>
              <Badge className="badge-cyan">Asinkron</Badge>
            </div>
            <h3>Tantangan 7 Hari: Rapikan Portofolio</h3>
            <p>
              Tujuh hari terarah untuk memilih proyek terbaik, menulis ulang studi kasus, dan
              memublikasikannya dengan rapi.
            </p>
            <div className="event-card-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
              <span className="event-format tw:inline-flex tw:items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-zap"></use>
                </svg>
                Tantangan · 30 menit/hari
              </span>
              <span className="event-more tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap">
                Lihat detail{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="event-hit tw:absolute"
              {...link('kegiatan/tantangan-portofolio')}
              data-legacy="event-5"
              aria-label="Lihat detail kegiatan: Tantangan 7 Hari — Rapikan Portofolio"
            ></a>
          </article>

          <article
            className="event-card is-archive tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel"
            id="event-6"
            data-category="selesai"
          >
            <div className="event-card-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
                <strong>21</strong>
                <span>Nov 2026</span>
              </span>
              <Badge className="badge-neutral">Selesai</Badge>
            </div>
            <h3>Hackathon Mini: Solusi untuk Kampus PJJ</h3>
            <p>
              Dua hari merancang purwarupa solusi untuk masalah mahasiswa daring. Rekap karya peserta
              akan dipublikasikan di kanal Karya Mahasiswa.
            </p>
            <div className="event-card-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
              <span className="event-format tw:inline-flex tw:items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-archive"></use>
                </svg>
                Arsip · 2026
              </span>
              <span
                className="event-more tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap"
                style={{ color: 'var(--text-3)' }}
              >
                Rekap segera hadir
              </span>
            </div>
          </article>

          <article
            className="event-card is-archive tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel"
            id="event-7"
            data-category="selesai"
          >
            <div className="event-card-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
                <strong>17</strong>
                <span>Okt 2026</span>
              </span>
              <Badge className="badge-neutral">Selesai</Badge>
            </div>
            <h3>Kelas Menulis Opini Mahasiswa</h3>
            <p>
              Lokakarya asinkron tentang menyusun opini yang argumentatif, berbasis data, dan tetap enak
              dibaca. Tulisan terpilih terbit di Redaksi.
            </p>
            <div className="event-card-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
              <span className="event-format tw:inline-flex tw:items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-archive"></use>
                </svg>
                Arsip · 2026
              </span>
              <span
                className="event-more tw:inline-flex tw:items-center tw:font-bold tw:whitespace-nowrap"
                style={{ color: 'var(--text-3)' }}
              >
                Rekap segera hadir
              </span>
            </div>
          </article>

          <div className="empty-state tw:bg-panel tw:text-center" data-filter-empty="kegiatan" hidden>
            <svg className="icon" aria-hidden="true">
              <use href="#i-calendar"></use>
            </svg>
            <h3>Belum ada kegiatan untuk filter ini.</h3>
            <p>Pilih format lain, atau lihat arsip kegiatan yang sudah selesai.</p>
          </div>
        </div>

        <div className="section-tight" style={{ paddingBottom: '0' }}>
          <div
            className="section-head tw:grid tw:items-end tw:text-balance"
            style={{ marginBottom: '0' }}
          >
            <div>
              <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
                Dokumentasi · 02
              </p>
              <h2>
                Jejak kegiatan yang <span className="mark">sudah berjalan.</span>
              </h2>
            </div>
            <div>
              <p className="lead">
                Rekap, materi, dan dokumentasi kegiatan arsip disimpan agar tetap bisa dipelajari kapan
                pun dibutuhkan.
              </p>
            </div>
          </div>
          <div className="gallery-strip tw:grid tw:gap-3.5 tw:mt-5.5">
            <div className="gallery-tile tw:relative tw:overflow-hidden">
              <div className="art art-opini tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">“</span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Kelas Menulis Opini · 2026
                </span>
              </div>
            </div>
            <div className="gallery-tile tw:relative tw:overflow-hidden">
              <div className="art art-kritik tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">!</span>
                <span className="art-bars tw:absolute tw:flex tw:items-end">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Hackathon Mini · 2026
                </span>
              </div>
            </div>
            <div className="gallery-tile tw:relative tw:overflow-hidden">
              <div className="art art-riset tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-rings tw:absolute tw:grid tw:place-items-center"></span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Bedah Karya · 2026
                </span>
              </div>
            </div>
            <div className="gallery-tile tw:relative tw:overflow-hidden">
              <div className="art art-award tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-medal tw:absolute tw:grid tw:place-items-center">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-award"></use>
                  </svg>
                </span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Temu Angkatan · 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
