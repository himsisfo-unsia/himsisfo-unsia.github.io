import { Container } from '@himsisfo/ui'
export default function Alur({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="alur">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Alur bantuan · 03
            </p>
            <h2>
              Bingung harus ke mana? <span className="mark">Mulai dari sini.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Empat langkah sederhana. HIMSISFO membantu mengarahkan dan mendampingi, bukan menggantikan
              layanan resmi kampus.
            </p>
          </div>
        </div>
        <div className="steps-grid tw:grid tw:gap-4">
          <article className="step-card tw:relative tw:bg-panel tw:overflow-hidden">
            <span className="step-num tw:font-medium">01</span>
            <h3>Cari di panduan</h3>
            <p>
              Mulai dari halaman ini. Sebagian besar pertanyaan dasar sudah dirangkum dengan bahasa yang
              mudah.
            </p>
          </article>
          <article
            className="step-card tw:relative tw:bg-panel tw:overflow-hidden"
          >
            <span className="step-num tw:font-medium">02</span>
            <h3>Baca FAQ</h3>
            <p>
              Cek pertanyaan yang sering diajukan di bagian bawah halaman sebelum menghubungi siapa pun.
            </p>
          </article>
          <article
            className="step-card tw:relative tw:bg-panel tw:overflow-hidden"
          >
            <span className="step-num tw:font-medium">03</span>
            <h3>Hubungi kanal resmi</h3>
            <p>
              Untuk keputusan akademik dan administrasi, ikuti prosedur resmi UNSIA dan simpan bukti
              komunikasi.
            </p>
          </article>
          <article
            className="step-card tw:relative tw:bg-panel tw:overflow-hidden"
          >
            <span className="step-num tw:font-medium">04</span>
            <h3>Minta pendampingan HIMA</h3>
            <p>
              Masih buntu? Kirim cerita kendalamu; kami bantu petakan langkah berikutnya dan pihak yang
              perlu dihubungi.
            </p>
          </article>
        </div>
        <p className="" style={{ marginTop: '24px' }}>
          <a
            className="link-arrow tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
            {...link('aspirasi', '?mode=pendampingan')}
          >
            Ajukan pendampingan mahasiswa{' '}
            <svg className="icon icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </a>
        </p>
      </Container>
    </section>
  )
}
