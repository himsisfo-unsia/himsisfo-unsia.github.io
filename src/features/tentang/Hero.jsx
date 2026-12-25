import { PageHero, LinkButton, Icon } from '@himsisfo/ui'
import { period } from '../../lib/organization'

const quickLinks = [
  ['#visi', 'Visi & Misi', 'target'],
  ['#nilai', 'Nilai Kerja', 'shield'],
  ['#struktur', 'Struktur Pengurus', 'users'],
  ['#program', 'Program & LPJ', 'layers'],
]

export default function Hero() {
  return (
    <PageHero
      topic="tentang"
      eyebrow={`Reformasi Organisasi · ${period}`}
      title={
        <>
          Kenali wajah
          <br />
          <span>baru HIMSISFO.</span>
        </>
      }
      summary="Himpunan Mahasiswa Sistem Informasi Universitas Siber Asia hadir sebagai landasan terbuka, akuntabel, dan independen untuk melayani serta memberdayakan mahasiswa PJJ."
      actions={
        <>
          <LinkButton href="#struktur">Lihat pengurus</LinkButton>
          <a href="#lpj">
            Transparansi &amp; LPJ{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      stripAs="nav"
      stripAriaLabel="Akses cepat profil HIMSISFO"
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 4 }}>
          {quickLinks.map(([href, label, icon]) => (
            <a key={href} className="portal-dock-item" href={href}>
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
