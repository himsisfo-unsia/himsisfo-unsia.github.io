import { Badge, Field, Button, LinkButton } from '@himsisfo/ui'
export const title = 'Bedah Karya: Dari Tugas Kuliah ke Portofolio'
export default function BedahKarya({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-violet">Daring</Badge>
          <Badge className="badge-neutral">24 Jan 2027</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Bedah karya bersama: mengubah proyek kelas menjadi studi kasus portofolio yang enak dibaca
          perekrut dan kolaborator.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Yang akan kamu dapatkan</h2>
          <ul className="reader-list tw:grid tw:gap-2 tw:mt-2.5">
            <li>Struktur studi kasus: konteks, masalah, proses, hasil, dan refleksi.</li>
            <li>Cara menentukan peran yang layak ditonjolkan tanpa melebih-lebihkan.</li>
            <li>Sesi tanya jawab dan umpan balik singkat atas karya peserta.</li>
          </ul>
        </div>
        <div className="reader-section tw:mt-6.5">
          <h2>Detail pelaksanaan</h2>
          <ul className="event-detail-list tw:grid tw:gap-2.5 tw:mt-3.5">
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#i-calendar"></use>
              </svg>
              <span>24 Januari 2027 · 19.30–21.00 WIB.</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#i-video"></use>
              </svg>
              <span>Daring melalui tautan pertemuan (contoh); tautan dikirim setelah pendaftaran.</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#i-users"></use>
              </svg>
              <span>Mahasiswa UNSIA dan terbuka untuk umum.</span>
            </li>
          </ul>
        </div>
        <h3 className="reader-form-title tw:mt-7 tw:pt-6">Daftar kegiatan ini</h3>
        <p className="reader-form-sub tw:mt-1.5 tw:text-muted">
          Isi data singkat. Di versi nyata, tautan pertemuan dikirim ke kontak yang dicantumkan.
        </p>
        <div data-form-wrap>
          <form data-demo data-ref-prefix="DTR">
            <div className="form-grid tw:grid tw:gap-4.5">
              <Field>
                <label htmlFor="e2-nama">Nama lengkap</label>
                <input
                  className="input"
                  id="e2-nama"
                  name="nama"
                  type="text"
                  placeholder="Nama kamu"
                  required
                />
              </Field>
              <Field>
                <label htmlFor="e2-kontak">Email atau WhatsApp</label>
                <input
                  className="input"
                  id="e2-kontak"
                  name="kontak"
                  type="text"
                  placeholder="nama@email.com"
                  required
                />
              </Field>
              <Field className="span-2">
                <label htmlFor="e2-catatan">
                  Karya yang ingin dibedah <span className="optional">(opsional)</span>
                </label>
                <input
                  className="input"
                  id="e2-catatan"
                  name="catatan"
                  type="text"
                  placeholder="Judul proyek atau tautan portofolio"
                />
              </Field>
              <Field className="span-2">
                <label className="check-row tw:flex tw:items-start tw:gap-2.5 tw:text-muted">
                  <input type="checkbox" name="komitmen" required />
                  <span>
                    Saya akan berusaha hadir sesuai jadwal, atau menyusul materi yang dibagikan.
                  </span>
                </label>
              </Field>
            </div>
            <div className="form-note tw:flex tw:items-start tw:gap-2.5" style={{ marginTop: '16px' }}>
              <svg className="icon" aria-hidden="true">
                <use href="#i-info"></use>
              </svg>
              <span>
                Mode prototipe: pendaftaran disimulasikan di peramban dan belum terhubung ke server.
              </span>
            </div>
            <div className="form-actions">
              <Button variant="navy" type="submit">
                <svg className="icon icon-sm" aria-hidden="true">
                  <use href="#i-send"></use>
                </svg>
                Daftar sekarang
              </Button>
              <LinkButton variant="outline" {...link('karya')}>
                Batal
              </LinkButton>
            </div>
          </form>
          <div className="demo-success" role="status">
            <span className="success-icon tw:inline-flex tw:items-center tw:justify-center tw:mb-4.5">
              <svg className="icon icon-lg" aria-hidden="true">
                <use href="#i-check"></use>
              </svg>
            </span>
            <h3>Pendaftaranmu tercatat.</h3>
            <p>
              Di versi nyata, tautan pertemuan akan dikirim ke kontak yang kamu cantumkan sebelum sesi
              dimulai.
            </p>
            <div className="ref-code tw:flex tw:flex-wrap tw:items-center tw:gap-2.5 tw:mt-4.5 tw:bg-panel">
              <span>Kode pendaftaran</span>
              <strong data-ref-code>—</strong>
              <button type="button" data-copy-ref>
                <svg className="icon icon-sm" aria-hidden="true">
                  <use href="#i-copy"></use>
                </svg>
                Salin
              </button>
            </div>
            <p className="success-note tw:mt-3">
              Simpan kode ini sebagai bukti pendaftaran. Simulasi prototipe — data tidak benar-benar
              terkirim.
            </p>
            <Button variant="outline" size="sm" type="button" data-form-reset>
              <svg className="icon icon-sm" aria-hidden="true">
                <use href="#i-refresh"></use>
              </svg>
              Daftar ulang
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
