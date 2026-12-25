import { PageHero, LinkButton, Icon } from '@himsisfo/ui'

const quickLinks = [
  ['#panduan', 'Panduan perkuliahan', 'book-open'],
  ['#kalender', 'Kalender akademik', 'calendar'],
  ['#alur', 'Alur mencari bantuan', 'compass'],
  ['akademik/faq', 'FAQ mahasiswa', 'message'],
]

export default function Hero({ link }) {
  return (
    <PageHero
      topic="akademik"
      eyebrow="Akademik · Integritas Kuliah"
      title={
        <>
          Belajar jujur,
          <br />
          <span>kuliah terarah.</span>
        </>
      }
      summary="Akses panduan KRS, kalender akademik, rujukan anti-fraud, dan alur bantuan resmi untuk mahasiswa PJJ Sistem Informasi UNSIA."
      actions={
        <>
          <LinkButton href="#panduan">Cari panduan</LinkButton>
          <a href="#integritas">
            Integritas akademik{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      stripAs="nav"
      stripAriaLabel="Akses cepat akademik"
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 4 }}>
          {quickLinks.map(([href, label, icon]) => (
            <a key={href} className="portal-dock-item" {...(href.startsWith('#') ? { href } : link(href))}>
              <svg className="icon" aria-hidden="true">
                <use href={'#i-' + icon} />
              </svg>
              <span className="dock-text">{label}</span>
              <svg className="icon dock-trail" aria-hidden="true">
                <use href="#i-arrow-right" />
              </svg>
            </a>
          ))}
        </div>
      }
    />
  )
}
