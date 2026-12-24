import { Badge, LinkButton } from '@himsisfo/ui'
export const title = 'Cuti akademik & perubahan data'
export default function Cuti({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-mint">Administrasi</Badge>
          <Badge className="badge-neutral">5 mnt baca</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Keputusan cuti dan perubahan data punya konsekuensi administratif. Siapkan informasi sebelum
          mengajukan.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Langkah singkat</h2>
          <ol className="reader-steps tw:grid tw:gap-3 tw:mt-3">
            <li>
              <strong>Baca ketentuan resmi.</strong> Pahami syarat, batas waktu, dan dampak cuti terhadap
              masa studi serta pembayaran.
            </li>
            <li>
              <strong>Diskusikan dengan pembimbing akademik.</strong> Pastikan keputusanmu
              mempertimbangkan target kelulusan dan rencana studi.
            </li>
            <li>
              <strong>Siapkan dokumen pendukung.</strong> Kumpulkan berkas yang diminta unit administrasi
              sebelum batas pengajuan.
            </li>
            <li>
              <strong>Ajukan lewat prosedur resmi dan simpan bukti.</strong> Catat nomor pengajuan serta
              status persetujuannya.
            </li>
          </ol>
        </div>
        <div className="reader-callout tw:flex tw:gap-2.5 tw:mt-5 tw:text-muted">
          <svg className="icon" aria-hidden="true">
            <use href="#i-alert"></use>
          </svg>
          <span>
            HIMSISFO tidak dapat menyetujui cuti atau mengubah data akademik. Kami hanya membantu
            memahami alur dan mengarahkan ke unit berwenang.
          </span>
        </div>
        <div className="reader-actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6.5">
          <LinkButton variant="navy" size="sm" {...link('aspirasi', '?mode=pendampingan')}>
            Minta pendampingan{' '}
            <svg className="icon icon-sm icon-arrow" aria-hidden="true">
              <use href="#i-arrow-right"></use>
            </svg>
          </LinkButton>
        </div>
      </div>
    </>
  )
}
