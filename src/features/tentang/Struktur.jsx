import { Container, LinkButton, Icon } from '@himsisfo/ui'
import { period, count, divisions, groups, organization } from '../../lib/organization'
import structure from '../../../../himsisfo-web-content/data/operational-structure.json'

const introductions = new Map(
  structure.divisions.map(({ name, summary }) => ['Divisi ' + name, summary]),
)

export default function Struktur({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="struktur">
      <Container>
        <div className="section-head tw:grid tw:items-end tw:text-balance">
          <div>
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              Susunan berdasarkan SK
            </p>
            <h2>
              Pengurus <span className="mark">HIMSISFO.</span>
            </h2>
          </div>
          <div>
            <p className="lead">
              {count} orang · {divisions} divisi · Periode {period}
            </p>
          </div>
        </div>

        <div className="roster">
          {groups.map((group) => (
            <article key={group} className="person-card tw:relative tw:bg-panel tw:text-center">
              <h3>{group}</h3>
              {introductions.has(group) && <p>{introductions.get(group)}</p>}
              <dl>
                {organization.items
                  .filter((person) => person.group === group)
                  .map((person) => (
                    <div key={person.nim || person.name}>
                      <dt>{person.role}</dt>
                      <dd>
                        {person.name}
                        {person.nim && <small className="person-nim">NIM {person.nim}</small>}
                      </dd>
                    </div>
                  ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="org-note tw:mt-4.5 tw:text-center">{organization.source}</p>

        <LinkButton
          variant="navy"
          className="page-hero-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5"
          {...link('rekrutmen')}
        >
          Gabung dan ikuti kaderisasi{' '}
          <Icon name="arrow-right" size={16} className="action-icon" />
        </LinkButton>
      </Container>
    </section>
  )
}
