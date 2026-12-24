import { Container, Badge } from '@himsisfo/ui'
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
              Tulis kata kunci atau pilih topik. Setiap panduan punya ringkasan singkat dan langkah rinci
              yang bisa kamu buka kapan pun dibutuhkan.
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
              Semua <span className="chip-count">6</span>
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
          Menampilkan <strong data-count-for="akademik">6</strong> panduan
        </p>

        <div className="guide-grid tw:grid tw:gap-4.5" data-filter-target="akademik">
          <article
            className="guide-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel tw:overflow-hidden"
            data-category="perkuliahan"
            data-search="alur perkuliahan pjj asinkron orientasi kelas evaluasi"
          >
            <div className="guide-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="guide-icon tw:grid tw:place-items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-compass"></use>
                </svg>
              </span>
              <Badge className="badge-cyan">Perkuliahan</Badge>
            </div>
            <h3>Memahami alur perkuliahan PJJ</h3>
            <p>
              Dari orientasi, kelas asinkron, hingga evaluasi — peta besar yang membantu kamu tahu sedang
              di tahap mana.
            </p>
            <div className="guide-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4.5">
              <span>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-clock"></use>
                </svg>
                5 mnt baca
              </span>
              <span className="guide-arrow tw:grid tw:place-items-center tw:text-muted">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="guide-hit tw:absolute"
              {...link('akademik/alur')}
              data-legacy="guide-alur"
              aria-label="Buka panduan: Memahami alur perkuliahan PJJ"
            ></a>
          </article>

          <article
            className="guide-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel tw:overflow-hidden"
            data-category="krs perkuliahan"
            data-search="krs rencana studi pengisian kelas beban studi"
          >
            <div className="guide-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="guide-icon tw:grid tw:place-items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-file"></use>
                </svg>
              </span>
              <Badge className="badge-violet">KRS</Badge>
            </div>
            <h3>Panduan pengisian KRS</h3>
            <p>Langkah menyusun rencana studi, memilih kelas, hingga menyimpan bukti KRS dengan aman.</p>
            <div className="guide-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4.5">
              <span>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-clock"></use>
                </svg>
                6 mnt baca
              </span>
              <span className="guide-arrow tw:grid tw:place-items-center tw:text-muted">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="guide-hit tw:absolute"
              {...link('akademik/krs')}
              data-legacy="guide-krs"
              aria-label="Buka panduan: Panduan pengisian KRS"
            ></a>
          </article>

          <article
            className="guide-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel tw:overflow-hidden"
            data-category="perkuliahan"
            data-search="kalender akademik tenggat uts uas semester"
          >
            <div className="guide-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="guide-icon tw:grid tw:place-items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-calendar"></use>
                </svg>
              </span>
              <Badge className="badge-cyan">Perkuliahan</Badge>
            </div>
            <h3>Membaca kalender akademik</h3>
            <p>Cara memahami tenggat penting dan menyiapkan ritme belajar di sela kesibukan lain.</p>
            <div className="guide-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4.5">
              <span>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-clock"></use>
                </svg>
                4 mnt baca
              </span>
              <span className="guide-arrow tw:grid tw:place-items-center tw:text-muted">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="guide-hit tw:absolute"
              {...link('akademik/kalender')}
              data-legacy="guide-kalender"
              aria-label="Buka panduan: Membaca kalender akademik"
            ></a>
          </article>

          <article
            className="guide-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel tw:overflow-hidden"
            data-category="administrasi"
            data-search="cuti akademik perubahan data mahasiswa administrasi"
          >
            <div className="guide-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="guide-icon tw:grid tw:place-items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-refresh"></use>
                </svg>
              </span>
              <Badge className="badge-mint">Administrasi</Badge>
            </div>
            <h3>Cuti akademik &amp; perubahan data</h3>
            <p>Hal-hal yang perlu disiapkan sebelum mengajukan cuti atau memperbarui data mahasiswa.</p>
            <div className="guide-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4.5">
              <span>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-clock"></use>
                </svg>
                5 mnt baca
              </span>
              <span className="guide-arrow tw:grid tw:place-items-center tw:text-muted">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="guide-hit tw:absolute"
              {...link('akademik/cuti')}
              data-legacy="guide-cuti"
              aria-label="Buka panduan: Cuti akademik dan perubahan data"
            ></a>
          </article>

          <article
            className="guide-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel tw:overflow-hidden"
            data-category="tugas-akhir"
            data-search="tugas akhir skripsi judul pembimbing proposal penelitian"
          >
            <div className="guide-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="guide-icon tw:grid tw:place-items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-grad"></use>
                </svg>
              </span>
              <Badge className="badge-violet">Tugas Akhir</Badge>
            </div>
            <h3>Mengajukan judul tugas akhir</h3>
            <p>
              Kerangka berpikir memilih topik, menyusun latar belakang, dan berkomunikasi dengan
              pembimbing.
            </p>
            <div className="guide-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4.5">
              <span>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-clock"></use>
                </svg>
                7 mnt baca
              </span>
              <span className="guide-arrow tw:grid tw:place-items-center tw:text-muted">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="guide-hit tw:absolute"
              {...link('akademik/ta')}
              data-legacy="guide-ta"
              aria-label="Buka panduan: Mengajukan judul tugas akhir"
            ></a>
          </article>

          <article
            className="guide-card tw:relative tw:flex tw:flex-col tw:p-6 tw:bg-panel tw:overflow-hidden"
            data-category="administrasi"
            data-search="surat keterangan dokumen administrasi legalisir"
          >
            <div className="guide-top tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:mb-4">
              <span className="guide-icon tw:grid tw:place-items-center">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-file"></use>
                </svg>
              </span>
              <Badge className="badge-mint">Administrasi</Badge>
            </div>
            <h3>Surat keterangan &amp; dokumen administrasi</h3>
            <p>
              Daftar dokumen yang biasanya dibutuhkan dan cara meminta bantuan HIMA untuk mengarahkan.
            </p>
            <div className="guide-foot tw:flex tw:items-center tw:justify-between tw:gap-2.5 tw:pt-4.5">
              <span>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-clock"></use>
                </svg>
                3 mnt baca
              </span>
              <span className="guide-arrow tw:grid tw:place-items-center tw:text-muted">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
            </div>
            <a
              className="guide-hit tw:absolute"
              {...link('akademik/surat')}
              data-legacy="guide-surat"
              aria-label="Buka panduan: Surat keterangan dan dokumen administrasi"
            ></a>
          </article>

          <div className="empty-state tw:bg-panel tw:text-center" data-filter-empty="akademik" hidden>
            <svg className="icon" aria-hidden="true">
              <use href="#i-search"></use>
            </svg>
            <h3>Panduan belum ditemukan.</h3>
            <p>
              Coba kata kunci lain, atau ceritakan kendalamu lewat kanal aspirasi agar kami bantu
              arahkan.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
