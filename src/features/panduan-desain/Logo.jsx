import { Container } from '@himsisfo/ui'
export default function Logo({ asset }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="logo">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Logo &amp; motif · 03
            </p>
            <h2>
              Bingkai yang <span className="mark">terhubung.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Gunakan logo HIMSISFO Universitas Siber Asia dalam warna aslinya. Pertahankan proporsi dan
              ruang kosong di sekeliling logo.
            </p>
          </div>
        </div>

        <div className="sg-logo-grid tw:grid tw:gap-4.5">
          <div className="logo-panel is-light">
            <span className="logo-panel-label">Versi terang · untuk latar Ice White</span>
            <div className="sg-lockup tw:flex tw:items-center tw:gap-3.5">
              <img className="logo-mark" src={asset('img/HIMSISFO.webp')} alt="" />
              <div className="sg-lockup-text tw:font-heading tw:font-bold">
                HIMSISFO<small>UNSIA · 2026/2027</small>
              </div>
            </div>
            <div className="sg-tagline tw:font-heading tw:font-semibold">
              <span className="t-connect">Connect</span>, <span className="t-create">Create</span>,{' '}
              <span className="t-empower">Empower</span>
            </div>
          </div>
          <div className="logo-panel is-dark">
            <span className="logo-panel-label">Versi gelap · untuk Midnight Navy</span>
            <div className="sg-lockup tw:flex tw:items-center tw:gap-3.5">
              <img className="logo-mark" src={asset('img/HIMSISFO.webp')} alt="" />
              <div className="sg-lockup-text tw:font-heading tw:font-bold">
                HIMSISFO<small>UNSIA · 2026/2027</small>
              </div>
            </div>
            <div className="sg-tagline tw:font-heading tw:font-semibold">
              <span className="t-connect">Connect</span>, <span className="t-create">Create</span>,{' '}
              <span className="t-empower">Empower</span>
            </div>
          </div>
        </div>

        <div className="sg-rules tw:grid tw:gap-4.5 tw:mt-4.5">
          <article className="rule-card tw:p-5.5 tw:bg-panel">
            <h3>
              <svg className="icon" aria-hidden="true">
                <use href="#i-check-circle"></use>
              </svg>
              Gunakan
            </h3>
            <ul>
              <li>
                Bingkai sudut sebagai elemen pengikat identitas di header, footer, dan panel layanan.
              </li>
              <li>Urutan warna tagline dimulai dari CONNECT (cyan), lalu CREATE (violet) dan EMPOWER (mint).</li>
              <li>
                Lime untuk aksen kecil: dot, garis, ikon, badge, atau latar tombol dengan teks navy.
              </li>
              <li>Beri ruang kosong setara tinggi ikon di sekeliling logo.</li>
            </ul>
          </article>
          <article className="rule-card is-dont tw:p-5.5 tw:bg-panel">
            <h3>
              <svg className="icon" aria-hidden="true">
                <use href="#i-x"></use>
              </svg>
              Hindari
            </h3>
            <ul>
              <li>Memakai lime sebagai teks di latar putih atau Ice White.</li>
              <li>Mengubah urutan atau menukar warna tagline di materi resmi.</li>
              <li>Memutar, meregangkan, atau memberi bayangan berat pada logo.</li>
              <li>Menumpuk lebih dari dua gradien dalam satu bidang.</li>
            </ul>
          </article>
        </div>

        <div className="sg-motifs tw:grid tw:gap-3.5 tw:mt-4.5">
          <div className="motif-tile tw:flex tw:flex-col tw:gap-3 tw:p-4 tw:bg-panel">
            <div
              className="motif-visual tw:relative tw:grid tw:place-items-center tw:overflow-hidden"
              aria-hidden="true"
            >
              <svg width="58" height="58" viewBox="0 0 58 58" fill="none">
                <path
                  d="M6 22V10a4 4 0 0 1 4-4h12"
                  stroke="#22D3EE"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M36 6h12a4 4 0 0 1 4 4v12"
                  stroke="#C084FC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M52 36v12a4 4 0 0 1-4 4H36"
                  stroke="#5EEAD4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M22 52H10a4 4 0 0 1-4-4V36"
                  stroke="#A3E635"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="29" cy="29" r="4" fill="#A3E635" />
              </svg>
            </div>
            <strong>Bingkai sudut</strong>
            <span>
              Empat sudut terbuka yang mengelilingi satu simpul. Dipakai sebagai motif panel layanan.
            </span>
          </div>
          <div
            className="motif-tile tw:flex tw:flex-col tw:gap-3 tw:p-4 tw:bg-panel"
          >
            <div
              className="motif-visual tw:relative tw:grid tw:place-items-center tw:overflow-hidden"
              aria-hidden="true"
            >
              <div
                style={{
                  width: '78%',
                  height: '10px',
                  borderRadius: '99px',
                  background: 'linear-gradient(90deg,#22D3EE,#A855F7 55%,#5EEAD4)',
                }}
              ></div>
            </div>
            <strong>Garis gradien</strong>
            <span>Garis 2–3 px dengan gradasi dari cyan ke violet lalu mint untuk pemisah dan penanda progres.</span>
          </div>
          <div
            className="motif-tile tw:flex tw:flex-col tw:gap-3 tw:p-4 tw:bg-panel"
          >
            <div
              className="motif-visual tw:relative tw:grid tw:place-items-center tw:overflow-hidden"
              aria-hidden="true"
            >
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#A3E635',
                  boxShadow: '0 0 0 6px rgba(163,230,53,.16),0 0 22px rgba(163,230,53,.6)',
                }}
              ></span>
            </div>
            <strong>Dot lime</strong>
            <span>
              Penanda status, penanda aktif, dan aksen kecil yang menghidupkan antarmuka gelap.
            </span>
          </div>
          <div
            className="motif-tile tw:flex tw:flex-col tw:gap-3 tw:p-4 tw:bg-panel"
          >
            <div
              className="motif-visual tw:relative tw:grid tw:place-items-center tw:overflow-hidden"
              aria-hidden="true"
            >
              <svg width="160" height="72" viewBox="0 0 160 72" fill="none">
                <path d="M0 50h38l14-14h30" stroke="#22D3EE" strokeWidth="1.4" />
                <path d="M160 22h-34l-12 12v18" stroke="#C084FC" strokeWidth="1.4" />
                <circle cx="82" cy="36" r="4" fill="#22D3EE" />
                <circle cx="114" cy="52" r="4" fill="#C084FC" />
                <circle cx="38" cy="50" r="3" fill="#5EEAD4" />
              </svg>
            </div>
            <strong>Garis sirkuit</strong>
            <span>
              Garis tipis dengan node sebagai latar hero, tidak boleh mengganggu keterbacaan teks.
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}
