import { Container, LinkButton, Icon } from '@himsisfo/ui'
import { email, instagram } from '../../lib/links'
import { organization } from '../../lib/organization'

const contactLink =
  'tw:flex tw:w-fit tw:max-w-full tw:items-center tw:gap-3 tw:no-underline tw:underline-offset-4 tw:hover:underline tw:focus-visible:underline'

export default function Aspirasi({ link }) {
  return (
    <section className="section-tight">
      <Container>
        <div className="cta-band on-dark tw:relative tw:grid tw:items-center tw:overflow-hidden">
          <div className="cta-copy">
            <p className="eyebrow tw:inline-flex tw:uppercase">Kontak HIMSISFO · 03</p>
            <h2>Punya pertanyaan <span className="grad-text">untuk pengurus?</span></h2>
            <p>Hubungi kami untuk pertanyaan umum atau usulan kegiatan. Untuk masalah pribadi, tanyakan dulu jalur yang sesuai. Hindari mengirim NIM, bukti, atau data orang lain lewat pesan publik.</p>
            <div className="cta-actions tw:flex tw:flex-wrap tw:gap-3 tw:mt-6">
              <LinkButton href={'mailto:' + email}><Icon name="mail" size={17} />Email pengurus</LinkButton>
              <LinkButton variant="light" {...link('aspirasi')}>Panduan aspirasi</LinkButton>
            </div>
          </div>
          <div className="tw:relative tw:grid tw:gap-4 tw:min-w-0 tw:wrap-anywhere">
            <a className={contactLink} href={'https://instagram.com/' + instagram}>
              <Icon name="instagram" className="tw:shrink-0" />
              <span>@{instagram}</span>
            </a>
            <a className={contactLink} href={'mailto:' + email}>
              <Icon name="mail" className="tw:shrink-0" />
              <span>{email}</span>
            </a>
            <a className="tw:font-bold" {...link('tentang','#struktur')}>
              Pengurus {organization.period}{' '}
              <Icon name="arrow-right" size={16} className="action-icon" />
            </a>
            <small>{organization.source}</small>
          </div>
        </div>
      </Container>
    </section>
  )
}
