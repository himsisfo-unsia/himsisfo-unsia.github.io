import { Container, Badge } from '@himsisfo/ui'
import { count, divisions } from '../../lib/organization'
export default function Layanan({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="layanan">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Layanan · 01
            </p>
            <h2>
              Apa yang <span className="mark">kamu butuhkan?</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Cari panduan kuliah, kenali pengurus, atau pelajari cara menyampaikan masukan. Semua mahasiswa bisa mengakses informasi ini tanpa menjadi pengurus.
            </p>
          </div>
        </div>

        <div className="svc-grid tw:grid tw:gap-4.5">
          <a
            className="svc svc-akademik tw:relative tw:p-6.5 tw:bg-panel tw:text-ink tw:overflow-hidden tw:grid tw:gap-6"
            {...link('akademik')}
          >
            <div className="svc-main tw:flex tw:flex-col tw:min-w-0">
              <div className="svc-top tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-5">
                <span className="svc-index tw:font-medium">01 / AKADEMIK</span>
                <span className="svc-icon tw:grid tw:place-items-center tw:flex-none">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-grad"></use>
                  </svg>
                </span>
              </div>
              <h3>Pusat Informasi Akademik</h3>
              <p>
                Panduan perkuliahan, KRS, kalender akademik, prosedur, dan FAQ mahasiswa — disusun runtut
                agar tidak perlu bertanya ke banyak orang.
              </p>
              <div className="svc-tags tw:flex tw:flex-wrap tw:mt-4">
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Panduan kuliah</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">KRS</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">Kalender</span>
                <span className="tag tw:inline-flex tw:items-center tw:text-muted">FAQ</span>
              </div>
              <span className="svc-link tw:inline-flex tw:items-center tw:gap-2 tw:pt-5.5 tw:font-bold">
                Buka pusat akademik{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <div
              className="svc-visual tw:relative tw:flex tw:items-center tw:justify-center tw:p-5.5 tw:overflow-hidden"
              aria-hidden="true"
            >
              <div className="doc-stack tw:relative">
                <div className="doc doc-back tw:absolute"></div>
                <div className="doc doc-mid tw:absolute"></div>
                <div className="doc doc-front tw:absolute tw:flex tw:flex-col">
                  <div className="doc-head tw:flex tw:items-center tw:pb-2.5 tw:uppercase">
                    <span className="doc-dot tw:flex-none"></span>Panduan KRS
                    <Badge className="badge-lime">2026/27</Badge>
                  </div>
                  <ul className="doc-list tw:grid tw:mt-3">
                    <li>
                      <span className="doc-check tw:grid tw:place-items-center tw:flex-none">
                        <svg className="icon">
                          <use href="#i-check"></use>
                        </svg>
                      </span>
                      <div>
                        <strong>Pahami prasyarat</strong>
                        <small>Buka capaian &amp; beban studi</small>
                      </div>
                    </li>
                    <li>
                      <span className="doc-check tw:grid tw:place-items-center tw:flex-none">
                        <svg className="icon">
                          <use href="#i-check"></use>
                        </svg>
                      </span>
                      <div>
                        <strong>Susun rencana studi</strong>
                        <small>Pilih kelas sesuai target</small>
                      </div>
                    </li>
                    <li className="is-active">
                      <span className="doc-num tw:grid tw:place-items-center tw:font-semibold tw:flex-none">
                        03
                      </span>
                      <div>
                        <strong>Isi KRS di portal</strong>
                        <small>Simpan bukti &amp; cek validasi</small>
                      </div>
                      <svg className="icon">
                        <use href="#i-arrow-right"></use>
                      </svg>
                    </li>
                  </ul>
                  <div className="doc-progress tw:overflow-hidden">
                    <span style={{ width: '66%' }}></span>
                  </div>
                </div>
              </div>
            </div>
          </a>

          <a
            className="svc svc-redaksi svc-dark tw:relative tw:flex tw:flex-col tw:p-6.5 tw:bg-panel tw:text-ink tw:overflow-hidden"
            {...link('redaksi')}
          >
            <div className="svc-top tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-5">
              <span className="svc-index tw:font-medium">02 / REDAKSI</span>
              <span className="svc-icon violet tw:grid tw:place-items-center tw:flex-none">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-pen"></use>
                </svg>
              </span>
            </div>
            <h3>Redaksi Mahasiswa</h3>
            <p>Artikel, opini, kritik konstruktif, dan edukasi dari sudut pandang mahasiswa PJJ.</p>
            <div className="svc-quote tw:relative tw:mt-4.5 tw:overflow-hidden">
              <p>“Disiplin terhadap komitmen, bukan kepatuhan mutlak terhadap otoritas.”</p>
              <span className="mono tw:uppercase">Rancangan pedoman HIMSISFO</span>
            </div>
            <span className="svc-link tw:inline-flex tw:items-center tw:gap-2 tw:pt-5.5 tw:font-bold">
              Baca redaksi{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
          </a>

          <a
            className="svc svc-aspirasi tw:relative tw:flex tw:flex-col tw:p-6.5 tw:bg-panel tw:text-ink tw:overflow-hidden"
            {...link('aspirasi')}
          >
            <div className="svc-top tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-5">
              <span className="svc-index tw:font-medium">03 / ASPIRASI</span>
              <span className="svc-icon tw:grid tw:place-items-center tw:flex-none">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-lock"></use>
                </svg>
              </span>
            </div>
            <h3>Kanal Aspirasi</h3>
            <p>Pertanyaan, kendala, kritik, dan saran disampaikan kepada HIMA.</p>
            <div className="svc-orbit tw:relative tw:grid tw:place-items-center" aria-hidden="true">
              <span className="orbit-ring tw:absolute"></span>
              <span className="orbit-core tw:grid tw:place-items-center">
                <svg className="icon">
                  <use href="#i-lock"></use>
                </svg>
              </span>
              <span className="orbit-chip tw:absolute tw:inline-flex tw:items-center tw:bg-panel tw:uppercase tw:text-muted tw:whitespace-nowrap">
                Panduan
              </span>
            </div>
            <span className="svc-link tw:inline-flex tw:items-center tw:gap-2 tw:pt-5.5 tw:font-bold">
              Lihat panduan{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
          </a>

          <a
            className="svc svc-pendampingan tw:relative tw:flex tw:flex-col tw:p-6.5 tw:bg-panel tw:text-ink tw:overflow-hidden"
            {...link('aspirasi', '?mode=pendampingan')}
          >
            <div className="svc-top tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-5">
              <span className="svc-index tw:font-medium">04 / PENDAMPINGAN</span>
              <span className="svc-icon mint tw:grid tw:place-items-center tw:flex-none">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-heart"></use>
                </svg>
              </span>
            </div>
            <h3>Pendampingan Mahasiswa</h3>
            <p>
              Siapkan informasi yang dibutuhkan untuk membahas kendala kuliah atau administrasi.
            </p>
            <div className="svc-path tw:relative tw:grid tw:gap-3" aria-hidden="true">
              <div className="path-step tw:relative tw:flex tw:items-start tw:gap-3">
                <span className="path-dot tw:flex-none"></span>
                <div>
                  <strong>Ceritakan kendala</strong>
                  <small>Tuliskan urutan kejadian</small>
                </div>
              </div>
              <div className="path-step tw:relative tw:flex tw:items-start tw:gap-3">
                <span className="path-dot tw:flex-none"></span>
                <div>
                  <strong>Tentukan pihak terkait</strong>
                  <small>Prodi, administrasi, atau layanan kampus</small>
                </div>
              </div>
              <div className="path-step tw:relative tw:flex tw:items-start tw:gap-3">
                <span className="path-dot tw:flex-none"></span>
                <div>
                  <strong>Simpan catatan</strong>
                  <small>Catat jawaban yang kamu terima</small>
                </div>
              </div>
            </div>
            <span className="svc-link tw:inline-flex tw:items-center tw:gap-2 tw:pt-5.5 tw:font-bold">
              Pelajari pendampingan{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
          </a>

          <a
            className="svc svc-karya svc-dark tw:relative tw:flex tw:flex-col tw:p-6.5 tw:bg-panel tw:text-ink tw:overflow-hidden"
            {...link('karya')}
          >
            <div className="svc-top tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-5">
              <span className="svc-index tw:font-medium">05 / KARYA</span>
              <span className="svc-icon cyan tw:grid tw:place-items-center tw:flex-none">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-code"></use>
                </svg>
              </span>
            </div>
            <h3>Publikasi Karya Mahasiswa</h3>
            <p>
              Showcase penelitian, proyek teknologi, portofolio, dan prestasi mahasiswa Sistem Informasi.
            </p>
            <div
              className="svc-tiles tw:relative tw:gap-2 tw:flex tw:items-center tw:justify-center"
              aria-hidden="true"
            >
              <span className="tile t1 tw:flex tw:items-end tw:p-2 tw:font-semibold">
                UI/UX
              </span>
              <span className="tile t2 tw:flex tw:items-end tw:p-2 tw:font-semibold">
                DATA
              </span>
              <span className="tile t3 tw:flex tw:items-end tw:p-2 tw:font-semibold">
                APP
              </span>
            </div>
            <span className="svc-link tw:inline-flex tw:items-center tw:gap-2 tw:pt-5.5 tw:font-bold">
              Lihat karya{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
          </a>

          <a
            className="svc svc-integritas tw:relative tw:flex tw:flex-col tw:p-6.5 tw:bg-panel tw:text-ink tw:overflow-hidden"
            {...link('akademik', '#integritas')}
          >
            <div className="svc-top tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-5">
              <span className="svc-index tw:font-medium">06 / INTEGRITAS</span>
              <span className="svc-icon mint tw:grid tw:place-items-center tw:flex-none">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-scale"></use>
                </svg>
              </span>
            </div>
            <h3>Edukasi Integritas Akademik</h3>
            <p>
              Literasi penelitian, etika akademik, plagiarisme, transparansi, dan tanggung jawab
              mahasiswa.
            </p>
            <div className="svc-tags tw:flex tw:flex-wrap tw:mt-4">
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Literasi riset</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Sitasi</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Etika AI</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Transparansi</span>
            </div>
            <span className="svc-link tw:inline-flex tw:items-center tw:gap-2 tw:pt-5.5 tw:font-bold">
              Pelajari prinsipnya{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
          </a>

          <a
            className="svc svc-organisasi tw:relative tw:flex tw:flex-col tw:p-6.5 tw:bg-panel tw:text-ink tw:overflow-hidden"
            {...link('tentang')}
          >
            <div className="svc-top tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-5">
              <span className="svc-index tw:font-medium">07 / ORGANISASI</span>
              <span className="svc-icon violet tw:grid tw:place-items-center tw:flex-none">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-users"></use>
                </svg>
              </span>
            </div>
            <h3>Informasi Organisasi</h3>
            <p>
              Kenali pembina, pengurus, dan divisi HIMSISFO periode 2026/2027.</p>
            <div className="avatar-stack tw:flex tw:items-center tw:mt-4">
              <span className="avatar-stack-label">
                {count} orang · {divisions} divisi
              </span>
            </div>
            <span className="svc-link tw:inline-flex tw:items-center tw:gap-2 tw:pt-5.5 tw:font-bold">
              Kenali HIMA{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </span>
          </a>
        </div>
      </Container>
    </section>
  )
}
