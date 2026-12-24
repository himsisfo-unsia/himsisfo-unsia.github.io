import { Container } from '@himsisfo/ui'
import { email } from '../../lib/links'
export default function Faq({ link }) {
  return (
    <section className="section tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10" id="faq">
      <Container>
        <div className="faq-grid tw:grid tw:items-start">
          <div className="faq-intro">
            <p className="eyebrow tw:inline-flex tw:items-center tw:font-semibold tw:uppercase">
              FAQ · 05
            </p>
            <h2>
              Pertanyaan yang <span className="mark">sering muncul.</span>
            </h2>
            <p>
              Belum ketemu jawabannya? Kanal aspirasi HIMSISFO terbuka untuk pertanyaan apa pun seputar
              akademik dan administrasi.
            </p>
            <a
              className="link-arrow head-link tw:inline-flex tw:items-center tw:gap-2 tw:font-bold"
              {...link('aspirasi')}
              style={{ display: 'inline-flex', marginTop: '18px' }}
            >
              Tanya lewat kanal aspirasi{' '}
              <svg className="icon icon-arrow" aria-hidden="true">
                <use href="#i-arrow-right"></use>
              </svg>
            </a>
          </div>
          <div className="faq-list">
            <details className="faq-item" name="faq" open>
              <summary>
                Apa itu kelas asinkron, dan apakah saya harus hadir di jam tertentu?
                <span className="faq-plus tw:grid tw:place-items-center tw:text-muted tw:flex-none">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </span>
              </summary>
              <div className="faq-answer tw:text-muted">
                <p>
                  Kelas asinkron dirancang agar kamu bisa belajar kapan pun dalam tenggat yang
                  ditentukan. Materi, tugas, dan diskusi biasanya tersedia di LMS; tidak ada kewajiban
                  hadir serentak. Ketentuan detail tiap mata kuliah mengikuti kontrak belajar dari dosen.
                </p>
              </div>
            </details>
            <details className="faq-item" name="faq">
              <summary>
                Bagaimana cara mengisi KRS dengan benar?
                <span className="faq-plus tw:grid tw:place-items-center tw:text-muted tw:flex-none">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </span>
              </summary>
              <div className="faq-answer tw:text-muted">
                <p>
                  Masuk ke portal akademik sesuai jadwal, periksa beban studi dan prasyarat, susun
                  rencana studi, lalu simpan bukti pengisian. Jika muncul kendala teknis, catat pesan
                  galat dan waktu kejadian sebelum menghubungi layanan terkait.
                </p>
              </div>
            </details>
            <details className="faq-item" name="faq">
              <summary>
                Saya terkendala saat mengakses LMS atau portal. Ke mana harus melapor?
                <span className="faq-plus tw:grid tw:place-items-center tw:text-muted tw:flex-none">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </span>
              </summary>
              <div className="faq-answer tw:text-muted">
                <p>
                  Kumpulkan tangkapan layar, waktu kejadian, dan mata kuliah yang terdampak. Sampaikan ke
                  layanan teknis resmi UNSIA; bila kamu bingung menentukan kanal, kirim cerita kendalamu
                  ke pendampingan HIMA untuk diarahkan.
                </p>
              </div>
            </details>
            <details className="faq-item" name="faq">
              <summary>
                Apakah HIMSISFO bisa mengubah nilai atau memutuskan cuti akademik?
                <span className="faq-plus tw:grid tw:place-items-center tw:text-muted tw:flex-none">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </span>
              </summary>
              <div className="faq-answer tw:text-muted">
                <p>
                  Tidak. HIMSISFO adalah organisasi mahasiswa yang membantu informasi dan pendampingan.
                  Keputusan akademik dan administratif tetap berada pada program studi dan unit resmi
                  UNSIA.
                </p>
              </div>
            </details>
            <details className="faq-item" name="faq">
              <summary>
                Apakah saya harus aktif di kepengurusan untuk memakai layanan HIMSISFO?
                <span className="faq-plus tw:grid tw:place-items-center tw:text-muted tw:flex-none">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </span>
              </summary>
              <div className="faq-answer tw:text-muted">
                <p>
                  Tidak. Semua layanan informasi terbuka tanpa login dan tanpa keanggotaan. Partisipasi
                  di kepengurusan atau kepanitiaan bersifat sukarela.
                </p>
              </div>
            </details>
            <details className="faq-item" name="faq">
              <summary>
                Bagaimana jika saya ingin mengirim pertanyaan secara anonim?
                <span className="faq-plus tw:grid tw:place-items-center tw:text-muted tw:flex-none">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-plus"></use>
                  </svg>
                </span>
              </summary>
              <div className="faq-answer tw:text-muted">
                <p>
                  Periksa keterangan Google Forms sebelum mengisi. Jika formulir mencatat email atau
                  mewajibkan identitas, pesanmu tidak anonim.
                </p>
              </div>
            </details>
          </div>
        </div>
      </Container>
    </section>
  )
}
