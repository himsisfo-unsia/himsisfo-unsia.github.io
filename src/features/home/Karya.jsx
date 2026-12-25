import { Container, Badge } from '@himsisfo/ui'
import { getHomeWorks } from '../../lib/redaksiContent'

const works = getHomeWorks().slice(0, 3)

export default function Karya({ link, asset }) {
  if (!works.length) return null

  return (
    <section
      className="section section-alt section-line tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="karya"
    >
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Karya Mahasiswa · 04
            </p>
            <h2>
              Karya yang lahir dari <span className="mark">kelas jarak jauh.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Etalase proyek teknologi dan capaian mahasiswa Sistem Informasi UNSIA dari HIMSISFO Web
              Innovation Challenge (HWIC) yang dapat diuji langsung.
            </p>
            <a
              className="link-arrow head-link tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
              {...link('karya')}
            >
              Semua karya{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </a>
          </div>
        </div>

        <div className="work-grid tw:grid tw:gap-5">
          {works.map((work) => (
            <article
              key={work.slug}
              className="work-card tw:relative tw:flex tw:flex-col tw:bg-panel tw:overflow-hidden"
            >
              <div className="work-cover tw:relative tw:overflow-hidden">
                {work.cover ? (
                  <div className="art art-photo tw:relative tw:overflow-hidden" aria-hidden="true">
                    <img
                      className="art-photo-img"
                      src={asset(work.cover)}
                      alt=""
                      width="1280"
                      height="720"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="work-cat tw:absolute">
                      <Badge className="badge-glass">{work.category}</Badge>
                    </span>
                    <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                      {work.status}
                    </span>
                  </div>
                ) : (
                  <div className="art art-code tw:relative tw:overflow-hidden" aria-hidden="true">
                    <span className="work-cat tw:absolute">
                      <Badge className="badge-glass">{work.category}</Badge>
                    </span>
                    <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                      {work.status}
                    </span>
                  </div>
                )}
              </div>
              <div className="work-body tw:flex tw:flex-col tw:p-5.5">
                <div className="work-meta tw:flex tw:flex-wrap tw:items-center tw:mb-2.5 tw:uppercase">
                  <span>{work.event}</span>
                  <span>·</span>
                  <span>{work.dateLabel || '2026'}</span>
                </div>
                <h3>{work.title}</h3>
                <p>{work.summary}</p>
                <div className="work-foot tw:flex tw:items-center tw:justify-between tw:gap-3 tw:pt-4.5">
                  <span className="work-author tw:inline-flex tw:items-center tw:gap-2">
                    <span className="avatar avatar-aqua tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                      {work.initials}
                    </span>
                    {work.author}
                  </span>
                  <span className="work-more tw:inline-flex tw:items-center tw:gap-1.5 tw:font-bold tw:whitespace-nowrap">
                    Lihat karya{' '}
                    <svg className="icon icon-arrow" aria-hidden="true">
                      <use href="#i-arrow-right"></use>
                    </svg>
                  </span>
                </div>
              </div>
              <a
                className="work-hit tw:absolute"
                {...link('karya/' + work.slug)}
                aria-label={'Lihat karya: ' + work.title}
              ></a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
