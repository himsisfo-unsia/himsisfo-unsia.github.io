import { Container } from '@himsisfo/ui'
export default function Prinsip() {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="prinsip">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Prinsip · 05
            </p>
            <h2>
              Aturan main <span className="mark">di balik tampilan.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Desain yang baik bukan yang paling ramai, melainkan yang membuat mahasiswa PJJ tetap bisa
              bergerak meski sedang sibuk.
            </p>
          </div>
        </div>

        <div className="kriteria-grid tw:grid tw:gap-4">
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-clock"></use>
            </svg>
            <h3>Asinkron-first</h3>
            <p>
              Tidak ada informasi penting yang hanya muncul di sesi langsung. Semua layanan bisa dimulai
              dan dilanjutkan kapan saja.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-eye-off"></use>
            </svg>
            <h3>Terbuka &amp; terbaca</h3>
            <p>
              Informasi publik tanpa login. Kontras teks minimal 4,5:1 untuk bacaan; lime tidak pernah
              menjadi teks di latar terang.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-heart"></use>
            </svg>
            <h3>Partisipasi fleksibel</h3>
            <p>
              Mahasiswa bisa memakai layanan tanpa menjadi pengurus. Tidak ada akun atau keanggotaan yang
              memaksa.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-zap"></use>
            </svg>
            <h3>Hemat &amp; mandiri</h3>
            <p>
              Font lokal, ikon SVG sprite, tanpa framework berat. Cukup static hosting untuk menjalankan
              seluruh situs.
            </p>
          </article>
        </div>

        <ul className="sg-a11y tw:grid tw:mt-5 tw:p-6 tw:bg-panel">
          <li>
            <svg className="icon" aria-hidden="true">
              <use href="#i-check"></use>
            </svg>
            <span>Fokus keyboard selalu terlihat: outline 2px dengan offset 3px.</span>
          </li>
          <li>
            <svg className="icon" aria-hidden="true">
              <use href="#i-check"></use>
            </svg>
            <span>Struktur semantik: satu H1 per halaman, landmark header/main/footer/nav.</span>
          </li>
          <li>
            <svg className="icon" aria-hidden="true">
              <use href="#i-check"></use>
            </svg>
            <span>Formulir memakai label eksplisit, pesan bantuan, dan validasi bawaan peramban.</span>
          </li>
          <li>
            <svg className="icon" aria-hidden="true">
              <use href="#i-check"></use>
            </svg>
            <span>
              Panduan, detail kegiatan, dan karya dibuka di halaman tersendiri dengan tautan kembali.
            </span>
          </li>
          <li>
            <svg className="icon" aria-hidden="true">
              <use href="#i-check"></use>
            </svg>
            <span>
              Animasi dinonaktifkan saat pengguna memilih <em>prefers-reduced-motion</em>.
            </span>
          </li>
          <li>
            <svg className="icon" aria-hidden="true">
              <use href="#i-check"></use>
            </svg>
            <span>
              Materi dekoratif diberi <em>aria-hidden</em>; teks alternatif disediakan untuk makna
              penting.
            </span>
          </li>
        </ul>
      </Container>
    </section>
  )
}
