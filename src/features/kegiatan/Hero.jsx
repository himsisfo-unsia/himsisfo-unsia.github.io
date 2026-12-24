import { PageHero, LinkButton, Icon } from '@himsisfo/ui'

const steps = [
  ['filter', '01 · Pilih format', 'Kelas daring, diskusi, atau tantangan'],
  ['calendar', '02 · Catat jadwal', 'Tandai tenggat dan waktu luangmu'],
  ['clock', '03 · Ikuti fleksibel', 'Akses materi sesuai ritmemu sendiri'],
]

export default function Hero({ link }) {
  return (
    <PageHero
      topic="kegiatan"
      eyebrow="Agenda · Ruang Kolaborasi"
      title={
        <>
          Belajar dan
          <br />
          <span>bertumbuh bersama.</span>
        </>
      }
      summary="Ikuti kelas daring, diskusi literasi, dan tantangan portofolio yang terbuka bagi seluruh mahasiswa sesuai ritme waktumu."
      actions={
        <>
          <LinkButton href="#agenda">Lihat agenda</LinkButton>
          <a {...link('karya')}>
            Karya mahasiswa{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      strip={
        <div
          className="portal-dock-grid"
          style={{ '--dock-cols': 3 }}
          aria-label="Cara mengikuti kegiatan"
        >
          {steps.map(([icon, title, detail]) => (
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
