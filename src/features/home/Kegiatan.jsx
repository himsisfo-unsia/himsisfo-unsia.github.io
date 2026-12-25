import { Container, Badge } from '@himsisfo/ui'
import { getHomeArticles } from '../../lib/redaksiContent'

const events = getHomeArticles()
  .filter((a) => a.categoryKey === 'kegiatan')
  .slice(0, 3)

export default function Kegiatan({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="kegiatan">
      <Container className="agenda-grid tw:grid tw:items-start">
        <div className="agenda-intro">
          <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
            Kegiatan · 05
          </p>
          <h2>
            Hadir dengan <span className="mark">caramu sendiri.</span>
          </h2>
          <p>
            Liputan kegiatan dan agenda belajar HIMSISFO UNSIA untuk memperluas wawasan praktis,
            jejaring lintas program studi, serta kolaborasi mahasiswa PJJ.
          </p>
          <div className="agenda-note tw:flex tw:items-start tw:gap-3 tw:mt-6 tw:bg-panel">
            <svg className="icon" aria-hidden="true">
              <use href="#i-clock"></use>
            </svg>
            <div>
              <strong>Terbuka untuk Mahasiswa</strong>
              <small>Agenda berikutnya akan diumumkan di sini begitu jadwal resminya terbit.</small>
            </div>
          </div>
          <a
            className="link-arrow head-link tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
            {...link('kegiatan')}
          >
            Semua kegiatan{' '}
            <svg className="icon icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </a>
        </div>

        <div className="agenda-list tw:grid">
          {events.map((item) => (
            <a
              key={item.slug}
              className="event-row tw:grid tw:gap-4.5 tw:items-center"
              {...link('artikel/' + item.slug)}
            >
              <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
                <strong>{item.day || '—'}</strong>
                <span>{item.monthYear || '2026'}</span>
              </span>
              <div>
                <div className="event-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mb-2">
                  <Badge className="badge-cyan">{item.category}</Badge>
                  <Badge className="badge-outline">{item.status}</Badge>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <span className="event-row-go tw:grid tw:place-items-center tw:text-muted">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-up-right"></use>
                </svg>
              </span>
            </a>
          ))}

          <a className="event-row tw:grid tw:gap-4.5 tw:items-center" {...link('aspirasi')}>
            <span className="date-tile tw:flex tw:flex-col tw:items-center tw:justify-center tw:bg-panel tw:text-center tw:flex-none">
              <strong>+</strong>
              <span>Usulan</span>
            </span>
            <div>
              <div className="event-tags tw:flex tw:flex-wrap tw:gap-1.5 tw:mb-2">
                <Badge className="badge-mint">Agenda Berikutnya</Badge>
                <Badge className="badge-outline">Terbuka</Badge>
              </div>
              <h3>Usulkan Topik Workshop atau Kunjungan Berikutnya</h3>
              <p>
                Punya usulan materi belajar, bedah karya, atau kolaborasi kegiatan untuk mahasiswa
                Sistem Informasi? Sampaikan melalui kanal aspirasi HIMSISFO.
              </p>
            </div>
            <span className="event-row-go tw:grid tw:place-items-center tw:text-muted">
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow-up-right"></use>
              </svg>
            </span>
          </a>
        </div>
      </Container>
    </section>
  )
}
