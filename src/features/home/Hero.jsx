import { PageHero, LinkButton, Icon } from '@himsisfo/ui'

const shortcuts = [
  ['akademik', 'Akademik', 'grad'],
  ['redaksi', 'Redaksi', 'news'],
  ['karya', 'Karya Mahasiswa', 'code'],
  ['aspirasi', 'Aspirasi', 'lock'],
  ['aspirasi', 'Pendampingan', 'heart', '#pendampingan'],
]

export default function Hero({ link }) {
  return (
    <PageHero
      topic="beranda"
      eyebrow="HIMSISFO · UNSIA"
      title={
        <>
          Ruang bersama
          <br />
          <span>mahasiswa SI.</span>
        </>
      }
      summary="HIMSISFO adalah Himpunan Mahasiswa Sistem Informasi Universitas Siber Asia. Di sini kamu bisa mencari panduan kuliah, membaca tulisan sesama mahasiswa, dan menyampaikan aspirasi."
      actions={
        <>
          <LinkButton href="#layanan">
            Jelajahi layanan
            <svg className="icon icon-sm" aria-hidden="true">
              <use href="#i-arrow-down" />
            </svg>
          </LinkButton>
          <a {...link('aspirasi')}>
            Panduan aspirasi{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      stripAs="nav"
      stripAriaLabel="Akses cepat"
      strip={
        <div className="portal-dock-grid is-shortcuts-mobile" style={{ '--dock-cols': 5 }}>
          {shortcuts.map(([route, label, icon, suffix]) => (
            <a key={label} className="portal-dock-item is-centered" {...link(route, suffix)}>
              <svg className="icon" aria-hidden="true">
                <use href={'#i-' + icon} />
              </svg>
              {route === 'karya' ? (
                <span className="dock-text">
                  Karya<span className="tw:max-[460px]:sr-only"> Mahasiswa</span>
                </span>
              ) : (
                <span className="dock-text">{label}</span>
              )}
            </a>
          ))}
        </div>
      }
    />
  )
}
