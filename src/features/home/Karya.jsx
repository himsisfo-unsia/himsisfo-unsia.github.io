import { Container, Badge } from '@himsisfo/ui'
export default function Karya({ link }) {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="karya"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Karya Mahasiswa · 04
            </p>
            <h2>
              Karya yang lahir dari <span className="mark">kelas jarak jauh.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Penelitian, proyek teknologi, portofolio, dan prestasi mahasiswa Sistem Informasi. Bukti
              bahwa jarak bukan penghalang untuk berkarya serius.
            </p>
            <a
              className="link-arrow head-link tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
              {...link('karya')}
            >
              Semua karya{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </a>
          </div>
        </div>

        <div className="work-grid tw:grid tw:gap-5">
          <article className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden">
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-sigap tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Proyek Teknologi</Badge>
                </span>
                <div className="art-window-ui tw:absolute tw:p-3">
                  <div className="ui-bar tw:flex tw:items-center tw:pb-2.5 tw:uppercase">
                    <i></i>
                    <i></i>
                    <i></i>
                    <span>SIGAP / live</span>
                  </div>
                  <svg
                    className="ui-pulse tw:mt-2.5"
                    viewBox="0 0 300 64"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M0 36 H70 L84 36 L96 12 L112 54 L126 28 L140 36 H300" />
                  </svg>
                  <div className="ui-stats tw:flex tw:justify-between tw:gap-2.5 tw:mt-2 tw:uppercase">
                    <span>
                      Respons <b>04:12</b>
                    </span>
                    <span>
                      Status <b>Siaga</b>
                    </span>
                  </div>
                </div>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Capstone · 2025
                </span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Tim Capstone</span>
                <span>·</span>
                <span>Angkatan 2023</span>
              </div>
              <h3>SIGAP — Sistem Informasi Gawat Darurat Puskesmas</h3>
              <p>
                Dasbor pelaporan kegawatdaruratan untuk mempercepat koordinasi antarfasilitas kesehatan
                di wilayah layanan.
              </p>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    TC
                  </span>
                  Tim Capstone
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/sigap')}
              aria-label="Lihat karya: SIGAP — Sistem Informasi Gawat Darurat Puskesmas"
            ></a>
          </article>

          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-sentimen tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Penelitian</Badge>
                </span>
                <div className="art-chart tw:absolute tw:flex tw:items-end tw:gap-2.5">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                  Riset teks · 2026
                </span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Rafi Alfarizi</span>
                <span>·</span>
                <span>Angkatan 2024</span>
              </div>
              <h3>Analisis Sentimen Layanan PJJ di Media Sosial</h3>
              <p>
                Membaca keluhan dan harapan mahasiswa daring dari percakapan publik untuk menemukan
                prioritas perbaikan layanan.
              </p>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    RA
                  </span>
                  Rafi Alfarizi
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/sentimen-pjj')}
              aria-label="Lihat karya: Analisis Sentimen Layanan PJJ di Media Sosial"
            ></a>
          </article>

          <article
            className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
          >
            <div className="work-cover tw:relative tw:overflow-hidden">
              <div className="art art-isyarat tw:relative tw:overflow-hidden" aria-hidden="true">
                <span className="work-cat tw:absolute">
                  <Badge className="badge-ice">Portofolio</Badge>
                </span>
                <div className="art-phones tw:absolute tw:flex tw:items-center tw:gap-3">
                  <div className="art-phone tw:relative">
                    <span className="art-bubble tw:block"></span>
                    <span className="art-bubble b2 tw:block"></span>
                    <span className="art-bubble b3 tw:block"></span>
                  </div>
                  <div className="art-phone tw:relative">
                    <span className="art-bubble b2 tw:block"></span>
                    <span className="art-bubble tw:block"></span>
                    <span className="art-bubble b3 tw:block"></span>
                  </div>
                </div>
                <span className="art-label tw:absolute tw:font-medium tw:uppercase">UI/UX · 2026</span>
              </div>
            </div>
            <div className="work-body tw:flex tw:flex-col tw:p-5.5">
              <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                <span>Salsabila Putri</span>
                <span>·</span>
                <span>Angkatan 2024</span>
              </div>
              <h3>Ruang Isyarat — Aplikasi Belajar Bahasa Isyarat</h3>
              <p>
                Rancangan pengalaman belajar BISINDO berbasis mikro-interaksi harian, dari riset pengguna
                hingga prototipe interaktif.
              </p>
              <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                  <span className="avatar avatar-lime tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                    SP
                  </span>
                  Salsabila Putri
                </span>
                <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                  Lihat karya{' '}
                  <svg className="icon icon-arrow" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </span>
              </div>
            </div>
            <a
              className="work-hit tw:absolute"
              {...link('karya/ruang-isyarat')}
              aria-label="Lihat karya: Ruang Isyarat — Aplikasi Belajar Bahasa Isyarat"
            ></a>
          </article>
        </div>
      </Container>
    </section>
  )
}
