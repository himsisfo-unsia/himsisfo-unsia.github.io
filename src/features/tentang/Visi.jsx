import { Container } from '@himsisfo/ui'
import { period } from '../../lib/organization'
export default function Visi() {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="visi">
      <Container className="about-split tw:grid tw:items-start">
        <div className="visi-card tw:relative tw:overflow-hidden">
          <span className="quote-mark tw:block tw:font-heading tw:font-bold">“</span>
          <blockquote>
            Menjadikan HIMA sebagai organisasi pelayanan mahasiswa yang tetap berfungsi tanpa
            mengharuskan mahasiswa hadir secara sinkron.
          </blockquote>
          <p>
            Visi ini menuntun cara kami merancang layanan: informasi harus bisa dicari kapan pun,
            aspirasi harus bisa dikirim tanpa tatap muka, dan karya mahasiswa harus punya panggung yang
            tidak bergantung pada jam pertemuan.
          </p>
          <div className="mini-tags">
            <span className="tag tw:inline-flex tw:items-center tw:text-muted">Asinkron-first</span>
            <span className="tag tw:inline-flex tw:items-center tw:text-muted">Terbuka</span>
            <span className="tag tw:inline-flex tw:items-center tw:text-muted">
              Partisipasi fleksibel
            </span>
            <span className="tag tw:inline-flex tw:items-center tw:text-muted">Biaya minimal</span>
          </div>
        </div>
        <div className="">
          <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
            Visi &amp; Misi · 01
          </p>
          <h2 style={{ marginTop: '14px', fontSize: 'clamp(2rem,3.4vw,3rem)' }}>
            Arah yang <span className="mark">kami pegang.</span>
          </h2>
          <p
            className="lead"
            style={{
              marginTop: '16px',
              color: 'var(--text-2)',
              fontSize: '.98rem',
              lineHeight: '1.72',
              maxWidth: '52ch',
            }}
          >
            Empat misi utama HIMSISFO periode {period}, diturunkan langsung dari kebutuhan mahasiswa PJJ
            Sistem Informasi.
          </p>
          <div className="misi-list tw:grid" style={{ marginTop: '24px' }}>
            <div className="misi-item tw:grid tw:gap-3.5">
              <span className="misi-num tw:pt-1 tw:font-medium">01</span>
              <div>
                <h3>Menghadirkan informasi akademik yang jernih.</h3>
                <p>
                  Mengumpulkan panduan, prosedur, dan FAQ ke dalam satu kanal yang mudah dicari dan
                  diperbarui.
                </p>
              </div>
            </div>
            <div className="misi-item tw:grid tw:gap-3.5">
              <span className="misi-num tw:pt-1 tw:font-medium">02</span>
              <div>
                <h3>Membuka ruang suara dan pendampingan.</h3>
                <p>
                  Menyediakan kanal aspirasi dan pengaduan serta pendampingan yang mengarahkan mahasiswa
                  ke pihak berwenang.
                </p>
              </div>
            </div>
            <div className="misi-item tw:grid tw:gap-3.5">
              <span className="misi-num tw:pt-1 tw:font-medium">03</span>
              <div>
                <h3>Memublikasikan karya dan gagasan mahasiswa.</h3>
                <p>
                  Memberi panggung bagi penelitian, proyek, portofolio, dan tulisan yang lahir dari kelas
                  jarak jauh.
                </p>
              </div>
            </div>
            <div className="misi-item tw:grid tw:gap-3.5">
              <span className="misi-num tw:pt-1 tw:font-medium">04</span>
              <div>
                <h3>Menjaga tata kelola yang terbuka dan mandiri.</h3>
                <p>
                  Mengelola organisasi secara transparan, hemat biaya, dan tidak bergantung pada dukungan
                  prodi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
