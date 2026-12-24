import { PageHero, Container, LinkButton, Card, Button, Icon } from '@himsisfo/ui'
import MainLayout from '../../layouts/MainLayout'
import forms from '../../../../himsisfo-web-content/data/forms.json'
const channels = [
  ['aspirasi', 'Aspirasi', 'Sampaikan saran, kritik, atau ide untuk layanan dan kegiatan HIMSISFO.'],
  [
    'pengaduan',
    'Pengaduan',
    'Laporkan masalah yang kamu alami. Siapkan kronologi, waktu kejadian, dan dampaknya.',
  ],
  [
    'pendampingan',
    'Pendampingan',
    'Ceritakan kendala akademik dan bantuan yang kamu perlukan untuk menentukan langkah berikutnya.',
  ],
]
const guardrails = [
  ['eye-off', 'Periksa privasi formulir', 'Cek apakah email dicatat sebelum kirim'],
  ['lock', 'Lindungi data pribadi', 'Samarkan data pihak lain pada bukti'],
  ['shield', 'Fokus pada fakta', 'Sertakan kronologi dan dampak jelas'],
]

function formUrl(key) {
  const link = forms[key]?.trim()
  if (!link) return null
  const url = new URL(link)
  if (
    url.protocol !== 'https:' ||
    !(
      url.hostname === 'forms.gle' ||
      (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/'))
    )
  ) {
    throw new Error('Periksa tautan Google Forms untuk ' + key)
  }
  return url.href
}

export default function Aspirasi({ site }) {
  return (
    <MainLayout
      site={site}
      title="Aspirasi, Pengaduan dan Pendampingan"
      description="Kanal Google Forms untuk aspirasi, pengaduan, dan pendampingan mahasiswa Sistem Informasi UNSIA."
      scripts={['aspirasi']}
    >
      <main id="konten">
        <Hero {...site} />
        <Layanan />
      </main>
    </MainLayout>
  )
}

function Hero({ link }) {
  return (
    <PageHero
      topic="aspirasi"
      eyebrow="Advokasi · Suara Mahasiswa"
      title={
        <>
          Suarakan fakta,
          <br />
          <span>kawal perubahan.</span>
        </>
      }
      summary="Sampaikan aspirasi, laporkan kendala maupun indikasi kecurangan akademik, atau ajukan pendampingan agar langkahmu terarah dan terlindungi."
      actions={
        <>
          <LinkButton href="#layanan">Pilih layanan</LinkButton>
          <a {...link('pedoman')}>
            Pedoman sikap{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      strip={
        <div className="portal-dock-grid" style={{ '--dock-cols': 3 }} aria-label="Sebelum mengisi">
          {guardrails.map(([icon, title, detail]) => (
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

function Layanan() {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="layanan">
      <Container className="service-options">
        {channels.map(([key, title, description], i) => {
          const href = formUrl(key)
          return (
            <Card key={key} id={key}>
              <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
                0{i + 1} · Google Forms
              </p>
              <h2>{title}</h2>
              <p>{description}</p>
              {href ? (
                <LinkButton variant="navy" href={href} target="_blank" rel="noopener noreferrer">
                  Buka formulir{' '}
                  <Icon name="external" size={16} className="action-icon" />
                </LinkButton>
              ) : (
                <Button variant="outline" type="button" disabled>
                  Formulir belum tersedia
                </Button>
              )}
            </Card>
          )
        })}
      </Container>
      <Container>
        <p className="org-note tw:mt-4.5 tw:text-center">
          HIMSISFO membantu memberikan informasi dan pendampingan. Keputusan akademik dan administratif
          tetap berada pada unit berwenang di UNSIA.
        </p>
      </Container>
    </section>
  )
}
