import { PageHero, Container, LinkButton, Icon } from '@himsisfo/ui'
import MainLayout from '../../layouts/MainLayout'
import guide from '../../../../himsisfo-web-content/data/pedoman.json'
const anchors = ['pengurus', 'mahasiswa']

export default function Pedoman({ site }) {
  return (
    <MainLayout
      site={site}
      title="Pedoman Sikap"
      description="Rancangan budaya HIMSISFO untuk pengurus dan mahasiswa Sistem Informasi UNSIA."
    >
      <main id="konten" className="pedoman">
        <Hero />
        <Konteks />
        <Pengantar />
        <BabPedoman />
      </main>
    </MainLayout>
  )
}

function Hero() {
  return (
    <PageHero
      as="header"
      id="budaya"
      topic="pedoman"
      eyebrow="Landasan Reformasi & Budaya"
      title={
        <>
          Prinsip dan
          <br />
          <span>pedoman sikap.</span>
        </>
      }
      titleAriaLabel={guide.title}
      summary={guide.commitment}
      actions={
        <>
          <LinkButton href="#pengurus">Disiplin pengurus</LinkButton>
          <a href="#mahasiswa">
            Prinsip mahasiswa{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }} aria-label="Landasan budaya">
          {guide.culture.map((line, idx) => {
            const accents = ['var(--sky)', 'var(--orchid)', 'var(--aqua)']
            const [first, ...rest] = line.split(' ')
            return (
              <div key={line} className="portal-dock-item is-centered">
                <span className="dot tw:flex-none" style={{ background: accents[idx % 3] }} />
                <span className="dock-text">
                  <strong style={{ color: accents[idx % 3] }}>{first}</strong> {rest.join(' ')}
                </span>
              </div>
            )
          })}
        </div>
      }
    />
  )
}

function Konteks() {
  return (
    <aside className="context">
      <Container>
        <strong>Rancangan budaya organisasi</strong>
        <p>{guide.scope}</p>
      </Container>
    </aside>
  )
}

function Pengantar() {
  return <p className="sr-only">{guide.intro}</p>
}

function BabPedoman() {
  return (
    <>
      {guide.sections.map((part, i) => (
        <section
          key={part.title}
          className={'chapter section tw:py-16 tw:max-sm:py-10' + (i === 1 ? ' section-alt' : '')}
          id={anchors[i]}
        >
          <Container>
            <div className="chapter-title">
              <span aria-hidden="true">0{i + 1}</span>
              <h2>{part.title.replace(/^I+\. /, '')}</h2>
            </div>
            <div className="spread">
              <div>
                <h3>Tiga Prinsip Utama</h3>
                <ol className="principles tw:grid">
                  {part.principles.map((p, j) => (
                    <li key={p.heading}>
                      <span aria-hidden="true">0{j + 1}</span>
                      <p>
                        <strong>{p.heading}</strong> {p.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3>{part.label}</h3>
                <ol className="rules">
                  {part.guidelines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ol>
              </div>
            </div>
            {part.note && <p className="note">{part.note}</p>}
            <a className="jump" href={i ? '#budaya' : '#mahasiswa'}>
              {i ? 'Kembali ke landasan budaya' : 'Lanjut ke prinsip mahasiswa'}{' '}
              <Icon name={i ? 'arrow-up' : 'arrow-down'} size={16} className="action-icon" />
            </a>
          </Container>
        </section>
      ))}
    </>
  )
}
