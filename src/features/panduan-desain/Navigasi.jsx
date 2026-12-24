import { Container } from '@himsisfo/ui'
export default function Navigasi() {
  return (
    <nav className="subnav" aria-label="Navigasi bagian panduan desain">
      <Container className="subnav-inner tw:flex tw:gap-1.5">
        <a href="#warna">
          <svg className="icon" aria-hidden="true">
            <use href="#i-palette"></use>
          </svg>
          Warna
        </a>
        <a href="#tipografi">
          <svg className="icon" aria-hidden="true">
            <use href="#i-type"></use>
          </svg>
          Tipografi
        </a>
        <a href="#logo">
          <svg className="icon" aria-hidden="true">
            <use href="#i-grid"></use>
          </svg>
          Logo &amp; motif
        </a>
        <a href="#komponen">
          <svg className="icon" aria-hidden="true">
            <use href="#i-layout"></use>
          </svg>
          Komponen
        </a>
        <a href="#prinsip">
          <svg className="icon" aria-hidden="true">
            <use href="#i-compass"></use>
          </svg>
          Prinsip
        </a>
      </Container>
    </nav>
  )
}
