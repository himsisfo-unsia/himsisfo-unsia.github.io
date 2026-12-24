import { Badge, Field, Button, LinkButton } from '@himsisfo/ui'
export const title = 'Tantangan 7 Hari: Rapikan Portofolio'
export default function TantanganPortofolio({ link }) {
  return (
    <>
      <div className="reader-pad">
        <div className="reader-kicker tw:flex tw:flex-wrap tw:items-center tw:gap-2 tw:mb-3.5">
          <Badge className="badge-cyan">Asinkron</Badge>
          <Badge className="badge-lime">Tantangan</Badge>
          <Badge className="badge-neutral">15–21 Feb 2027</Badge>
        </div>
        <h1 className="reader-title">{title}</h1>
        <p className="reader-lead tw:mt-3.5 tw:text-muted">
          Tujuh hari terarah untuk memilih proyek terbaik, menulis ulang studi kasus, dan
          memublikasikannya dengan rapi.
        </p>
        <div className="reader-section tw:mt-6.5">
          <h2>Alur tantangan</h2>
          <ul className="reader-list tw:grid tw:gap-2 tw:mt-2.5">
            <li>
              <strong>Hari 1:</strong> memilih satu proyek terbaik dan menentukan audiensnya.
            </li>
            <li>
              <strong>Hari 3:</strong> menulis ulang masalah, peran, dan proses pengerjaan.
            </li>
            <li>
              <strong>Hari 5:</strong> merapikan visual, tautan, dan bukti hasil.
            </li>
            <li>
              <strong>Hari 7:</strong> memublikasikan studi kasus dan meminta umpan balik.
            </li>
          </ul>
        </div>
        <div className="reader-section tw:mt-6.5">
          <h2>Detail pelaksanaan</h2>
          <ul className="event-detail-list tw:grid tw:gap-2.5 tw:mt-3.5">
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#i-calendar"></use>
              </svg>
              <span>15–21 Februari 2027.</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#i-clock"></use>
              </svg>
              <span>±30 menit per hari; bisa dikerjakan kapan pun.</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#i-users"></use>
              </svg>
              <span>Mahasiswa UNSIA dari semua program studi.</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#i-layout"></use>
              </svg>
              <span>Asinkron — tantangan dengan pendampingan tertulis (contoh).</span>
            </li>
          </ul>
        </div>
        <h3 className="reader-form-title tw:mt-7 tw:pt-6">Ikut tantangan ini</h3>
        <p className="reader-form-sub tw:mt-1.5 tw:text-muted">
          Isi data singkat. Di versi nyata, panduan harian dikirim ke kontak yang dicantumkan.
        </p>
        <div data-form-wrap>
          <form data-demo data-ref-prefix="DTR">
            <div className="form-grid tw:grid tw:gap-4.5">
              <Field>
                <label htmlFor="e5-nama">Nama lengkap</label>
                <input
                  className="input"
                  id="e5-nama"
                  name="nama"
                  type="text"
                  placeholder="Nama kamu"
                  required
                />
              </Field>
              <Field>
                <label htmlFor="e5-kontak">Email atau WhatsApp</label>
                <input
                  className="input"
                  id="e5-kontak"
                  name="kontak"
                  type="text"
                  placeholder="nama@email.com"
                  required
                />
              </Field>
              <Field className="span-2">
                <label htmlFor="e5-catatan">
                  Proyek yang akan dirapikan <span className="optional">(opsional)</span>
                </label>
                <input
                  className="input"
                  id="e5-catatan"
                  name="catatan"
                  type="text"
                  placeholder="Judul proyek atau tautan portofolio"
                />
              </Field>
              <Field className="span-2">
                <label className="check-row tw:flex tw:items-start tw:gap-2.5 tw:text-muted">
                  <input type="checkbox" name="komitmen" required />
                  <span>Saya siap mengikuti tantangan harian selama tujuh hari.</span>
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
                Ikut tantangan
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
            <h3>Kamu terdaftar di tantangan.</h3>
            <p>
              Di versi nyata, panduan harian dan ruang diskusi akan dikirim ke kontak yang kamu
              cantumkan.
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
