import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Surat keterangan & dokumen administrasi'
export default function Surat({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-mint">Administrasi</Badge>
          <Badge className="badge-neutral">3 mnt baca</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Permintaan dokumen lebih cepat diproses bila data yang kamu berikan lengkap dan sesuai.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Langkah singkat</h2>
          <ol className="reader-steps tw:grid tw:gap-3 tw:mt-3">
            <li>
              <strong>Tentukan jenis dokumen.</strong> Pastikan nama dokumen dan keperluannya jelas —
              misalnya untuk beasiswa, pekerjaan, atau keperluan internal.
            </li>
            <li>
              <strong>Siapkan data pendukung.</strong> NIM, nama lengkap, program studi, semester, dan
              salinan dokumen terkait bila diminta.
            </li>
            <li>
              <strong>Ajukan ke layanan administrasi resmi.</strong> Ikuti kanal dan formulir yang
              ditetapkan UNSIA, bukan lewat pesan pribadi pengurus.
            </li>
            <li>
              <strong>Simpan salinan dan nomor pengajuan.</strong> Gunakan untuk menanyakan status bila
              proses memerlukan waktu.
            </li>
          </ol>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-info"></use>
          </svg>
          <span>
            HIMSISFO tidak menerbitkan dokumen resmi. Kami membantu memahami persyaratan dan mengarahkan
            ke unit yang tepat.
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
