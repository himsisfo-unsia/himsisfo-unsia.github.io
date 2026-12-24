import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Mengajukan judul tugas akhir'
export default function Ta({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-violet">Tugas Akhir</Badge>
          <Badge className="badge-neutral">7 mnt baca</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Judul yang baik lahir dari masalah yang jelas, bukan dari topik yang terdengar keren. Mulai
          dari rasa penasaran yang spesifik.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Langkah singkat</h2>
          <ol className="reader-steps tw:grid tw:gap-3 tw:mt-3">
            <li>
              <strong>Petakan minat dan konteks.</strong> Pilih area Sistem Informasi yang dekat dengan
              pengalamanmu — kerja, komunitas, atau masalah kampus.
            </li>
            <li>
              <strong>Baca 5–7 referensi awal.</strong> Cari celah atau pertanyaan yang belum terjawab,
              lalu rumuskan masalah dalam satu kalimat.
            </li>
            <li>
              <strong>Tulis pra-proposal singkat.</strong> Muat latar belakang, rumusan masalah, tujuan,
              metode, dan sumber data yang realistis.
            </li>
            <li>
              <strong>Diskusikan dengan calon pembimbing.</strong> Sesuaikan cakupan agar bisa
              diselesaikan dalam waktu yang tersedia.
            </li>
          </ol>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>
            Prosedur pengajuan judul, format proposal, dan penentuan pembimbing mengikuti ketentuan resmi
            program studi.
          </span>
        </div>
        <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
          <LinkButton variant="navy" size="sm" {...link('artikel/dari-tanya-ke-riset')}>
            Baca: Dari tanya ke riset{' '}
            <svg className="icon icon-sm icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </LinkButton>
        </div>
      </div>
    </>
  )
}
