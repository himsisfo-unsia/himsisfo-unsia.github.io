import { Container } from '@himsisfo/ui'
export default function Navigasi({ link }) {
  return (
    <nav className="subnav" aria-label="Navigasi bagian akademik">
      <Container className="subnav-inner tw:flex tw:gap-1.5">
        <a href="#panduan">
          <svg className="icon" aria-hidden="true">
            <use href="#i-book-open"></use>
          </svg>
          Panduan
        </a>
        <a href="#kalender">
          <svg className="icon" aria-hidden="true">
            <use href="#i-calendar"></use>
          </svg>
          Kalender
        </a>
        <a href="#alur">
          <svg className="icon" aria-hidden="true">
            <use href="#i-compass"></use>
          </svg>
          Alur bantuan
        </a>
        <a href="#integritas">
          <svg className="icon" aria-hidden="true">
            <use href="#i-scale"></use>
          </svg>
          Integritas
        </a>
        <a {...link('akademik/faq')}>
          <svg className="icon" aria-hidden="true">
            <use href="#i-message"></use>
          </svg>
          FAQ
        </a>
      </Container>
    </nav>
  )
}
