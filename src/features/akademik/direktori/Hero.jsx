import { PageHero, Icon } from '@himsisfo/ui'

const etiquette = [
  ['shield', 'Khusus perkuliahan', 'Gunakan untuk urusan akademik'],
  ['check-circle', 'Sertakan identitas', 'Nama, NIM, dan mata kuliah'],
  ['clock', 'Hubungi jam kerja', 'Jaga etika komunikasi daring'],
]

export default function Hero({ link }) {
  return (
    <PageHero
      as="header"
      topic="kontak"
      back={
        <a {...link('akademik')}>
          <Icon name="arrow-left" size={16} className="action-icon" />{' '}
          Kembali ke Akademik
        </a>
      }
      eyebrow="Direktori Akademik · Terbatas"
      title={
        <>
          Kontak resmi
          <br />
          <span>kampus &amp; dosen.</span>
        </>
      }
      summary="Gunakan kontak untuk urusan perkuliahan secara etis dan profesional. Perkenalkan diri, jelaskan keperluanmu, dan hubungi pada jam kerja."
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }} aria-label="Etika menghubungi">
          {etiquette.map(([icon, title, detail]) => (
            <div key={title} className="portal-dock-item">
              <svg className="icon" aria-hidden="true">
                <use href={'#i-' + icon} />
              </svg>
              <div className="dock-meta">
                <strong>{title}</strong>
                <span>{detail}</span>
              </div>
            </div>
          ))}
        </div>
      }
    />
  )
}
