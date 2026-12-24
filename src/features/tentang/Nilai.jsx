import { Container, LinkButton } from '@himsisfo/ui'
export default function Nilai({ link }) {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="nilai"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Nilai kerja · 02
            </p>
            <h2>
              Empat kata yang <span className="mark">kami kerjakan.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Bukan sekadar slogan di poster. Nilai ini muncul dalam cara kami menulis, merancang
              layanan, dan mengambil keputusan.
            </p>
          </div>
        </div>
        <div className="values-grid tw:grid tw:gap-4">
          <article className="value-card v-connect tw:relative tw:bg-panel tw:overflow-hidden">
            <span className="value-idx tw:absolute">01</span>
            <span className="value-word tw:block tw:mb-3.5 tw:font-heading tw:font-bold">CONNECT</span>
            <p>
              Menghubungkan mahasiswa dengan informasi, layanan, dan satu sama lain — tanpa sekat jarak
              dan waktu.
            </p>
            <span className="value-sub">Menghubungkan</span>
          </article>
          <article
            className="value-card v-create tw:relative tw:bg-panel tw:overflow-hidden"
          >
            <span className="value-idx tw:absolute">02</span>
            <span className="value-word tw:block tw:mb-3.5 tw:font-heading tw:font-bold">CREATE</span>
            <p>
              Mengubah masalah nyata menjadi karya, tulisan, dan solusi yang bisa diuji serta dipelajari
              orang lain.
            </p>
            <span className="value-sub">Berkarya</span>
          </article>
          <article
            className="value-card v-empower tw:relative tw:bg-panel tw:overflow-hidden"
          >
            <span className="value-idx tw:absolute">03</span>
            <span className="value-word tw:block tw:mb-3.5 tw:font-heading tw:font-bold">EMPOWER</span>
            <p>
              Membantu mahasiswa memahami pilihannya, mengetahui kanal yang tepat, dan bergerak dengan
              percaya diri.
            </p>
            <span className="value-sub">Memberdayakan</span>
          </article>
          <article
            className="value-card v-open tw:relative tw:bg-panel tw:overflow-hidden"
          >
            <span className="value-idx tw:absolute">04</span>
            <span className="value-word tw:block tw:mb-3.5 tw:font-heading tw:font-bold">TERBUKA</span>
            <p>
              Informasi publik tanpa login, keputusan yang bisa dipertanyakan, dan ruang untuk
              berpartisipasi secara fleksibel.
            </p>
            <span className="value-sub">Transparan &amp; mandiri</span>
          </article>
        </div>
        <LinkButton
          variant="outline"
          className="page-hero-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5"
          {...link('pedoman')}
        >
          Baca Prinsip dan Pedoman Sikap HIMSISFO
        </LinkButton>
      </Container>
    </section>
  )
}
