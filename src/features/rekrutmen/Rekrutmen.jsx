import { PageHero, Container, LinkButton, Icon } from '@himsisfo/ui'
import MainLayout from '../../layouts/MainLayout'
import { email } from '../../lib/links'
import { period } from '../../lib/organization'
import recruitment from '../../../../himsisfo-web-content/data/recruitment.json'
import structure from '../../../../himsisfo-web-content/data/operational-structure.json'

const url = recruitment.formUrl?.trim()
if (url && new URL(url).protocol !== 'https:') throw new Error('Gunakan HTTPS untuk tautan pendaftaran')
const mail =
  'mailto:' +
  email +
  '?subject=' +
  encodeURIComponent('Minat menjadi kader HIMSISFO') +
  '&body=' +
  encodeURIComponent(
    'Halo HIMSISFO, saya ingin mengikuti kaderisasi.\n\nNama: \nDivisi atau bidang yang diminati: \nHal yang ingin saya pelajari: \nWaktu yang tersedia: \n\nMohon informasi langkah berikutnya.',
  )

export default function Rekrutmen({ site }) {
  return (
    <MainLayout
      site={site}
      title="Gabung sebagai Kader"
      description="Kenali kaderisasi HIMSISFO UNSIA dan sampaikan minat untuk bergabung."
      scripts={['rekrutmen']}
    >
      <main id="konten" className="join">
        <Hero />
        <Divisi {...site} />
        <Kaderisasi {...site} />
      </main>
    </MainLayout>
  )
}

function Hero() {
  return (
    <PageHero
      topic="rekrutmen"
      eyebrow={`Kaderisasi · ${period}`}
      title={
        <>
          Gabung sebagai
          <br />
          <span>kader HIMSISFO.</span>
        </>
      }
      summary="Kenali HIMSISFO, belajar bersama sesama mahasiswa SI, dan ikut berkontribusi sebagai kader."
      actions={
        <>
          <LinkButton href="#gabung">Sampaikan minat</LinkButton>
          <a href="#kaderisasi">
            Kenali kaderisasi{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </>
      }
      strip={
        <aside className="join-form" id="gabung" aria-label="Pendaftaran calon kader">
          {url ? (
            <LinkButton href={url} target="_blank" rel="noopener noreferrer">
              Buka formulir pendaftaran{' '}
              <Icon name="external" size={16} className="action-icon" />
            </LinkButton>
          ) : (
            <>
              <label htmlFor="division">Bidang yang kamu minati</label>
              <select className="select" id="division">
                <option value="Belum menentukan">Belum menentukan divisi</option>
                {structure.divisions.map((division) => (
                  <option key={division.shortName}>{division.name}</option>
                ))}
              </select>
              <LinkButton id="join-mail" href={mail}>
                Buka draf email{' '}
                <Icon name="arrow-up-right" size={16} className="action-icon" />
              </LinkButton>
              <p>Lengkapi dan kirim draf melalui aplikasi email.</p>
            </>
          )}
        </aside>
      }
    />
  )
}

function Divisi({ link }) {
  return (
    <section
      className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="divisi"
      aria-labelledby="judul-divisi"
    >
      <Container className="join-section">
        <div>
          <h2 id="judul-divisi">Kenali divisi HIMSISFO</h2>
          <p>Lihat bidang yang bisa kamu pelajari selama kaderisasi.</p>
          <a className="join-link" {...link('tentang', '#struktur')}>
            Lihat susunan pengurus{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </div>

        <div className="join-list">
          {structure.divisions.map((division) => (
            <details name="division-info" key={division.shortName}>
              <summary>
                {division.name}
                <Icon name="chevron-down" size={18} className="division-chevron" />
              </summary>
              <p>{division.summary}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Kaderisasi({ link }) {
  return (
    <section
      className="section section-alt tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="kaderisasi"
      aria-labelledby="judul-kaderisasi"
    >
      <Container className="join-section">
        <div>
          <h2 id="judul-kaderisasi">Alur kaderisasi</h2>
          <p>Belajar bersama pengurus dan mulai berkontribusi sesuai minat serta waktu yang kamu punya.</p>
          <a className="join-link" {...link('pedoman')}>
            Baca pedoman sikap{' '}
            <Icon name="arrow-right" size={16} className="action-icon" />
          </a>
        </div>

        <ol className="join-list">
          {recruitment.steps.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
