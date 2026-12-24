import { PageHero } from '@himsisfo/ui'

const tokens = [
  ['CONNECT', '#22D3EE', 'var(--sky)'],
  ['CREATE', '#C084FC', 'var(--orchid)'],
  ['EMPOWER', '#5EEAD4', 'var(--aqua)'],
]

export default function Hero({ link }) {
  return (
    <PageHero
      topic="desain"
      back={
        <nav
          className="breadcrumb tw:flex tw:flex-wrap tw:items-center tw:font-medium tw:uppercase"
          aria-label="Remah roti"
        >
          <a {...link('index')}>Beranda</a>
          <i>/</i>
          <span>Panduan Desain</span>
        </nav>
      }
      eyebrow="Design System · Versi 1.2 · 2026/2027"
      title={
        <>
          Fondasi visual
          <br />
          <span>HIMSISFO.</span>
        </>
      }
      summary="Palet, tipografi, logo, komponen, dan prinsip gerak yang menyatukan seluruh halaman web HIMSISFO UNSIA — disusun agar mudah dirawat pengurus berikutnya."
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }} aria-label="Tagline dan warna">
          {tokens.map(([name, hex, color]) => (
            <div key={name} className="portal-dock-item">
              <span className="dot tw:flex-none" style={{ background: color }} />
              <strong className="dock-text">{name}</strong>
              <span className="dock-tag">{hex}</span>
            </div>
          ))}
        </div>
      }
    />
  )
}
