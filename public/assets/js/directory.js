(() => {
  const search = document.getElementById('directory-search')
  const results = document.getElementById('directory-results')
  const status = document.getElementById('directory-status')
  function element(tag, text, className) {
    const el = document.createElement(tag)
    el.textContent = text
    el.className = className
    return el
  }
  const showDirectory = json => {
    const { demo, rows: contacts } = JSON.parse(json)
    const rows = demo ? [
      ...['Wakil Rektor', 'Kepala Prodi Sistem Informasi', 'Sekretariat Prodi Sistem Informasi',
        'Biro Administrasi Akademik (BAA)', 'Keuangan', 'IT Helpdesk']
        .map(role => ({ name: role, role: 'Layanan kampus' })),
      ...['Basis Data', 'Analisis Sistem', 'Pemrograman Web', 'Statistika', 'Jaringan Komputer', 'Manajemen Proyek']
        .map((course, i) => ({ name: 'Dosen Contoh ' + (i + 1), role: 'Dosen', course }))
    ] : contacts
    const filters = element('div', '', 'form-actions')
    filters.setAttribute('role', 'group')
    filters.setAttribute('aria-label', 'Filter kontak')
    status.before(filters)
    let active = 0
    const buttons = ['Semua', 'Dosen', 'Layanan kampus'].map((label, i) => {
      const button = element('button', label, '')
      button.onclick = () => { active = i; render() }
      filters.append(button)
      return button
    })
    function render() {
      const query = search.value.trim().toLowerCase()
      buttons.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === active))
        button.className = 'btn btn-sm ' + (i === active ? 'btn-lime tw:bg-action tw:text-brand' : 'btn-outline')
      })
      const found = rows.filter(row => {
        const lecturer = /\bdosen\b/i.test(row.role) || !!row.course
        return (!active || active === (lecturer ? 1 : 2)) &&
          [row.name, row.role, row.course].filter(Boolean).join(' ').toLowerCase().includes(query)
      })
      status.textContent = (demo ? 'Data contoh. Kontak belum aktif. ' : '') + found.length + ' kontak ditemukan.'
      results.replaceChildren()
      if (!found.length) {
        const reset = element('button', 'Tampilkan semua kontak', 'btn btn-outline')
        reset.onclick = () => { search.value = ''; active = 0; render(); search.focus() }
        results.append(reset)
      }
      for (const row of found) {
        const card = element('article', '', 'side-card')
        card.append(element('h2', row.name, ''), element('p', [row.role, row.course].filter(Boolean).join(' · '), ''))
        const actions = element('div', '', 'form-actions')
        for (const [label, value, prefix] of [['Email',row.email,'mailto:'],['WhatsApp',row.whatsapp,'https://wa.me/']]) {
          if (!value && !demo) continue
          const link = element(demo ? 'button' : 'a', label, 'btn btn-outline btn-sm')
          if (demo) link.disabled = true
          else link.href = prefix + value
          actions.append(link)
        }
        card.append(actions)
        results.append(card)
      }
    }
    search.disabled = false
    search.addEventListener('input', render)
    render()
  }
  window.runDirectory = async encoded => {
    try {
      const decoder = new TextDecoder()
      const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
      const { instance } = await WebAssembly.instantiate(bytes, {directory: {
        render(ptr, length) {
          showDirectory(decoder.decode(new Uint8Array(instance.exports.memory.buffer, ptr, length)))
        }
      }})
      if (!instance.exports.open_directory()) throw Error('Invalid directory')
    } catch {
      status.textContent = 'Direktori gagal dimuat. Periksa dukungan WebAssembly di browser.'
    } finally {
      delete window.runDirectory
    }
  }
})()
