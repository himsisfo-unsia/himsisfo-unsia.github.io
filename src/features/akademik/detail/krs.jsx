import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Panduan pengisian KRS'
export default function Krs({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-violet">KRS</Badge>
          <Badge className="badge-neutral">6 mnt baca</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          KRS adalah rencana belajar satu semester. Isi dengan sadar, bukan sekadar mengejar cepat
          selesai.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Langkah singkat</h2>
          <ol className="reader-steps tw:grid tw:gap-3 tw:mt-3">
            <li>
              <strong>Buka portal akademik.</strong> Pastikan kamu memakai akun resmi dan berada di
              jadwal pengisian yang benar.
            </li>
            <li>
              <strong>Periksa beban studi dan prasyarat.</strong> Lihat capaian mata kuliah sebelumnya
              serta ketentuan beban studi di program studi.
            </li>
            <li>
              <strong>Susun rencana studi.</strong> Pilih kelas yang seimbang antara target kelulusan,
              waktu belajar, dan kemampuanmu semester ini.
            </li>
            <li>
              <strong>Simpan bukti pengisian.</strong> Unduh atau tangkapan layar KRS yang sudah
              tervalidasi, lalu cek ulang beberapa hari kemudian.
            </li>
          </ol>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>
            Jika muncul kendala teknis saat mengisi KRS, catat pesan galat, waktu kejadian, dan mata
            kuliah yang terdampak. Kirim ke kanal aspirasi bila kamu butuh diarahkan.
          </span>
        </div>
        <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
          <LinkButton variant="navy" size="sm" {...link('aspirasi')}>
            Laporkan kendala KRS{' '}
            <svg className="icon icon-sm icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </LinkButton>
        </div>
      </div>
    </>
  )
}
