import { Container, Badge, LinkButton } from '@himsisfo/ui'

const phases = [
  [
    '01',
    'Tahap',
    'Pengisian dan Perubahan KRS',
    'Susun rencana studi di SIAKAD sesuai beban SKS, prasyarat mata kuliah, serta ritme kerja harianmu sebelum masa perbaikan ditutup.',
    'KRS',
    'badge-violet',
  ],
  [
    '02',
    'Tahap',
    'Perkuliahan Asinkron dan Vicon',
    'Ikuti materi mingguan, forum diskusi, dan tugas di EdLink secara rutin. Catat jadwal sesi sinkron (vicon) wajib dari tiap dosen pengampu.',
    'Kuliah',
    'badge-cyan',
  ],
  [
    '03',
    'Tahap',
    'Evaluasi UTS dan UAS',
    'Pantau pengumuman jadwal, format pengumpulan, serta ketentuan ujian di EdLink dan portal akademik. Pastikan seluruh jawaban dikerjakan jujur.',
    'Evaluasi',
    'badge-mint',
  ],
  [
    '04',
    'Tahap',
    'Pengumuman Nilai dan Evaluasi Studi',
    'Periksa KHS di SIAKAD, simpan arsip nilai, dan konsultasikan rencana semester berikutnya bersama dosen pembimbing akademik (PA).',
    'Hasil',
    'badge-lime',
  ],
]

export default function Kalender({ link }) {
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
              Empat tahap utama dalam setiap semester perkuliahan PJJ UNSIA. Selalu rujuk tanggal
              resmi terbaru pada kalender akademik yang diumumkan universitas dan program studi.
            </p>
          </div>
        </div>
        <div className="calendar-grid tw:grid tw:items-start">
          <aside className="sticky-note tw:p-6.5">
            <svg className="icon" aria-hidden="true">
              <use href="#i-calendar"></use>
            </svg>
            <h3>Alur Kalender Semester</h3>
            <p>
              Sisipkan pengingat 3 sampai 5 hari sebelum setiap tenggat resmi di SIAKAD dan EdLink
              agar urusan kuliah tidak bertabrakan dengan pekerjaan.
            </p>
            <div className="note-tags">
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">4 tahap utama</span>
              <span className="tag tw:inline-flex tw:items-center tw:text-muted">SIAKAD &amp; EdLink</span>
            </div>
            {link && (
              <div className="tw:mt-5">
                <LinkButton variant="outline" size="sm" {...link('akademik/faq')}>
                  Cek FAQ kalender &amp; KRS →
                </LinkButton>
              </div>
            )}
          </aside>
          <div className="cal-list">
            {phases.map(([num, label, heading, detail, tag, badgeClass]) => (
              <article key={num} className="cal-item tw:grid tw:gap-4.5 tw:items-center">
                <div className="cal-date tw:flex tw:flex-col tw:items-center tw:bg-panel tw:text-center">
                  <strong>{num}</strong>
                  <span>{label}</span>
                </div>
                <div>
                  <h3>{heading}</h3>
                  <p>{detail}</p>
                </div>
                <Badge className={badgeClass}>{tag}</Badge>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
