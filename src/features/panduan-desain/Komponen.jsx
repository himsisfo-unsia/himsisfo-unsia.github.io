import { Container, Button, Badge, Field } from '@himsisfo/ui'
export default function Komponen() {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="komponen"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Komponen · 04
            </p>
            <h2>
              Blok bangunan <span className="mark">yang konsisten.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Semua komponen memakai token yang sama: radius, garis, warna aksen, dan ritme spasi. Ubah
              token di satu tempat, seluruh halaman ikut menyesuaikan.
            </p>
          </div>
        </div>

        <div className="sg-comp-grid tw:grid tw:gap-4.5">
          <article className="comp-card tw:p-6 tw:bg-panel">
            <h3>Tombol</h3>
            <div className="comp-row tw:flex tw:flex-wrap tw:items-center tw:gap-2.5">
              <Button type="button">
                Jelajahi layanan{' '}
                <svg className="icon icon-sm icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </Button>
              <Button variant="navy" type="button">
                Kirim aspirasi
              </Button>
              <Button variant="outline" type="button">
                Lihat detail
              </Button>
            </div>
            <div className="comp-dark tw:flex tw:flex-wrap tw:items-center tw:gap-2.5 tw:mt-3 tw:p-4">
              <Button type="button">Aksi utama</Button>
              <Button variant="light" type="button">
                Aksi sekunder
              </Button>
            </div>
            <p className="type-spec tw:mt-3.5" style={{ marginTop: '14px' }}>
              Lime = aksi utama di latar gelap. Navy = aksi utama di latar terang. Tinggi 42 / 50 / 56px.
            </p>
          </article>

          <article className="comp-card tw:p-6 tw:bg-panel">
            <h3>Badge &amp; chip</h3>
            <div className="comp-row tw:flex tw:flex-wrap tw:items-center tw:gap-2.5">
              <Badge className="badge-cyan">Asinkron</Badge>
              <Badge className="badge-violet">Opini</Badge>
              <Badge className="badge-mint">Edukasi</Badge>
              <Badge className="badge-lime">Sorotan</Badge>
              <Badge className="badge-neutral">Selesai</Badge>
            </div>
            <div
              className="comp-row tw:flex tw:flex-wrap tw:items-center tw:gap-2.5"
              style={{ marginTop: '16px' }}
            >
              <button className="chip" type="button" aria-pressed="true">
                Semua <span className="chip-count">6</span>
              </button>
              <button className="chip" type="button" aria-pressed="false">
                Penelitian
              </button>
              <button className="chip" type="button" aria-pressed="false">
                Portofolio
              </button>
            </div>
            <p className="type-spec tw:mt-3.5" style={{ marginTop: '14px' }}>
              Badge memakai font mono kapital. Chip aktif memakai lime dengan teks navy.
            </p>
          </article>

          <article className="comp-card tw:p-6 tw:bg-panel">
            <h3>Formulir</h3>
            <div className="form-grid tw:grid tw:gap-4.5">
              <Field className="span-2">
                <label htmlFor="sg-nama">Nama panggilan</label>
                <input className="input" id="sg-nama" type="text" placeholder="Contoh: Raka" />
              </Field>
              <Field className="span-2">
                <span className="field-label">Jenis pesan</span>
                <div className="opt-grid tw:flex tw:flex-wrap tw:gap-2">
                  <label className="opt-pill tw:relative tw:inline-flex">
                    <input type="radio" name="sg-jenis" checked />
                    <span>Pertanyaan</span>
                  </label>
                  <label className="opt-pill tw:relative tw:inline-flex">
                    <input type="radio" name="sg-jenis" />
                    <span>Kendala</span>
                  </label>
                  <label className="opt-pill tw:relative tw:inline-flex">
                    <input type="radio" name="sg-jenis" />
                    <span>Saran</span>
                  </label>
                </div>
              </Field>
              <Field className="span-2">
                <label className="check-row tw:flex tw:items-start tw:gap-2.5 tw:text-muted">
                  <input type="checkbox" checked />
                  <span>Mode anonim menonaktifkan kolom kontak.</span>
                </label>
              </Field>
            </div>
          </article>

          <article className="comp-card tw:p-6 tw:bg-panel">
            <h3>Kartu layanan</h3>
            <div className="sg-demo-card tw:p-5">
              <Badge className="badge-cyan">Integritas</Badge>
              <h4>Edukasi Integritas Akademik</h4>
              <p>
                Literasi penelitian, etika akademik, plagiarisme, transparansi, dan tanggung jawab
                mahasiswa.
              </p>
              <span className="link-arrow tw:inline-flex tw:items-center tw:gap-2 tw:font-bold">
                Pelajari prinsipnya{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <h3 style={{ marginTop: '22px', marginBottom: '12px' }}>Radius</h3>
            <div className="sg-radius tw:flex tw:flex-wrap tw:gap-3">
              <span
                className="radius-box tw:flex tw:items-end tw:justify-center tw:pb-1.5"
                style={{ borderRadius: '8px' }}
              >
                8
              </span>
              <span
                className="radius-box tw:flex tw:items-end tw:justify-center tw:pb-1.5"
                style={{ borderRadius: '12px' }}
              >
                12
              </span>
              <span
                className="radius-box tw:flex tw:items-end tw:justify-center tw:pb-1.5"
                style={{ borderRadius: '18px' }}
              >
                18
              </span>
              <span
                className="radius-box tw:flex tw:items-end tw:justify-center tw:pb-1.5"
                style={{ borderRadius: '24px' }}
              >
                24
              </span>
              <span
                className="radius-box tw:flex tw:items-end tw:justify-center tw:pb-1.5"
                style={{ borderRadius: '32px' }}
              >
                32
              </span>
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}
