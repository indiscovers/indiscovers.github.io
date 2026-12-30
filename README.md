# Indiscovers

Landing page Indiscovers dengan React dan Vite.

## Panduan proyek

Proyek tetap menggunakan JavaScript dan JSX. Gunakan panduan berikut sesuai pekerjaan yang akan dilakukan.

| Kebutuhan | Panduan |
|---|---|
| Memahami alur data, state dan build | [Arsitektur](docs/architecture.md) |
| Menambahkan section, fitur, halaman, bahasa atau platform | [Pengembangan](docs/development.md) |
| Menggunakan komponen bersama dan carousel | [Panduan komponen](docs/component-guidelines.md) |
| Mengubah tema, tipografi dan gerak | [Sistem desain](docs/design-system.md) |
| Mengedit deskripsi, postingan dan gambar | [Pengelolaan konten](docs/content-management.md) |
| Menjalankan tes dan memeriksa perbedaan | [Pengujian](docs/testing.md) |
| Meninjau hasil refactor | [Laporan akhir](docs/refactor/final-report.md) dan [progres](docs/refactor/progress.md) |

## Pengembangan lokal

Gunakan Node.js versi yang didukung Vite, lalu jalankan

```sh
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite. Untuk membuat build produksi, jalankan `npm run build`.

Gunakan `npm run preview` untuk meninjau dist. Jalankan `npm run check` untuk pemeriksaan lengkap. Tes browser memakai Edge dan port 4173. Tes visual memerlukan folder `indiscovers-visual-theme-switch` di samping repositori. Lihat [persiapan pengujian](docs/testing.md#persiapan).

## Struktur

- `src/main.jsx` memuat `src/styles/global.css` sebelum merender `src/app/App.jsx`. App mengatur preferensi, tautan lewati navigasi, header, halaman utama dan footer.
- `src/pages/HomePage.jsx` menyusun isi `<main>` dari `src/features/hero`, `about`, `social` dan `contact`. Komponen, hook dan CSS khusus setiap fitur berada dalam folder fitur tersebut.
- `src/components/ui` berisi tombol, ikon, tautan dan carousel bersama. `src/components/layout` berisi header, footer, navigasi, logo, container, section dan CSS tata letak bersama. `Section.module.css` dipakai oleh SectionHead, About dan useReveal.
- `src/hooks` berisi usePreferences dan useReveal. Fungsi pembentuk URL aset dan penggabung nama kelas berada di `src/utils`.
- Tambahkan teks antarmuka dengan kunci yang sama di `src/i18n/id.js` dan `src/i18n/en.js`. Label merek yang sama untuk kedua bahasa ada di `src/i18n/index.js`. Deskripsi halaman mengikuti bahasa aktif. Kartu Open Graph dan Twitter tetap memakai metadata Indonesia dari `id.js`.
- Konten Pages CMS berada di `src/content`. HomePage membaca paragraf dari `descriptions.json` sesuai bahasa aktif. Judul postingan memakai judul utama bila `titleEn` kosong. Konfigurasi publik berada di `src/config`.
- `public/assets` berisi font, logo, ilustrasi dan Media Kit. Thumbnail CMS berada di `public/uploads`.

Token warna, tipografi, jarak, bayangan dan animasi berada di [tokens.css](src/styles/tokens.css). Lihat [panduan desain](docs/design-system.md) untuk nilai tema, breakpoint dan pemeriksaan visual.

Metadata pencarian dan kartu sosial ada di `index.html`. Saat mengganti domain, perbarui juga `public/robots.txt` dan `public/sitemap.xml`.

## Komponen bersama

| Komponen | Pemakaian |
|---|---|
| `Button` | Dengan `href` menghasilkan tautan. Tanpa `href` menghasilkan tombol. Gunakan `type="submit"` untuk mengirim formulir. Gaya awal `primary`, pilihan lain `variant="outline"`. Saat `loading` atau `disabled` aktif, tombol dinonaktifkan. Formulir menentukan teks status sesuai bahasa. |
| `ExternalLink` | Untuk tautan yang membuka tab baru dengan `rel="noopener noreferrer"`. Pada Button dengan href, gunakan `external` untuk perilaku yang sama. |
| `IconButton` | Gunakan `icon` untuk nama ikon dan `label` untuk nama aksesibel. Teruskan atribut ARIA, ref dan handler sesuai kontrol. |
| `BrandLink` | Logo menuju `#home`. Header memakai ukuran 38 dengan label beranda, footer memakai ukuran 26 dengan nama merek sebagai teks tautan. |
| `Container` | Menerapkan lebar konten pada elemen itu sendiri. Gunakan `as` untuk header, footer atau section. Elemen awalnya div. |
| `Section` | Menggabungkan id navigasi, `data-reveal` dan SectionHead. Isi `index` dengan label section. Opsi `fullWidth` mempertahankan latar selebar layar dan membatasi lebar isi seperti pada Media Sosial. |

