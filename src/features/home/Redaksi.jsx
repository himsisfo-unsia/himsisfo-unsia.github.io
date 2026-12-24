import { Container, Badge } from '@himsisfo/ui'
export default function Redaksi({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="redaksi">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Redaksi · 03
            </p>
            <h2>
              Suara mahasiswa, <span className="mark">bukan sekadar pelengkap.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Opini, kritik yang membangun, dan liputan dari sudut pandang mahasiswa PJJ. Ditulis dengan
              data, diedit dengan hati.
            </p>
            <a
              className="link-arrow head-link tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
              {...link('redaksi')}
            >
              Semua tulisan{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </a>
          </div>
        </div>

        <div className="editorial-grid tw:grid tw:gap-6.5 tw:items-stretch">
          <article className="featured-post tw:relative tw:grid tw:bg-panel tw:overflow-hidden">
            <div className="post-cover tw:relative tw:overflow-hidden">
              <div className="art art-opini tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="art-tag tw:absolute">
                  <Badge className="badge-glass">Opini</Badge>
                </span>
                <span className="art-glyph tw:absolute tw:font-heading tw:font-bold">“</span>
                <span className="art-orb tw:absolute"></span>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Redaksi · Edisi 01
                </span>
              </div>
            </div>
            <div className="featured-body tw:flex tw:flex-col tw:items-start tw:justify-center">
              <Badge className="badge-violet">Sorotan</Badge>
              <h3>Kelas malam, bukan kelas kedua.</h3>
              <p>
                Mahasiswa PJJ sering belajar setelah pekerjaan utama selesai. Kualitas pendidikan tidak
                seharusnya diukur dari seberapa sering seseorang bisa hadir serentak.
              </p>
              <span className="post-more tw:inline-flex tw:items-center tw:gap-2 tw:mt-5.5 tw:font-bold">
                Baca artikel{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
              <div className="post-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5">
                <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                  NP
                </span>
                <span>
                  <strong>Nadia Prameswari</strong> · 6 mnt baca
                </span>
              </div>
            </div>
            <a
              className="post-hit tw:absolute"
              {...link('artikel/kelas-malam-bukan-kelas-kedua')}
              aria-label="Baca artikel: Kelas malam, bukan kelas kedua."
            ></a>
          </article>

          <div
            className="post-list tw:flex tw:flex-col tw:justify-center"
          >
            <article className="post-row tw:relative tw:grid tw:gap-3 tw:items-start">
              <span className="post-row-num tw:pt-1.5">02</span>
              <div>
                <Badge className="badge-mint">Edukasi</Badge>
                <h3>KRS bukan sekadar klik: membaca ulang tujuan belajar.</h3>
                <p className="post-meta tw:mt-2">Bagas Ardiansyah · 4 mnt baca</p>
              </div>
              <a
                className="post-row-hit tw:grid tw:place-items-center tw:mt-3 tw:text-muted"
                {...link('artikel/krs-bukan-sekadar-klik')}
                aria-label="Baca artikel: KRS bukan sekadar klik"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </a>
            </article>
            <article className="post-row tw:relative tw:grid tw:gap-3 tw:items-start">
              <span className="post-row-num tw:pt-1.5">03</span>
              <div>
                <Badge className="badge-lime">Kritik</Badge>
                <h3>Kritik untuk kampus daring: jangan berhenti di grup WhatsApp.</h3>
                <p className="post-meta tw:mt-2">Tim Redaksi · 5 mnt baca</p>
              </div>
              <a
                className="post-row-hit tw:grid tw:place-items-center tw:mt-3 tw:text-muted"
                {...link('artikel/kritik-untuk-kampus-daring')}
                aria-label="Baca artikel: Kritik untuk kampus daring"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </a>
            </article>
            <article className="post-row tw:relative tw:grid tw:gap-3 tw:items-start">
              <span className="post-row-num tw:pt-1.5">04</span>
              <div>
                <Badge className="badge-cyan">Liputan</Badge>
                <h3>Catatan dari kelas pukul sembilan malam.</h3>
                <p className="post-meta tw:mt-2">Kirana Dewi · 4 mnt baca</p>
              </div>
              <a
                className="post-row-hit tw:grid tw:place-items-center tw:mt-3 tw:text-muted"
                {...link('artikel/catatan-kelas-pukul-sembilan-malam')}
                aria-label="Baca artikel: Catatan dari kelas pukul sembilan malam"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </a>
            </article>
          </div>
        </div>
      </Container>
    </section>
  )
}
