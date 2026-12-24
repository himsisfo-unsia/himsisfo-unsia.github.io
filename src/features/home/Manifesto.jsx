import { Container, LinkButton } from '@himsisfo/ui'
import guide from '../../../../himsisfo-web-content/data/pedoman.json'

export default function Manifesto({ link }) {
  return (
    <section className="manifesto on-dark tw:relative tw:overflow-hidden" id="prinsip">
      <div className="manifesto-bg tw:absolute tw:overflow-hidden" aria-hidden="true">
        <div className="grid-bg" />
      </div>
      <Container>
        <div className="manifesto-grid tw:relative tw:grid tw:items-start">
          <div className="manifesto-copy">
            <p className="eyebrow tw:inline-flex tw:items-center tw:uppercase">Rancangan budaya · 02</p>
            <h2>Dari mahasiswa, <span className="grad-text">untuk mahasiswa.</span></h2>
            <p className="manifesto-lead tw:mt-5">{guide.commitment}</p>
            <p className="tw:my-6">{guide.scope}</p>
            <LinkButton {...link('pedoman')}>Baca pedoman sikap</LinkButton>
          </div>
          <div className="principles tw:grid">
            {guide.culture.map((line, i) => (
              <article className="principle tw:grid tw:gap-3.5 tw:items-start" key={line}>
                <span className="principle-num">0{i + 1}</span>
                <div className="tw:col-span-2">
                  <h3>{line}</h3>
                  <p>{guide.sections[1].principles[i].detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
