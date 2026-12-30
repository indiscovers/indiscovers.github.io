# Pengembangan dengan JavaScript

Gunakan Node.js dan npm yang kompatibel dengan dependensi di lockfile. QA akhir memakai Node 26.14.0 dan npm 11.21.3 di Windows. Proyek memakai ESM, JSX dan CSS Modules. Evaluasi [TypeScript](refactor/typescript-readiness.md) disimpan untuk rujukan.

## Menjalankan proyek

Dari root repositori, gunakan `npm ci` untuk instalasi bersih. Perintah ini mengganti isi node_modules. Jalankan `npm run dev` dan buka alamat loopback yang dicetak Vite. Untuk memeriksa hasil produksi, gunakan `npm run build` lalu `npm run preview`. Hentikan server preview sebelum menjalankan [tes browser](testing.md).

Jalankan `npm run lint` dan `npm run format:check` saat mengedit. `npm run format` menulis ulang seluruh JS, JSX, MJS dan CSS yang tercakup. Untuk perubahan lokal, format hanya file yang sedang diubah. Periksa `git diff` dan jalankan `npm run check` sebelum menyelesaikan pekerjaan.

## Menambah section dan fitur

1. Tentukan ID unik, misalnya `projects`. Ekspor `projectsSection` bernilai `{ id: 'projects', label: 'projectsNav' }` di `src/config/navigation.js`. Tambahkan ke array navigation sesuai urutan tampilan jika section perlu tautan menu.
2. Tambahkan `projectsNav`, `projectsIndex` dan `projectsHeading` ke kedua kamus. Periksa penomoran indeks section berikutnya. Untuk teks editorial baru, sesuaikan [skema CMS dan validasi](content-management.md).
3. Buat komponen di `src/features/projects` sesuai [contoh section](component-guidelines.md#contoh-section). Tambahkan logika, hook dan CSS Module khusus fitur di folder itu. Gunakan `src/utils` untuk fungsi murni yang benar-benar dipakai bersama.
4. Render komponen di `src/pages/HomePage.jsx` sesuai urutan navigasi. Teruskan `t` dan konten bahasa aktif. Pertahankan tujuan skip link `#main` dan bagian atas `#home`.
5. Periksa tautan desktop dan mobile, indikator aktif, posisi di bawah header, scroll akhir dan kondisi saat section tidak tampil. Perluas tes navigasi serta daftar elemen yang dipotong di `e2e/capture.js` bila desain baru disetujui.

## Menambah halaman

Situs sekarang memakai satu dokumen dan navigasi hash. Untuk tujuan di halaman yang sama, ikuti langkah section. Untuk URL halaman terpisah, tentukan terlebih dahulu URL, perilaku muat ulang dan navigasi kembali.

- Buat komposisi di `src/pages` dengan satu `main#main` dan judul utama. Pertahankan shell App, preferensi, header, footer dan skip link. Pilih komposisi menurut pathname di App bila menggunakan satu entri. Pastikan URL yang tidak dikenal punya perilaku yang disepakati.
- Tetapkan tautan halaman dan anchor per halaman. Tautan `#about` hanya menjangkau dokumen aktif. Jika berpindah halaman tanpa memuat ulang, perbarui pengamatan navigasi dan reveal ketika komposisi berubah, termasuk penanganan fokus serta riwayat browser.
- Periksa canonical, judul, deskripsi, Open Graph, JSON-LD dan sitemap. Bila butuh metadata statis berbeda per URL, siapkan entri HTML dan keluaran build per halaman serta periksa injeksi tema dan CSP pada tiap entri.
- Uji akses langsung, refresh, Back dan Forward, tautan dari halaman lain, fallback SPA Cloudflare, aset, scroll dan kedua tema. Tidak ada router yang terpasang saat ini.

## Menambah terjemahan

Untuk teks baru, gunakan kunci yang sama di `src/i18n/id.js` dan `en.js`, lalu baca melalui `t`. Label bersama ada di `src/i18n/index.js`. Periksa spasi yang memisahkan teks dan elemen sebaris. Sertakan nama aksesibel, tooltip, alt, placeholder dan pesan status bila relevan.

Untuk bahasa tambahan, daftarkan kode beserta nama tombol di `src/config/site.js` dan kamus di `src/i18n/index.js`. Tambahkan blok deskripsi di `.pages.yml` serta `src/content/descriptions.json`. Periksa validasi, pilihan judul postingan yang sekarang hanya mengenal `titleEn`, bahasa iframe, penyimpanan, atribut lang dan metadata. Perluas tes i18n, E2E, axe dan matriks visual. Tetapkan keputusan tersendiri sebelum mengubah bahasa default atau kartu berbagi.

## Menambah platform sosial

1. Definisikan profil dengan id, nama, handle, URL dan host yang diizinkan di `src/config/social.js`. Gunakan id yang sama untuk atribut data-platform dan gaya. X saat ini memakai id `twitter` dan nama data CMS `x`.
2. Tambahkan JSON dengan daftar posts ke `src/content` dan skema di `.pages.yml`. Sesuaikan pola URL akun, batas jumlah dan gambar. Perluas daftar platform di `scripts/content/check.js` serta pemilihan pola di `scripts/content/validate.js`.
3. Gabungkan profil dan data di `features/social/Social.jsx`. Sesuaikan pemilihan ikon di SocialCard serta label, jenis media dan dimensi di PostLink. Saat ini cabang selain TikTok pada PostLink memakai label X. Tambahkan tampilan tersendiri jika diperlukan dan pertahankan Carousel generik.
4. Mulai dari tautan biasa. Jika integrasi memerlukan embed, evaluasi sumber eksternal, sanitasi, pembatasan CSP, kebijakan pesan iframe, fallback dan izin publikasi sebelum mengaktifkannya.
5. Tambahkan tes URL valid dan salah, konten tersembunyi, gambar kosong, jumlah postingan, akses keyboard dan rasio thumbnail. Periksa profil di JSON-LD dan kedua kamus.

Untuk pengaturan warna dan font, ikuti [panduan desain](design-system.md#prosedur-perubahan).
