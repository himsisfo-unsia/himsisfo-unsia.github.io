import { Container, Badge } from '@himsisfo/ui'
export default function Kalender() {
  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="kalender"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Kalender · 02
            </p>
            <h2>
              Rencanakan semester <span className="mark">sebelum sibuk.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Gambaran tenggat utama Semester Genap 2026/2027. Tanggal di bawah adalah ilustrasi
              prototipe — selalu cocokkan dengan pengumuman resmi UNSIA.
            </p>
          </div>
        </div>
        <div className="calendar-grid tw:grid tw:items-start">
          <aside className="sticky-note tw:p-6.5">
            <svg className="icon" aria-hidden="true">
              <use href="#i-calendar"></use>
            </svg>
            <h3>Semester Genap 2026/2027</h3>
            <p>
              Empat momen utama yang perlu masuk kalender pribadimu. Sisipkan pengingat 3–5 hari sebelum
              setiap tenggat agar tidak menumpuk dengan pekerjaan.
            </p>
            <div className="note-tags">
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Contoh jadwal</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">5 momen</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">Perbarui berkala</span>
            </div>
          </aside>
          <div className="cal-list">
            <article className="cal-item tw:grid tw:gap-4.5 tw:items-center">
              <div className="cal-date tw:flex tw:flex-col tw:items-center tw:bg-panel tw:text-center">
                <strong>01</strong>
                <span>Feb 2027</span>
              </div>
              <div>
                <h3>Awal perkuliahan semester genap</h3>
                <p>Kelas dan materi asinkron mulai dapat diakses di LMS.</p>
              </div>
              <Badge className="badge-cyan">Mulai</Badge>
            </article>
            <article className="cal-item tw:grid tw:gap-4.5 tw:items-center">
              <div className="cal-date tw:flex tw:flex-col tw:items-center tw:bg-panel tw:text-center">
                <strong>08</strong>
                <span>Feb 2027</span>
              </div>
              <div>
                <h3>Pengisian dan perubahan KRS</h3>
                <p>Berlangsung hingga 19 Februari. Pastikan rencana studi sesuai beban dan targetmu.</p>
              </div>
              <Badge className="badge-violet">KRS</Badge>
            </article>
            <article className="cal-item tw:grid tw:gap-4.5 tw:items-center">
              <div className="cal-date tw:flex tw:flex-col tw:items-center tw:bg-panel tw:text-center">
                <strong>22</strong>
                <span>Mar 2027</span>
              </div>
              <div>
                <h3>Ujian Tengah Semester (UTS)</h3>
                <p>Berlangsung hingga 2 April. Cek jadwal per mata kuliah di portal akademik.</p>
              </div>
              <Badge className="badge-mint">Evaluasi</Badge>
            </article>
            <article className="cal-item tw:grid tw:gap-4.5 tw:items-center">
              <div className="cal-date tw:flex tw:flex-col tw:items-center tw:bg-panel tw:text-center">
                <strong>14</strong>
                <span>Jun 2027</span>
              </div>
              <div>
                <h3>Ujian Akhir Semester (UAS)</h3>
                <p>
                  Berlangsung hingga 25 Juni. Siapkan tugas akhir dan ikuti ketentuan tiap mata kuliah.
                </p>
              </div>
              <Badge className="badge-mint">Evaluasi</Badge>
            </article>
            <article className="cal-item tw:grid tw:gap-4.5 tw:items-center">
              <div className="cal-date tw:flex tw:flex-col tw:items-center tw:bg-panel tw:text-center">
                <strong>09</strong>
                <span>Jul 2027</span>
              </div>
              <div>
                <h3>Pengumuman hasil studi</h3>
                <p>Tinjau capaian semester dan rencanakan langkah berikutnya.</p>
              </div>
              <Badge className="badge-lime">Hasil</Badge>
            </article>
          </div>
        </div>
      </Container>
    </section>
  )
}