### Carousel

Komponen [Carousel](src/components/ui/Carousel/Carousel.jsx) mengatur indeks, arah, fokus keyboard, sentuhan dan autoplay. [CarouselControls](src/components/ui/Carousel/CarouselControls.jsx) menampilkan tombol putar atau jeda, titik dan panah. Jika daftar kosong, carousel tidak merender elemen. Jika hanya ada satu item, kontrol dan autoplay tidak aktif.

- Berikan `items`, `name` dan `labels` untuk nama grup, putar, jeda, sebelumnya, berikutnya dan tujuan tiap titik. Lihat [SocialCard](src/features/social/SocialCard.jsx) untuk contoh.
- `renderSlide(item, active, index)` mengembalikan satu elemen utama per item dengan key. Renderer mengatur tampilan slide nonaktif, `aria-hidden` dan `tabIndex` atau `inert`. Saat panah keyboard dipakai di dalam slide, fokus berpindah ke tombol pertama atau elemen utama slide tujuan.
- `settings` memuat `intervalMs`, `visibilityThreshold`, `swipeDistance` dan `swipeRatio`. Gunakan `suspended` untuk menjeda sementara selama dialog terbuka tanpa mengubah pilihan putar atau jeda pengguna.
- Filter URL, judul, batas jumlah postingan dan thumbnail berada di `src/features/social`. PostLink menampilkan kartu manual TikTok dan X. XPost menampilkan kutipan dan XPostDialog memuat iframe melalui portal.

## Build dan aset

Jalankan `npm run build` dari root proyek untuk menjalankan ketiga tahap berikut secara berurutan.

1. npm menjalankan `prebuild` melalui `scripts/content/check.js`. Validasi membaca pola URL dari `.pages.yml`, memeriksa deskripsi dan postingan serta mencocokkan nama dan format unggahan dengan Sharp di `scripts/images/check-uploads.js`. Kesalahan menghentikan build sebelum Vite berjalan.
2. Vite memakai plugin di `scripts/build`. Validasi dan plugin X memakai `scripts/content/x-embed.js` untuk memeriksa akun dan ID serta mengambil teks dari embed. Plugin tema menyisipkan `src/theme.js` sebelum aplikasi dimuat. Pada build produksi, plugin menghitung hash CSP dari teks skrip yang telah disisipkan kunci penyimpanan dan dinormalisasi akhir barisnya.
3. Sharp menjalankan optimasi di `scripts/images/optimize.js` hanya pada salinan di `dist`. Logo ditargetkan 128 × 128, sedangkan JPEG dan PNG unggahan ditargetkan maksimal 720 × 480 tanpa memperbesar atau memotong gambar. Skrip memilih hasil yang lebih kecil antara versi olahan dan sumber. Untuk PNG unggahan, file asli tetap tersedia dan thumbnail produksi memakai WebP dengan akhiran `.png.webp`. GIF, WebP dan AVIF unggahan disalin apa adanya.

Pertahankan file sumber di `public`. Periksa hasil dengan `npm run preview`. Tampilan thumbnail memakai `object-fit: cover` dengan rasio 9:16 untuk TikTok dan 16:9 untuk X. Gambar yang berbeda rasio dapat terpotong di kartu.

## Deployment Cloudflare Workers

