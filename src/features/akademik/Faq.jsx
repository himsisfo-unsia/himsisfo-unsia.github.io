import { Container, Icon, LinkButton } from '@himsisfo/ui'
import faq from '../../../../himsisfo-web-content/data/faq.json'

const topics = [
  { id: 'perkuliahan', label: 'Perkuliahan', title: 'Sistem kuliah dan akses kelas' },
  { id: 'presensi', label: 'Presensi', title: 'Presensi dan aktivitas belajar' },
  { id: 'krs', label: 'KRS', title: 'KRS, peminatan, dan konversi' },
  { id: 'ujian', label: 'Tugas dan ujian', title: 'Tugas, ujian, dan nilai' },
  { id: 'kp', label: 'Kerja Praktik', title: 'Kerja Praktik (KP)' },
  { id: 'ta', label: 'Tugas Akhir', title: 'Tugas Akhir (TA)' },
  { id: 'administrasi', label: 'Administrasi', title: 'Kalender, administrasi, dan layanan' },
]

const groups = topics
  .map((topic) => ({
    ...topic,
    questions: faq.items.filter((item) => item.category === topic.id),
  }))
  .filter((topic) => topic.questions.length)

const latest = faq.items.filter((item) => item.latest).slice(0, 4)

function AnswerLink({ href, link, children }) {
  const url = new URL(href)
  if (url.origin === 'https://himsisfo-unsia.github.io') {
    const route = url.pathname.replace(/^\/|\/$/g, '') || 'index'
    return <a {...link(route, url.search + url.hash)}>{children}</a>
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Answer({ description, link }) {
  return description.split(/\n\s*\n/).map((paragraph, index) => (
    <p key={index}>
      {paragraph.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^\s)]+\))/g).map((part, partIndex) => {
        const bold = part.match(/^\*\*(.+)\*\*$/)
        if (bold) return <strong key={partIndex}>{bold[1]}</strong>
        const reference = part.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/)
        if (!reference) return part
        return (
          <AnswerLink key={partIndex} href={reference[2]} link={link}>
            {reference[1]}
          </AnswerLink>
        )
      })}
    </p>
  ))
}

function QuestionList({ questions, link }) {
  return (
    <div className="faq-list">
      {questions.map((item) => (
        <details className="faq-item" name="faq" key={item.title} data-category={item.category}>
          <summary>
            <span>{item.title}</span>
            <span className="faq-plus tw:grid tw:place-items-center tw:text-muted tw:flex-none">
              <Icon name="plus" className="icon" />
            </span>
          </summary>
          <div className="faq-answer tw:text-muted">
            <Answer description={item.description} link={link} />
          </div>
        </details>
      ))}
    </div>
  )
}

function FaqFilters() {
  return (
    <div className="faq-controls">
      <div className="search-box tw:relative">
        <Icon name="search" className="icon" />
        <label className="sr-only" htmlFor="cari-faq">Cari pertanyaan akademik</label>
        <input
          id="cari-faq"
          type="search"
          data-search-for="faq"
          placeholder="Cari KRS, presensi, atau kata kunci lain…"
          autoComplete="off"
        />
        <button
          className="search-clear tw:absolute tw:grid tw:place-items-center"
          type="button"
          data-search-clear="faq"
          aria-label="Hapus pencarian FAQ"
          hidden
        >
          <Icon name="x" className="icon" />
        </button>
      </div>
      <div className="chip-row faq-chips" data-filter-group="faq" role="group" aria-label="Topik FAQ">
        <button className="chip" type="button" data-filter="all" aria-pressed="true">
          Semua topik
        </button>
        {groups.map(({ id, label }) => (
          <button key={id} className="chip" type="button" data-filter={id} aria-pressed="false">
            {label}
          </button>
        ))}
      </div>
      <p className="result-line" role="status" aria-atomic="true">
        <strong data-count-for="faq">{faq.items.length}</strong> pertanyaan ditampilkan
      </p>
    </div>
  )
}

export function FaqNotice() {
  return (
    <aside className="faq-notice" aria-label="Status informasi FAQ">
      <Icon name="info" size={19} />
      <div>
        <strong>Panduan tidak resmi</strong>
        <p>
          HIMSISFO merangkum FAQ ini dari rujukan yang tersedia dan pengalaman mahasiswa.
          Informasinya mungkin belum lengkap atau sudah berubah. Untuk jadwal, syarat, dan prosedur
          terbaru, cek pengumuman resmi UNSIA atau tanyakan ke unit kampus terkait.
        </p>
      </div>
    </aside>
  )
}

export function FaqCatalog({ link }) {
  return (
    <>
      <FaqFilters />
      <div className="faq-catalog-results">
        <div className="faq-topics" data-filter-target="faq">
          {groups.map(({ id, title, questions }) => (
            <section className="faq-topic" key={id} aria-labelledby={'faq-topik-' + id}>
              <h2 id={'faq-topik-' + id}>{title}</h2>
              <QuestionList questions={questions} link={link} />
            </section>
          ))}
          <div className="empty-state tw:bg-panel" data-filter-empty="faq" hidden>
            <h2>Pertanyaan tidak ditemukan</h2>
            <p>Coba kata kunci lain atau pilih Semua topik.</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default function Faq({ link }) {
  return (
    <section
      className="section faq-preview tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      id="faq"
      aria-labelledby="judul-faq"
    >
      <Container>
        <div className="faq-grid tw:grid tw:items-start">
          <div className="faq-intro">
            <h2 id="judul-faq">FAQ <span className="mark">terbaru.</span></h2>
            <p>Lihat pertanyaan yang baru diperbarui atau telusuri daftar FAQ Akademik.</p>
            <FaqNotice />
            <LinkButton className="tw:mt-5" {...link('akademik/faq')}>
              Lihat semua FAQ <Icon name="arrow-right" size={17} />
            </LinkButton>
          </div>
          <QuestionList questions={latest} link={link} />
        </div>
      </Container>
    </section>
  )
}
