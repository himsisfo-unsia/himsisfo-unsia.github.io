import { Container } from '@himsisfo/ui'
export default function Tipografi() {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="tipografi"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Tipografi · 02
            </p>
            <h2>
              Tegas di judul, <span className="mark">jernih di bacaan.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Tiga keluarga huruf dengan tugas yang tidak saling berebut: Space Grotesk untuk karakter,
              Plus Jakarta Sans untuk kenyamanan membaca, JetBrains Mono untuk label teknis.
            </p>
          </div>
        </div>

        <div className="sg-type-grid tw:grid tw:gap-4.5">
          <article className="type-card tw:flex tw:flex-col tw:p-6 tw:bg-panel">
            <div className="type-sample tw:mb-4.5 tw:font-heading tw:font-bold tw:text-ink">Aa</div>
            <div className="type-meta tw:flex tw:justify-between tw:gap-2.5 tw:pb-3">
              <h3>Space Grotesk</h3>
              <span>Display · 500–700</span>
            </div>
            <p>
              Untuk headline, angka besar, dan nama layanan. Tracking rapat (-0.03em s.d. -0.05em)
              memberi kesan percaya diri.
            </p>
            <div className="type-spec tw:mt-3.5">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz 0123456789
            </div>
          </article>
          <article
            className="type-card type-body tw:flex tw:flex-col tw:p-6 tw:bg-panel"
          >
            <div className="type-sample tw:mb-4.5 tw:font-heading tw:font-bold tw:text-ink">Aa</div>
            <div className="type-meta tw:flex tw:justify-between tw:gap-2.5 tw:pb-3">
              <h3>Plus Jakarta Sans</h3>
              <span>Body · 400–700</span>
            </div>
            <p>
              Untuk paragraf, formulir, dan antarmuka. Ukuran dasar 16px dengan line-height 1,65 agar
              nyaman dibaca dalam sesi panjang.
            </p>
            <div className="type-spec tw:mt-3.5">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz 0123456789
            </div>
          </article>
          <article
            className="type-card type-mono tw:flex tw:flex-col tw:p-6 tw:bg-panel"
          >
            <div className="type-sample tw:mb-4.5 tw:font-heading tw:font-bold tw:text-ink">Aa</div>
            <div className="type-meta tw:flex tw:justify-between tw:gap-2.5 tw:pb-3">
              <h3>JetBrains Mono</h3>
              <span>Label · 500–600</span>
            </div>
            <p>
              Untuk eyebrow, metadata, badge, dan kode referensi. Selalu huruf kapital dengan
              letter-spacing 0.08em–0.14em.
            </p>
            <div className="type-spec tw:mt-3.5">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz 0123456789
            </div>
          </article>
        </div>

        <div className="sg-scale tw:mt-5.5">
          <div className="scale-row tw:grid tw:gap-5">
            <span>Display / H1 · clamp 2.4–4.95rem</span>
            <div className="scale-display tw:font-heading tw:font-bold">Terhubung dari mana saja.</div>
          </div>
          <div className="scale-row tw:grid tw:gap-5">
            <span>Heading / H2 · clamp 2–3.35rem</span>
            <div className="scale-h2 tw:font-heading tw:font-bold">
              Satu pintu untuk seluruh urusan mahasiswa.
            </div>
          </div>
          <div className="scale-row tw:grid tw:gap-5">
            <span>Subheading / H3 · 1.2–1.6rem</span>
            <div className="scale-h3 tw:font-heading tw:font-semibold">Pusat Informasi Akademik</div>
          </div>
          <div className="scale-row tw:grid tw:gap-5">
            <span>Body · 1rem / 1.65</span>
            <div className="scale-body tw:text-muted">
              HIMSISFO UNSIA adalah ruang layanan mahasiswa PJJ Sistem Informasi. Semua informasi publik
              dapat diakses tanpa login.
            </div>
          </div>
          <div className="scale-row tw:grid tw:gap-5">
            <span>Label · 0.7rem mono</span>
            <div className="scale-label tw:text-muted tw:uppercase">
              Prinsip kerja · 02 — Asinkron-first
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
