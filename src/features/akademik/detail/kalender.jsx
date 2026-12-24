import { Badge } from '@himsisfo/ui'
export const title = 'Membaca kalender akademik'
export default function Kalender() {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-cyan">Perkuliahan</Badge>
          <Badge className="badge-neutral">4 mnt baca</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Kalender akademik adalah alat perencanaan, bukan sekadar daftar tanggal. Gunakan untuk mengatur
          energi dan waktu belajar.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Langkah singkat</h2>
          <ol className="reader-steps tw:grid tw:gap-3 tw:mt-3">
            <li>
              <strong>Tandai tanggal yang mengubah ritme.</strong> Awal kuliah, KRS, UTS, UAS, dan
              pengumuman hasil adalah lima titik utama.
            </li>
            <li>
              <strong>Hitung mundur dari tenggat.</strong> Bagi tugas besar menjadi beberapa bagian kecil
              dan letakkan di kalender pribadi.
            </li>
            <li>
              <strong>Siapkan waktu cadangan.</strong> Sisakan beberapa hari sebelum tenggat untuk
              kendala teknis atau revisi.
            </li>
          </ol>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>
            Tanggal pada kalender di halaman ini adalah ilustrasi prototipe. Selalu gunakan kalender
            resmi yang diterbitkan UNSIA.
          </span>
        </div>
      </div>
    </>
  )
}