Setiap push ke `main` memicu Cloudflare Workers Builds. Build menjalankan `npm run build` dan menerbitkan isi `dist` ke [indiscovers.com](https://indiscovers.com/) melalui Worker `indiscovers-github-io`. Konfigurasi Worker ada di `wrangler.json`. Pemicu GitHub dikelola di Cloudflare pada Workers & Pages → indiscovers-github-io → Settings → Build.

Halaman ini mencakup Tentang, Media Sosial, Kontak, pilihan bahasa, tema gelap, dan tombol salin email.

## Mengelola konten terbaru

1. Masuk di [Pages CMS](https://app.pagescms.org/) dengan GitHub dan beri aplikasi akses hanya ke repo `indiscovers/indiscovers.github.io`.
2. Pilih repo dan branch `main` setelah integrasi digabungkan. Untuk mencoba tanpa menerbitkan, pilih branch pengujian yang memuat konfigurasi CMS.
3. Buka **Konten terbaru · TikTok** atau **Konten terbaru · X**. Tambahkan entri ke **Daftar konten**. Isi judul Indonesia dan tautan postingan. Judul Inggris dan thumbnail opsional. Gunakan rasio 9:16 untuk TikTok dan 16:9 untuk X. Gunakan tautan postingan asli dari akun Indiscovers.
4. Aktifkan **Tampilkan di website** dan simpan. Periksa status **Workers Builds: indiscovers-github-io** pada commit di GitHub. Setelah deploy dari `main` berhasil, periksa bagian [Media Sosial](https://indiscovers.com/#social).

Untuk **Konten terbaru · X**, kosongkan **Kode embed X (opsional)** untuk kartu manual. Untuk membuka postingan di popup, tempel satu kode lengkap dari X Publish. Judul dan URL tetap wajib. Gunakan URL dan embed dari postingan @indiscovers yang sama. Preview memakai judul dan teks asli, bukan thumbnail. HTML dan script dari CMS tidak dijalankan. Widget X dimuat setelah pengunjung memilih **Lihat postingan**. Jika widget gagal, pilih **Baca di X**. Kosongkan kembali kolom untuk beralih ke kartu manual.

Setiap platform memuat maksimal tiga entri termasuk yang disembunyikan. Urutkan dari yang terbaru. Saat penuh, ganti atau hapus satu entri sebelum menambah konten baru. Navigasi muncul jika sedikitnya dua entri ditampilkan. Pengunjung dapat memakai tombol, titik, tombol panah keyboard, atau geser horizontal. Konten berganti setiap 8 detik selama setidaknya separuh area konten terlihat dan tab aktif. Tombol jeda berlaku per platform. Pemutaran berhenti sementara saat konten disentuh, disorot kursor, atau menerima fokus. Jika pengunjung memilih pengurangan gerakan, pemutaran dimulai dalam keadaan dijeda. Matikan sakelar untuk menyembunyikannya tanpa menghilangkan tautan profil. Isian dan gambar tersimpan di repo publik meskipun disembunyikan. Jangan unggah materi rahasia.

Konfigurasi ada di `.pages.yml`, data di `src/content/`, dan gambar di `public/uploads/`. Tidak ada sinkronisasi otomatis dengan TikTok atau X.

## Deskripsi Website

Di Pages CMS, buka **Deskripsi Website**. Pilih **Bahasa Indonesia** atau **Bahasa Inggris** dan edit teks Banner, Tentang, atau Kontak. Isi kedua bahasa secara terpisah. Baris baru akan tampil di halaman. Simpan, lalu tunggu deployment dari branch main selesai. Data tersimpan di src/content/descriptions.json.

## Pemeriksaan keamanan

Jalankan `npm ci --ignore-scripts`, `npm audit --audit-level=high`, `npm test`, lalu `npm run build` untuk mengulangi pemeriksaan PR. Dependabot memeriksa pembaruan npm dan GitHub Actions setiap minggu.

Build memeriksa konten kedua bahasa dan tautan sesuai pola di `.pages.yml`. Gunakan thumbnail JPG, PNG, WebP, GIF, atau AVIF. Hindari karakter `?`, `#`, dan `%` pada nama file. Jika validasi gagal, perbaiki entri atau unggahan yang disebutkan di log build Cloudflare. Situs yang sudah terbit tetap tersedia.

Konfigurasi publik ada di `src/config/`. File `site.js` mengatur identitas situs, bahasa dan tema. Urutan tautan header mengikuti `navigation.js`. Profil sosial dan pengaturan carousel ada di `social.js`. Pastikan domain tetap sesuai dengan `public/robots.txt` dan `public/sitemap.xml`, serta akun dan batas postingan sesuai dengan `.pages.yml`.

Uji kebijakan CSP pada hasil build dengan `npm run preview`. ID publik Formspree di `src/config/contact.js` dipakai oleh formulir dan kebijakan koneksi. Atur filter spam dan pembatasan pengiriman di Formspree karena validasi browser hanya berlaku untuk pengunjung yang memakai formulir situs.
