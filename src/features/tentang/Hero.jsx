import { PageHero, LinkButton, Icon } from '@himsisfo/ui'
import { period } from '../../lib/organization'

export default function Hero({ asset }) {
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
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 4 }} aria-label="Identitas organisasi">
          <div className="portal-dock-item">
            <img className="dock-logo" src={asset('img/HIMSISFO.png')} alt="" />
            <div className="dock-meta">
              <strong>HIMSISFO</strong>
              <span>Sistem Informasi</span>
            </div>
          </div>
          <div className="portal-dock-item">
            <img className="dock-logo" src={asset('img/UNSIA-LOGO.png')} alt="" />
            <div className="dock-meta">
              <strong>UNSIA</strong>
              <span>Universitas Siber Asia</span>
            </div>
          </div>
          <div className="portal-dock-item">
            <svg className="icon" aria-hidden="true">
              <use href="#i-calendar" />
            </svg>
            <div className="dock-meta">
              <strong>Periode {period}</strong>
              <span>Basis Daring · PJJ</span>
            </div>
          </div>
          <div className="portal-dock-item">
            <svg className="icon" aria-hidden="true">
              <use href="#i-shield" />
            </svg>
            <div className="dock-meta">
              <strong>Asinkron &amp; Terbuka</strong>
              <span>Independen · Mandiri</span>
            </div>
          </div>
        </div>
      }
    />
  )
}
