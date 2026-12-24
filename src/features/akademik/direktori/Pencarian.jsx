import { Field } from '@himsisfo/ui'
export default function Pencarian() {
  return (
    <section
      className="section container tw:mx-auto tw:py-[clamp(3.5rem,6vw,6.25rem)] tw:max-sm:py-10"
      aria-label="Direktori kontak kampus"
    >
      <Field>
        <label htmlFor="directory-search">Cari nama, jabatan, unit, atau mata kuliah</label>
        <input className="input" id="directory-search" type="search" autoComplete="off" disabled />
      </Field>
      <p id="directory-status" className="org-note tw:mt-4.5 tw:text-center" role="status">
        Direktori belum tersedia.
      </p>
      <div id="directory-results" className="service-options"></div>
    </section>
  )
}
