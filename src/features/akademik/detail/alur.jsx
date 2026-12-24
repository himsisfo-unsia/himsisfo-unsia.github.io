import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Memahami alur perkuliahan PJJ'
export default function Alur({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-cyan">Perkuliahan</Badge>
          <Badge className="badge-neutral">5 mnt baca</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Kuliah jarak jauh tetap punya ritme yang jelas. Mengenali tahapannya membantu kamu tahu kapan
          harus membaca, mengerjakan, dan meminta bantuan.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Langkah singkat</h2>
          <ol className="reader-steps tw:grid tw:gap-3 tw:mt-3">
            <li>
              <strong>Pahami struktur semester.</strong> Catat tanggal mulai, masa KRS, UTS, UAS, dan
              pengumuman hasil studi dari kalender resmi.
            </li>
            <li>
              <strong>Ikuti ritme kelas asinkron.</strong> Buka materi dan tenggat tiap pekan, lalu
              blokir waktu belajar yang realistis di kalender pribadimu.
            </li>
            <li>
              <strong>Catat tenggat di satu tempat.</strong> Gabungkan tenggat semua mata kuliah agar
              tidak menumpuk tanpa terasa.
            </li>
            <li>
              <strong>Gunakan kanal bantuan lebih awal.</strong> Jangan menunggu mendekati tenggat untuk
              bertanya soal teknis atau administrasi.
            </li>
          </ol>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>
            Setiap program studi dapat memiliki ketentuan berbeda. Cocokkan selalu dengan panduan resmi
            UNSIA dan kontrak belajar mata kuliah.
          </span>
        </div>
        <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
          <LinkButton variant="navy" size="sm" {...link('aspirasi')}>
            Tanya lewat kanal aspirasi{' '}
            <svg className="icon icon-sm icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </LinkButton>
        </div>
      </div>
    </>
  )
}
