# himsisfo-web

Jalankan npm ci lalu npm run dev di folder ini. Buka http://localhost:4321/. Jalankan aplikasi pasangan di terminal kedua untuk navigasi lintas situs.

## GitHub Pages

Publikasikan situs utama dari repositori `himsisfo-unsia/himsisfo-unsia.github.io`. Alamatnya `https://himsisfo-unsia.github.io/`. Redaksi diterbitkan dari repositori `himsisfo-unsia/redaksi` di `/redaksi/`.

Gunakan variabel ini pada langkah build di GitHub Actions. Untuk percobaan build di PowerShell, jalankan dari folder aplikasi.

```powershell
$env:BASE_PATH = '/'
$env:PUBLIC_PEER_URL = 'https://himsisfo-unsia.github.io/redaksi/'
npm run build
```

Di **Settings → Pages**, pilih **GitHub Actions**. Simpan checkout `himsisfo-web-content` di sebelah folder aplikasi dan publikasikan hanya keluaran `dist/`. Nilai di `.env.example` digunakan untuk pengembangan lokal.

Setelah kode dan data publik ada di GitHub, buka **Actions → Uji dan terbitkan Pages → Run workflow**. Biarkan opsi `publish` kosong untuk menguji build dan mengunduh hasilnya. Centang `publish` saat siap membuka situs ke publik.

## Mengedit tampilan

Mulai dari [Home](src/features/home/Home.jsx). Urutan komponen di sini menentukan susunan halaman. Rute Astro berada di src/pages, komponen khusus di src/features, dan metadata di src/layouts. Gunakan src/lib/links.ts untuk URL server serta disk.

- Panduan dan acara berada di src/features/akademik/detail dan src/features/kegiatan/detail. Ekspor title dan komponen default untuk membuat halaman detail.
- Tulis kelas Tailwind 4 lengkap di JSX dengan awalan tw: (contoh tw:flex tw:gap-4). Awalan memisahkan kelas Tailwind dari gaya lama. src/styles/app.css memuat token bersama tanpa Preflight.
- Gunakan Button untuk aksi dan LinkButton untuk tautan. Warna, komponen, navigasi, skrip umum dan gaya bersama berasal dari @himsisfo/ui. MainLayout memberikan kontak dan siteLinks dari aplikasi.
- npm run dev dan npm run build menyiapkan app.js dan app.css otomatis. Jangan mengedit berkas keluaran di public/assets secara langsung.
- Periksa halaman bertingkat, tautan silang, tema gelap dan navigasi keyboard. Konten contoh masih digunakan untuk prototipe.

## Versi UI

Versi 1.3.4 disertakan sebagai arsip lokal di vendor agar npm ci dapat berjalan sebelum repo GitHub tersedia. Setelah tag yang sama tersedia di GitHub, jalankan npm install "github:OWNER/himsisfo-ui#v1.3.4" dengan OWNER sebenarnya. Periksa package.json dan package-lock.json, uji npm ci dan npm run build, lalu simpan keduanya bersama. Pulihkan pasangan manifest dan lockfile sebelumnya untuk kembali ke versi lama. Jangan pindahkan tag rilis.
Struktur organisasi dibaca saat build dari ../himsisfo-web-content/data/organization.json. Checkout kedua repositori berdampingan. Awali nama setiap divisi dengan "Divisi " agar terhitung di beranda. Jalankan build ulang setelah perubahan.

Untuk pratinjau tanpa server, buka dist/index.html setelah npm run build. Bangun kedua aplikasi di folder sejajar untuk navigasi lintas situs.

Kontak resmi dibaca saat build dari ../himsisfo-web-content/data/contacts.json. Letakkan repositori konten tersebut di sebelah aplikasi dan build ulang setelah kontak berubah.

## Direktori dosen

Halaman /akademik/kontak-dosen/ memakai noindex dan tidak ditautkan dari menu.
Semua orang yang mendapatkan bundle publik bisa membaca data. Gunakan hanya
kontak yang disetujui untuk publikasi. Jangan masukkan nomor pribadi terbatas.

Gunakan Rust stable, Cargo dan Node.js. Pasang target dengan `rustup target add wasm32-unknown-unknown`. Simpan sumber lokal di .directory-private/lecturers.json
dalam bentuk array objek. Isi name, minimal satu dari role atau course, dan minimal satu dari email atau whatsapp. Gunakan 8–15 digit termasuk kode negara tanpa tanda baca. Entri dengan approvedForPublication bernilai false ditolak.
Jalankan dari repositori web:

- node tools/directory/build.mjs encrypt untuk membuat paket baru dan mengganti kunci.
- node tools/directory/build.mjs build untuk membuat ulang modul dari paket yang ada.
- npm run build untuk menghasilkan situs setelah modul dibuat.

Simpan salinan kunci .directory-private/key.bin yang cocok dengan setiap versi paket
secara terpisah. Untuk build di mesin lain, tempatkan kunci di lokasi yang sama dan
checkout himsisfo-web-content di sebelah repositori ini. Jangan commit kunci, sumber
lokal, atau bundle hasil kompilasi. Tanpa modul, halaman menampilkan status belum
tersedia. Perintah demo hanya untuk lingkungan kosong. Dekripsi otomatis berarti
kunci ikut didistribusikan dalam WASM meski file kunci diabaikan Git.

Sebelum menjalankan demo, encrypt, atau build, siapkan .directory-private/phrase.txt
dalam UTF-8 (1–1024 byte setelah spasi tepi dibuang). Frasa dipakai sebagai
data autentikasi AES-GCM untuk pembungkus kunci, bukan sebagai kata sandi pengguna.
Setiap build membuat pembungkus baru dan mengacak posisi serta cara pemulihan
setiap byte. Mengubah frasa lalu menjalankan build tidak mengubah paket lama
dan tidak mencabut akses ke modul yang sudah tersebar. Untuk build ulang pada
mesin lain, siapkan juga berkas frasa lokal dan jalankan build sebelum Astro.

## Pemeriksaan build

Jalankan npm test sesudah npm run build untuk mengecek rute, aset lokal, dan kelas dari pustaka UI. Set TEST_PEER=1 saat kedua folder dist tersedia sejajar agar tautan ke situs pasangan ikut diperiksa. Tambahkan rute baru ke tests/build.test.mjs.
