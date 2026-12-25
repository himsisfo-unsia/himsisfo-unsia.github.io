import { Container, Badge } from '@himsisfo/ui'
import { getHomeArticles } from '../../lib/redaksiContent'

const articles = getHomeArticles()
const featured = articles.find((a) => a.featured) || articles[0]
const secondary = articles.filter((a) => a.slug !== featured?.slug).slice(0, 3)

const badgeFor = (key) => {
  if (key === 'edukasi') return 'badge-mint'
  if (key === 'apresiasi') return 'badge-lime'
  if (key === 'kegiatan') return 'badge-cyan'
  return 'badge-violet'
}

export default function Redaksi({ link, asset }) {
  if (!featured) return null

  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="redaksi">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Redaksi · 03
            </p>
            <h2>
              Suara mahasiswa <span className="mark">yang mencoba jujur</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              Edukasi literasi digital, liputan kegiatan, apresiasi prestasi, dan pedoman sikap dari
              ruang redaksi mahasiswa Sistem Informasi UNSIA.
            </p>
            <a
              className="link-arrow head-link tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
              {...link('redaksi')}
            >
              Semua tulisan{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </a>
          </div>
        </div>

        <div className="editorial-grid tw:grid tw:gap-6.5 tw:items-stretch">
          <article className="featured-post tw:relative tw:grid tw:bg-panel tw:overflow-hidden">
            <div className="post-cover tw:relative tw:overflow-hidden">
              {featured.cover ? (
                <div className="art art-photo tw:relative tw:overflow-hidden" aria-hidden="true">
                  <img
                    className="art-photo-img"
                    src={asset(featured.cover)}
                    alt=""
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="art-tag tw:absolute">
                    <Badge className="badge-glass">{featured.category}</Badge>
                  </span>
                  <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                    Redaksi · {featured.status}
                  </span>
                </div>
              ) : (
                <div className="art art-opini tw:relative tw:overflow-hidden" aria-hidden="true">
                  <span className="art-tag tw:absolute">
                    <Badge className="badge-glass">{featured.category}</Badge>
                  </span>
                  <span className="art-label tw:absolute tw:font-medium tw:uppercase">
                    Redaksi · {featured.status}
                  </span>
                </div>
              )}
            </div>
            <div className="featured-body tw:flex tw:flex-col tw:items-start tw:justify-center">
              <Badge className="badge-lime">Sorotan edisi</Badge>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <span className="post-more tw:inline-flex tw:items-center tw:gap-2 tw:mt-5.5 tw:font-bold">
                Baca artikel{' '}
                <svg className="icon icon-arrow" aria-hidden="true">
                  <use href="#i-arrow-right"></use>
                </svg>
              </span>
              <div className="post-byline tw:flex tw:flex-wrap tw:items-center tw:mt-5">
                <span className="avatar avatar-violet tw:inline-flex tw:items-center tw:justify-center tw:font-heading tw:font-bold tw:flex-none">
                  {featured.initials}
                </span>
                <span>
                  <strong>{featured.author}</strong>
                  {featured.dateLabel && <> · {featured.dateLabel}</>} · {featured.readingMinutes} mnt
                  baca
                </span>
              </div>
            </div>
            <a
              className="post-hit tw:absolute"
              {...link('artikel/' + featured.slug)}
              aria-label={'Baca artikel: ' + featured.title}
            ></a>
          </article>

          <div className="post-list tw:flex tw:flex-col tw:justify-center">
            {secondary.map((item, idx) => (
              <article
                key={item.slug}
                className="post-row tw:relative tw:grid tw:gap-3 tw:items-start"
              >
                <span className="post-row-num tw:pt-1.5">0{idx + 2}</span>
                <div>
                  <Badge className={badgeFor(item.categoryKey)}>{item.category}</Badge>
                  <h3>{item.title}</h3>
                  <p className="post-meta tw:mt-2">
                    {item.author}
                    {item.dateLabel && <> · {item.dateLabel}</>} · {item.readingMinutes} mnt baca
                  </p>
                </div>
                <a
                  className="post-row-hit tw:grid tw:place-items-center tw:mt-3 tw:text-muted"
                  {...link('artikel/' + item.slug)}
                  aria-label={'Baca artikel: ' + item.title}
                >
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow-right"></use>
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
