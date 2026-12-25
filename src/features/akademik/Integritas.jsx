import { Container, LinkButton } from '@himsisfo/ui'
export default function Integritas({ link }) {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="integritas"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Integritas akademik · 04
            </p>
            <h2>
              Etika bukan formalitas, <span className="mark">tapi kebiasaan.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Empat prinsip yang kami pegang saat belajar, menulis, dan berkarya di ruang daring.
            </p>
            <LinkButton variant="outline" size="sm" {...link('pedoman', '#mahasiswa')}>
              Baca pedoman sikap mahasiswa
            </LinkButton>
          </div>
        </div>
        <div className="integrity-grid tw:grid tw:gap-4">
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-book-open"></use>
            </svg>
            <h3>Literasi penelitian</h3>
            <p>
              Membaca sumber primer, menilai kredibilitas, dan menyusun argumen sendiri sebelum
              menyimpulkan.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-scale"></use>
            </svg>
            <h3>Etika akademik</h3>
            <p>
              Jujur tentang kontribusi, terbuka terhadap koreksi, dan menghormati proses belajar orang
              lain.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-pen"></use>
            </svg>
            <h3>Plagiarisme &amp; sitasi</h3>
            <p>
              Mengutip dengan benar, memberi atribusi, dan memahami bahwa parafrase tetap harus menyebut
              sumber.
            </p>
          </article>
          <article className="integrity-card tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-shield"></use>
            </svg>
            <h3>Transparansi &amp; AI</h3>
            <p>
              Menggunakan alat bantu secara bertanggung jawab, mencatat batasannya, dan tidak mengklaim
              karya orang lain.
            </p>
          </article>
        </div>
        <p className="" style={{ marginTop: '24px' }}>
          <a
            className="link-arrow tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
            {...link('artikel/pedoman-sikap-mahasiswa-dan-organisasi')}
          >
            Baca Redaksi: Pedoman Sikap Mahasiswa &amp; Organisasi{' '}
            <svg className="icon icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </a>
        </p>
      </Container>
    </section>
  )
}
