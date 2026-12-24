import { Container, Icon } from '@himsisfo/ui'
export default function Warna() {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="warna">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Warna · 01
            </p>
            <h2>
              Palet yang <span className="mark">segar dan terkendali.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Lima warna inti, dua warna basis, dan satu aksen lime yang dipakai hemat. Cyan memimpin
              aksi, violet membawa kreativitas, mint menjaga keseimbangan.
            </p>
          </div>
        </div>

        <div className="sg-swatches tw:grid tw:gap-4">
          <article className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden">
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#06B6D4' }}
            >
              <span>#06B6D4</span>
            </div>
            <div className="swatch-body">
              <h3>
                Bright Cyan <code>Primary</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">
                Aksi &amp; informasi
              </span>
              <p>Segar, digital, energik. Untuk tautan, ikon informasi, dan sorotan data.</p>
            </div>
          </article>
          <article
            className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
          >
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#A855F7' }}
            >
              <span>#A855F7</span>
            </div>
            <div className="swatch-body">
              <h3>
                Electric Violet <code>Secondary</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">Kreativitas</span>
              <p>Modern, playful tapi tetap rapi. Untuk gradien, aksen editorial, dan badge kreatif.</p>
            </div>
          </article>
          <article
            className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
          >
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#2DD4BF' }}
            >
              <span>#2DD4BF</span>
            </div>
            <div className="swatch-body">
              <h3>
                Fresh Mint <code>Tertiary</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">Pertumbuhan</span>
              <p>
                Optimistis dan clean. Untuk status positif, kategori edukasi, dan keseimbangan warna.
              </p>
            </div>
          </article>
          <article
            className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
          >
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#A3E635' }}
            >
              <span>#A3E635</span>
            </div>
            <div className="swatch-body">
              <h3>
                Lime Pulse <code>Accent</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">Aksen kecil</span>
              <p>
                Hanya untuk dot, garis, ikon, badge, dan tombol utama. Jangan dipakai sebagai teks di
                latar putih.
              </p>
            </div>
          </article>
          <article
            className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-tone="light"
          >
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#0B1F3A' }}
            >
              <span>#0B1F3A</span>
            </div>
            <div className="swatch-body">
              <h3>
                Midnight Navy <code>Dark base</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">Fondasi gelap</span>
              <p>Fondasi profesional. Latar hero, footer, pita gelap, dan teks utama di latar terang.</p>
            </div>
          </article>
          <article
            className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-tone="light"
          >
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#F8FAFC' }}
            >
              <span>#F8FAFC</span>
            </div>
            <div className="swatch-body">
              <h3>
                Ice White <code>Light base</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">Fondasi terang</span>
              <p>Bersih dan lapang. Latar utama mode terang serta teks di atas latar gelap.</p>
            </div>
          </article>
          <article
            className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-tone="light"
          >
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#0F172A' }}
            >
              <span>#0F172A</span>
            </div>
            <div className="swatch-body">
              <h3>
                Ink <code>Text dark</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">Teks utama</span>
              <p>Teks utama pada latar terang. Kontras tinggi untuk judul dan paragraf penting.</p>
            </div>
          </article>
          <article
            className="swatch tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            data-tone="light"
          >
            <div
              className="swatch-color tw:relative tw:flex tw:items-end"
              style={{ background: '#F8FAFC' }}
            >
              <span>#F8FAFC</span>
            </div>
            <div className="swatch-body">
              <h3>
                Cloud <code>Text light</code>
              </h3>
              <span className="swatch-role tw:block tw:font-medium tw:uppercase">
                Teks di latar gelap
              </span>
              <p>Teks utama di atas Midnight Navy. Subteks memakai Cloud yang sedikit diredupkan.</p>
            </div>
          </article>
        </div>

        <div className="sg-gradients tw:grid tw:gap-4 tw:mt-4.5">
          <article className="grad-card tw:bg-panel tw:overflow-hidden">
            <div className="grad-preview grad-fresh tw:flex tw:items-end tw:font-medium">
              <span className="tw:inline-flex tw:items-center tw:gap-2">
                #06B6D4 <span className="tw:sr-only">ke</span> <Icon name="arrow-right" size={16} /> #A855F7
              </span>
            </div>
            <div className="grad-body">
              <h3>Fresh gradient</h3>
              <p>
                Untuk cover, poster, atau aksen besar. Memberi kesan berani dan kreatif tanpa kehilangan
                keterbacaan.
              </p>
            </div>
          </article>
          <article className="grad-card tw:bg-panel tw:overflow-hidden">
            <div className="grad-preview grad-tech tw:flex tw:items-end tw:font-medium">
              <span className="tw:inline-flex tw:items-center tw:gap-2">
                #22D3EE <span className="tw:sr-only">ke</span> <Icon name="arrow-right" size={16} /> #2DD4BF
              </span>
            </div>
            <div className="grad-body">
              <h3>Fresh tech gradient</h3>
              <p>
                Versi yang lebih ringan dan “tech” untuk aksen kecil, garis progres, dan ilustrasi data.
              </p>
            </div>
          </article>
        </div>

        <div className="sg-mode-grid tw:grid tw:gap-4.5 tw:mt-4.5">
          <article className="mode-card tw:bg-panel tw:overflow-hidden">
            <div className="mode-preview mode-light">
              <span className="mode-bg">Background #F8FAFC</span>
              <h3>Terang, lapang, fokus.</h3>
              <div className="tagline">
                <span className="t1">Connect</span>, <span className="t2">Create</span>,{' '}
                <span className="t3">Empower</span>
              </div>
            </div>
            <ul className="mode-tokens">
              <li>
                <span>Judul</span>
                <code>#0F172A</code>
              </li>
              <li>
                <span>Subteks</span>
                <code>#475569</code>
              </li>
              <li>
                <span>Divider</span>
                <code>#E2E8F0</code>
              </li>
              <li>
                <span>CONNECT / CREATE / EMPOWER</span>
                <code>#06B6D4 · #A855F7 · #2DD4BF</code>
              </li>
            </ul>
          </article>
          <article className="mode-card tw:bg-panel tw:overflow-hidden">
            <div className="mode-preview mode-dark">
              <span className="mode-bg">Background #0B1F3A</span>
              <h3>Gelap, tenang, berenergi.</h3>
              <div className="tagline">
                <span className="t1">Connect</span>, <span className="t2">Create</span>,{' '}
                <span className="t3">Empower</span>
              </div>
            </div>
            <ul className="mode-tokens">
              <li>
                <span>Judul</span>
                <code>#F8FAFC</code>
              </li>
              <li>
                <span>Subteks</span>
                <code>#CBD5E1</code>
              </li>
              <li>
                <span>Divider</span>
                <code>#1E3A5F</code>
              </li>
              <li>
                <span>CONNECT / CREATE / EMPOWER</span>
                <code>#22D3EE · #C084FC · #5EEAD4</code>
              </li>
            </ul>
          </article>
        </div>

        <div className="sg-note tw:flex tw:items-start tw:gap-2.5 tw:mt-4.5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-alert"></use>
          </svg>
          <span>
            <strong>Aturan lime:</strong> #A3E635 tidak pernah dipakai sebagai teks di latar putih karena
            kontrasnya rendah. Di mode gelap, lime hanya muncul sebagai aksen atau latar tombol dengan
            teks Midnight Navy. Untuk teks tagline di latar terang, gunakan varian lebih gelap (#0E7490,
            #7C3AED, #0D9488) seperti pada panel logo di bawah.
          </span>
        </div>
      </Container>
    </section>
  )
}
