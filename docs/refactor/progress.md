# Progres refactor Indiscovers

**Checkpoint Phase 10 — COMPLETED.** QA akhir selesai dengan JavaScript. [Laporan akhir](final-report.md) mencatat hasil dan batas verifikasi. Berhenti sebelum publikasi.

Master plan lokal berada di [Indiscovers-Foundation-Refactor.md](../Indiscovers-Foundation-Refactor.md). File asli pengguna tetap untracked. Branch kerja `refactor/indiscovers-foundation`. Acuan sebelum audit `7036390d2f4ba564f64ccda32417a896cbb81a77`. Commit Phase 0 adalah `a33a8d0`.

| Fase | Status | Catatan |
|---|---|---|
| 0 Audit dan baseline | COMPLETED | Audit lokal dan pengukuran selesai, temuan lama dicatat |
| 1 Kualitas kode dan pengujian | COMPLETED | 9 tes Node dan 55 tes Playwright lulus. Nama aksesibel ID dan EN diperbaiki sesuai persetujuan |
| 2 Konfigurasi dan logika | COMPLETED | Konfigurasi publik terpusat, navigasi mengikuti section yang tersedia, 11 tes Node dan 59 tes Playwright lulus |
| 3 Struktur berdasarkan fitur | COMPLETED | App dan HomePage terpisah, empat fitur tertata, 74 import lokal valid dan 632 PNG identik |
| 4 Fondasi design system | COMPLETED | 71 token, 99 perbandingan gaya dan 632 PNG identik. Dialog X memakai CSS Modules |
| 5 Komponen UI bersama | COMPLETED | Enam komponen bersama, 7 perbandingan DOM, 99 perbandingan gaya dan 632 PNG identik |
| 6 Carousel dan media sosial | COMPLETED | Carousel generik, tampilan postingan dan dialog terpisah. 13 tes Node dan 64 tes Playwright lulus |
| 7 Bahasa | COMPLETED | 63 kunci per bahasa, konten CMS terpisah, 15 tes Node dan 66 tes Playwright lulus |
| 8 Aset dan build | COMPLETED | 21 berkas dist dan 632 PNG identik. 17 tes Node, 66 tes Playwright dan dry-run Wrangler lulus |
| 9 Kesiapan TypeScript | COMPLETED | Evaluasi selesai. Konversi ditunda dan memerlukan persetujuan eksplisit |
| 10 QA akhir | COMPLETED | Instalasi bersih, 17 tes Node, 66 tes Playwright dan dry-run Wrangler lulus. 632 PNG identik dengan Phase 0 |

## Bukti dan batas pekerjaan Phase 0

- [Baseline](baseline.md), [arsitektur](architecture.md), [utang teknis](technical-debt.md) dan [matriks visual](visual-regression.md). Dua alat lokal berada di capture.mjs dan observe.mjs. Tidak ada perubahan produksi, package.json, lockfile atau konfigurasi deployment.
- Sebelum dan sesudah dokumentasi, 9/9 tes lulus. Build awal 3,2865 detik dan build ulang 2,0145 detik. Seluruh 21 file dist identik berdasarkan SHA-256. Waktu dua eksekusi ini tidak cukup untuk menyimpulkan peningkatan performa.
- 632 PNG di `../indiscovers-visual-7036390/`. Pengulangan di `../indiscovers-visual-check/` menghasilkan 36/36 halaman penuh identik dan 3 perbedaan kecil pada latar dialog fallback X. Tidak ada regresi aplikasi teridentifikasi. Simpan kedua folder untuk sesi berikutnya.
- Pemeriksaan aksesibilitas menemukan pelanggaran lama pada kedua tombol bahasa dan pemeriksaan kontras yang belum konklusif. Cakupan hanya Edge lokal dan layanan simulasi. Detail yang belum diuji ada di baseline.md.
- Tidak ada push, merge, PR atau deploy. Identitas Git tidak tersedia di sandbox. Commit memakai identitas Codex khusus perintah, tanpa mengubah pengaturan pengguna.

## Phase 1

Commit format `d890447` menghasilkan build yang identik dengan Phase 0. Perubahan berikutnya mencakup alat uji dan nama aksesibel `ID — Bahasa Indonesia` serta `EN — English`. Teks yang terlihat tetap ID dan EN. ESLint juga mendorong dua penyesuaian kecil. Penulisan transform progress memakai style.setProperty dengan nilai dan rumus yang sama. Validator X meneruskan penyebab error dengan cause tanpa mengubah syarat validasi atau teks pesan.

### Cara menjalankan

Gunakan Node 26.14.0, npm 11.21.3 dan Edge 159.0.4402.78 seperti pada baseline. Jalankan `npm ci` di root repo. Tes browser membangun dist lalu membuka Vite preview pada 127.0.0.1 port 4173 dan menutupnya otomatis. Jalankan satu perintah browser pada satu waktu. Tes visual dan check memerlukan folder [baseline Phase 0](visual-regression.md) di luar Git. Hasil lokal ada di test-results dan akan diganti pada eksekusi berikutnya.

| Perintah | Cakupan |
|---|---|
| `npm run lint` | ESLint dan React Hooks. Warning menggagalkan pemeriksaan |
| `npm run format:check` | Memeriksa JS, JSX, MJS dan CSS dengan Prettier |
| `npm run format` | Menulis format file kode. Konten CMS dan Markdown tetap di luar cakupan |
| `npm test` | Runner Node untuk tes validasi CMS dan persiapan embed X |
| `npm run test:e2e` | Interaksi navigasi, preferensi, artwork, carousel, swipe, reduced motion, dialog, kontak dan form |
| `npm run test:a11y` | axe pada 390 × 844 dan 1366 × 768, dua bahasa dan dua tema. Pelanggaran menggagalkan tes, hasil tidak konklusif dicatat untuk tinjauan manual |
| `npm run test:visual` | Memeriksa daftar PNG, hash, keterlihatan menu, overflow, console dan status form pada 36 kombinasi |
| `npm run check` | Lint, format:check, tes Node, satu build dan ketiga kelompok Playwright |

### Catatan verifikasi

- `npm run check` lulus setelah instalasi bersih. ESLint tanpa warning, Prettier sesuai, 9/9 tes Node, build produksi, 11/11 tes interaksi, 8/8 pemindaian axe dan 36/36 tes visual lulus. Perbandingan byte independen mengonfirmasi 632/632 PNG identik dengan acuan. Tidak ditemukan overflow horizontal atau error console pada matriks. Tidak ada regresi baru yang terdeteksi.
- Tidak ada pelanggaran axe pada delapan pemindaian. Aturan label-content-name-mismatch lulus. Aturan color-contrast masih berstatus incomplete seperti pada Phase 0.

- Instalasi bersih berhasil. Versi dependensi yang sudah terpasang sebelum Phase 1 dipertahankan dalam lockfile. Tidak ada perubahan CSS, aset, konten CMS atau konfigurasi deployment.
- Build menghasilkan 5.042.023 byte, naik 29 byte pada JS (278.483 byte). CSS tetap 23.975 byte. Sebanyak 19 dari 21 file dist identik. Satu perubahan lain hanya nama bundle JS pada index.html, diverifikasi dengan hash.
- Selama pengembangan tes, klik otomatis pada header sticky dapat memicu scroll tambahan. Tes navigasi sekarang mengklik posisi kontrol di viewport, menunggu scrollend dan memeriksa section serta indikator aktif. Anchor kontak tidak selalu di ujung halaman. Tombol End menguji progress penuh secara terpisah.
- Latar buram dialog menunjukkan variasi satu tingkat RGB saat komposisi frame. Pengujian mempertahankan hash acuan asli dan menunggu gambar yang sama persis. Dua putaran khusus pada 1024 × 768 dan 1920 × 1080 menghasilkan 16/16 skenario lulus. Rincian ada di [prosedur visual](visual-regression.md).
- Browser yang diuji hanya Edge di Windows. Clipboard, iframe X dan Formspree disimulasikan. Swipe memakai sentuhan Chromium melalui CDP. Pemeriksaan otomatis belum menggantikan tinjauan kontras dan pembaca layar. Tidak ada push, merge, PR atau deploy.

## Phase 2

Acuan kode Phase 1 adalah `68031f6`. Acuan visual tetap 632 PNG Phase 0. Tidak ada perubahan CSS, konten CMS, dependensi, konfigurasi Cloudflare atau baseline.

- `src/config/site.js`, `navigation.js`, `social.js` dan `contact.js` menyatukan konfigurasi publik. Vite memakai nilai yang sama untuk metadata, skrip tema sebelum render, URL iframe X dan koneksi Formspree. Kunci tema disisipkan sebelum hash CSP dihitung. Validasi build mengikuti bahasa dan batas postingan yang sama dengan aplikasi.
- Sebelumnya daftar tautan muncul di Header dan useNavigation. Perhitungan scroll memakai angka tetap untuk tiga section. Kedua menu dan indikator kini memakai satu daftar. Perhitungan hanya memakai target yang tersedia. Untuk tiga target, ambang tetap sama. Anchor yang berbagi posisi akhir tetap dapat dibedakan.
- Pengujian baru mencakup konsistensi CMS, domain, metadata dan CSP, progress pada halaman pendek, posisi garis aktif setelah pergantian bahasa, dua target, target hilang serta halaman tanpa scroll. Saat menyusun tes, isi skrip dibaca melalui textContent dan tinggi halaman diukur setelah perubahan lebar viewport.
- Perbandingan awal menemukan perbedaan piksel di footer pada 34 dari 36 skenario. Pemisahan spasi dan nama situs menjadi dua simpul teks memengaruhi cara Edge merender huruf. Uji terisolasi pada 320 × 568 mengonfirmasi penyebabnya. Spasi dan nama situs dikembalikan ke satu simpul teks. Seluruh pengujian diulang tanpa mengubah toleransi.

### Hasil verifikasi

- `npm run check` lulus. ESLint tanpa warning, Prettier sesuai, 11/11 tes Node, validasi CMS, build produksi, 15/15 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Pemeriksaan byte independen mengonfirmasi 632/632 PNG identik. Transformasi HTML mode pengembangan juga diperiksa.
- JavaScript berubah dari 278.483 menjadi 278.924 byte (+441). CSS tetap 23.975 byte. Total dist berubah dari 5.042.023 menjadi 5.042.464 byte. Sebanyak 19 dari 21 berkas identik. HTML hasil build sama setelah nama bundle JavaScript dinormalisasi.
- Cakupan browser terbatas pada Edge lokal. Clipboard, iframe X dan Formspree disimulasikan. Axe tidak menemukan pelanggaran. Kontras tetap memerlukan pemeriksaan manual. Tidak ada push, merge, PR atau deploy.

## Phase 3

Acuan kode Phase 2 adalah `a1927c8`. Acuan visual tetap 632 PNG Phase 0. Lihat [struktur terkini](../../README.md#struktur) dan [arsitektur awal](architecture.md) untuk perbandingan.

- Sebelumnya App menyusun seluruh halaman dan komponen dari berbagai fitur berada di satu folder. Kini `app/App.jsx` mengatur preferensi, skip link, header, halaman dan footer. `pages/HomePage.jsx` merender elemen main dan keempat section dalam urutan semula. Tidak ada router atau elemen pembungkus baru.
- `components/ui` menyimpan Icon. `components/layout` menyimpan Header, Footer, SectionHead, useNavigation dan CSS tata letak. Section.module.css tetap utuh karena dipakai oleh SectionHead, About dan useReveal. Urutan CSS tetap sama.
- Komponen hero, about, social dan contact berada di `features/`. Carousel, useAutoplay dan XPost berada di fitur social. ContactForm tetap memakai Formspree langsung di fitur contact. Hook bersama, terjemahan, gaya global dan fungsi umum berada di `hooks/`, `i18n/`, `styles/` dan `utils/`.
- Jalur publik aset, konfigurasi, konten CMS dan entry point tetap sama. Tidak diperlukan perubahan pada tes, dependensi, Vite, .pages.yml atau Cloudflare. Pemindahan useAutoplay memerlukan izin Windows khusus satu perintah Git. Prettier memperbaiki format dua berkas layout sebelum pengujian akhir.

### Hasil verifikasi

- Build setelah pemindahan komponen bersama dan setelah pemindahan fitur masing-masing menghasilkan 21/21 berkas identik dengan Phase 2. Setelah HomePage dipisahkan, 19/21 berkas tetap identik. HTML hanya berbeda pada nama bundle JavaScript. Ukuran JavaScript naik 74 byte dari 278.924 ke 278.998 byte. CSS tetap identik sebesar 23.975 byte. Total dist berubah dari 5.042.464 ke 5.042.538 byte.
- Pemeriksaan lokal menelusuri 74 import relatif dari main.jsx. Seluruh 37 berkas src terjangkau dengan kapitalisasi jalur yang sesuai dan tanpa dependensi melingkar. Ketiga jalur JSON Pages CMS sesuai. Transformasi Vite mode pengembangan untuk HTML, tema dan tiga postingan X lulus.
- `npm run check` lulus. ESLint, Prettier, 11/11 tes Node, validasi konten, build produksi, 15/15 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Perbandingan byte terpisah mengonfirmasi 632/632 PNG identik. Tidak ada regresi visual atau fungsi yang terdeteksi.
- Browser yang diuji adalah Edge 159.0.4402.78 di Windows. Clipboard, iframe X dan Formspree disimulasikan. Axe tidak menemukan pelanggaran. Kontras masih memerlukan tinjauan manual. Tidak ada push, merge, PR atau deploy.

## Phase 4

Acuan kode Phase 3 adalah `5e36f87`. Acuan visual tetap 632 PNG Phase 0. [Panduan desain](../design-system.md) mendokumentasikan nilai, pemakaian dan breakpoint.

- `src/styles/tokens.css` memuat 71 token bersama, termasuk warna kedua tema, tipografi, jarak, ukuran kontrol, garis, radius, bayangan, lapisan dan gerak. CSS global mengimpor token sebelum aturan dasar dan utilitas. Variabel dinamis dan breakpoint tetap di komponen yang memakainya.
- Aturan tombol header yang sama digabungkan. Aturan footer yang tertimpa, flex-wrap berulang dan blok terpisah untuk paragraf hero serta tombol X dirapikan. XPost memakai CSS Modules. Tes visual mencari tautan fallback di dalam status dialog. E2E memeriksa durasi ilustrasi dalam kedua mode gerak, animasi dialog, penguncian dan pemulihan scroll.
- Pemeriksaan awal menemukan bahwa build kehilangan transisi prefiks `-webkit-backdrop-filter` saat waktu transisi memakai variabel. Setelah properti itu ditulis eksplisit, daftar transisi header kembali identik dengan Phase 3.

### Hasil verifikasi

- Perbandingan lokal terhadap Phase 3 memakai 49 lebar unik pada batas breakpoint dan satu piksel di kedua sisinya untuk masing-masing tema dengan reduced motion. Satu pemeriksaan tambahan memakai gerak normal pada 1366 × 768 dalam tema gelap. Seluruh 99 perbandingan dimensi dan properti CSS yang diperiksa identik. Tidak ditemukan overflow horizontal.
- `npm run check` lulus. ESLint dan Prettier sesuai, 11/11 tes Node, validasi CMS, build produksi, 15/15 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Perbandingan byte terpisah mengonfirmasi 632/632 PNG identik. Baseline dan toleransi tetap.
- CSS bertambah dari 23.975 ke 29.393 byte (+5.418), JavaScript dari 278.998 ke 279.316 byte (+318). Total dist naik dari 5.042.538 ke 5.048.274 byte (+5.736). Sebanyak 18 dari 21 berkas identik. HTML hanya berbeda pada nama bundle CSS dan JavaScript.
- Browser yang diuji adalah Edge 159.0.4402.78 di Windows. Clipboard, iframe X dan Formspree disimulasikan. Axe tidak menemukan pelanggaran. Kontras tetap perlu diperiksa manual. Tidak ada push, merge, PR atau deploy.

## Phase 5

Acuan kode Phase 4 adalah `b66daf7`. Acuan visual tetap 632 PNG Phase 0. [Panduan komponen](../../README.md#komponen-bersama) menjelaskan pemakaian dan semantik enam komponen baru.

- Button menghasilkan tautan untuk navigasi di hero dan tombol submit untuk formulir. IconButton meneruskan nama aksesibel, atribut ARIA, handler dan ref ke tombol asli. ExternalLink menyatukan atribut tab baru. Tautan kredit footer dan mailto tetap memakai perilaku aslinya.
- Container menerapkan lebar konten pada elemen yang ada. BrandLink menyatukan logo header dan footer dengan ukuran serta label semula. Section memakai SectionHead dan menjaga pembungkus bagian sosial agar latarnya tetap selebar layar.
- Dalam JSX, deklarasi `target="_blank"` berkurang dari 6 menjadi 1, pemakaian langsung `layout.wrap` dari 6 menjadi 1 dan `pixelLink` dari 3 menjadi 1. Kontrol khusus dialog, logika carousel dan isian formulir tetap di fitur masing-masing. CSS, token, aset, CMS, dependensi dan konfigurasi deployment tetap.

### Hasil verifikasi

- `npm run check` lulus. ESLint, Prettier, 11/11 tes Node, validasi CMS, build produksi, 16/16 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Tes mencakup urutan Tab dan Shift+Tab di hero, Enter menuju Media Sosial dan beranda, tipe tombol salin dan submit serta atribut tautan tab baru.
- Pemeriksaan lokal membandingkan elemen, atribut yang diurutkan dan simpul teks di body dengan Phase 4. Tujuh kondisi cocok, mencakup desktop, bahasa Inggris, menu seluler, tema gelap, kartu embed, dialog X dan formulir terisi. Seluruh 99 perbandingan gaya dan dimensi cocok tanpa overflow horizontal. Perbandingan byte independen mengonfirmasi 632/632 PNG identik. Seluruh 87 import relatif termasuk CSS valid tanpa siklus.
- JavaScript turun dari 279.316 menjadi 279.257 byte (−59). CSS tetap identik sebesar 29.393 byte. Total dist turun dari 5.048.274 menjadi 5.048.215 byte. Sebanyak 19 dari 21 berkas identik. HTML hanya berubah pada nama bundle JavaScript.
- Uji tambahan server pengembangan sempat menghasilkan pesan React `Invalid hook call` saat optimasi dependensi Vite dengan HMR dimatikan. Masalah tidak muncul kembali dengan konfigurasi proyek maupun cache baru dengan dan tanpa HMR. Menu, Escape dan pemulihan fokus lulus sebelum dan sesudah reload tanpa error atau warning. Tidak ada perubahan konfigurasi.
- Browser yang diuji adalah Edge 159.0.4402.78 di Windows. Clipboard, iframe X dan Formspree disimulasikan. Axe tidak menemukan pelanggaran. Kontras tetap perlu ditinjau manual. Tidak ada push, merge, PR atau deploy.

## Phase 6

Acuan kode Phase 5 adalah `cdea678`. Acuan visual tetap 632 PNG Phase 0. [Panduan carousel](../../README.md#carousel) menjelaskan pemakaian dan tanggung jawab renderer.

- Sebelumnya Carousel menangani navigasi sekaligus membaca skema postingan dan memilih tampilan platform. Kini `src/components/ui/Carousel/` memuat Carousel, CarouselControls, useSwipe, useAutoplay dan CSS kontrol. Inputnya berupa daftar item, fungsi render, label, pengaturan dan status jeda dari pemanggil.
- Di `features/social/`, SocialCard mengelola profil dan dialog. posts.js menyaring konten. PostLink menangani kartu manual dan thumbnail TikTok maupun X. XPost dan XPostDialog menangani kutipan serta dialog X. Pemeriksaan asal dan sumber iframe, batas tinggi, timeout dan sanitasi saat build dipertahankan. Tidak ada perubahan CMS, dependensi atau konfigurasi deployment.
- Nilai tetap 8.000 ms untuk autoplay, 50% untuk ambang visibilitas, 40px dan rasio 1,4 untuk swipe, 350 ms untuk animasi slide serta 15.000 ms untuk fallback X. Pemindahan dan pemformatan useAutoplay memerlukan izin Windows khusus berkas tersebut.

### Hasil verifikasi

- `npm run check` lulus. ESLint dan Prettier sesuai, 13/13 tes Node, validasi CMS, build produksi, 20/20 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Perbandingan byte independen mengonfirmasi 632/632 PNG identik tanpa perubahan toleransi. Seluruh 98 import relatif valid tanpa siklus.
- Tes mencakup nol, satu dan beberapa postingan, filter dan batas konten, fokus melingkar antara kartu manual dan embed, slide nonaktif, swipe, arah animasi, hover, fokus, sentuhan, visibilitas dokumen dan reduced motion. Dialog diuji dengan pesan yang salah asal atau sumbernya, resize valid, fallback, Escape, tombol tutup dan klik latar. Fixture untuk nol dan satu postingan dibuat di memori.
- Uji lokal terpisah merender empat item teks tanpa memuat modul fitur sosial, konfigurasi sosial atau CMS. Panah, titik dan perpindahan fokus keyboard berfungsi. Tujuh perbandingan DOM cocok setelah mengabaikan urutan atribut dan akhiran kelas buatan CSS Modules. Seluruh 99 perbandingan gaya dan dimensi cocok tanpa overflow horizontal.
- JavaScript naik dari 279.257 ke 279.860 byte (+603), CSS dari 29.393 ke 29.643 byte (+250). Total dist naik dari 5.048.215 ke 5.049.068 byte (+853). Sebanyak 18 dari 21 berkas identik. HTML hanya berbeda pada nama bundle CSS dan JavaScript.
- Pengujian menggunakan Edge 159.0.4402.78 di Windows. Clipboard, iframe X, Formspree dan status tab tersembunyi disimulasikan. Axe tidak menemukan pelanggaran. Kontras tetap perlu diperiksa manual. Tidak ada push, merge, PR atau deploy.

## Phase 7

Acuan kode Phase 6 adalah `db1a37f`. Acuan visual tetap 632 PNG Phase 0.

- Sebelumnya kamus UI memuat paragraf CMS, beberapa teks X berada langsung di komponen dan deskripsi Indonesia disalin ke tiga metadata HTML. Sekarang `src/i18n/id.js` dan `en.js` memuat terjemahan. `index.js` menyatukan label yang sama dan `usePreferences` memilih kamus aktif. HomePage membaca tiga paragraf editorial langsung dari `descriptions.json`. Skema dan berkas CMS tetap sama.
- Bahasa awal dan cadangan tetap Indonesia. Atribut lang, label tombol ID dan EN, kunci penyimpanan, pilihan judul utama saat titleEn kosong serta bahasa iframe X dipertahankan. Deskripsi halaman mengikuti pilihan bahasa. Open Graph dan Twitter tetap berbahasa Indonesia. Teks peran di hero dan JSON-LD bersumber dari konfigurasi yang sama.
- Perbandingan awal DOM mendeteksi pemisahan spasi yang berbeda di antara tautan kredit footer setelah pemformatan. Susunan teks dikembalikan ke bentuk semula lalu seluruh pengujian diulang.

### Hasil verifikasi

- `npm run check` lulus. ESLint dan Prettier sesuai, 15/15 tes Node, validasi CMS, build produksi, 22/22 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Perbandingan byte independen mengonfirmasi 632/632 PNG identik tanpa perubahan baseline atau toleransi.
- Semua 52 teks kamus lama per bahasa identik. Audit menemukan 63 kunci terpakai per bahasa, lengkap dan tidak kosong. Tes baru memeriksa kesetaraan kunci, label navigasi, status kontak, preferensi tidak valid, penyimpanan diblokir, metadata, alt, tooltip, judul tanpa terjemahan serta dialog X dalam bahasa Inggris.
- Seluruh 10 perbandingan DOM termasuk metadata dan atribut cocok setelah mengurutkan atribut. Seluruh 99 perbandingan gaya dan dimensi cocok tanpa overflow horizontal. Sebanyak 102 import relatif valid tanpa siklus. Pemeriksaan Vite dalam mode pengembangan lulus tanpa error atau peringatan di konsol.
- JavaScript berubah dari 279.860 ke 280.078 byte (+218), CSS tetap 29.643 byte. Total dist berubah dari 5.049.068 ke 5.049.286 byte (+218). Sebanyak 19 dari 21 berkas identik. HTML sama setelah normalisasi nama bundle JavaScript dan akhir baris.
- Pengujian memakai Edge 159.0.4402.78 di Windows. Clipboard, iframe X, Formspree dan status tab tersembunyi disimulasikan. Axe tidak menemukan pelanggaran. Kontras tetap perlu pemeriksaan manual. Tidak ada perubahan dependensi, CSS, aset atau konfigurasi deployment. Tidak ada push, merge, PR atau deploy.

## Phase 8

Acuan kode Phase 7 adalah `468283c`. Acuan visual tetap 632 PNG Phase 0. Lihat [alur build dan aset](../../README.md#build-dan-aset).

- Validasi deskripsi dan postingan serta pembacaan embed X berada di `scripts/content`. Pemeriksaan unggahan dan optimasi Sharp berada di `scripts/images`. Vite memuat plugin transformasi X serta injeksi tema dan CSP dari `scripts/build`. Sumber skrip browser pindah ke `src/theme.js`. Urutan validasi, Vite dan Sharp serta output `./dist` tetap sama.
- Audit menemukan delapan gambar sumber yang semuanya dipakai, tanpa duplikat identik. Artwork WebP 1280 × 1280 berukuran 4.494 byte. Gambar berbagi PNG 1200 × 630, ikon hati SVG 46 × 14 dan logo transparan 256 × 256 tetap utuh di public. Salinan logo produksi tetap 128 × 128.
- Dua PNG TikTok 1080 × 1920 berukuran total 2.347.729 byte. Keduanya dipertahankan di dist untuk menjaga akses langsung. Halaman produksi hanya meminta turunan WebP 270 × 480 sebesar 119.734 byte. JPEG X 584 × 508 dan 589 × 277 menjadi 552 × 480 dan 589 × 277 dengan total 71.739 byte. Tidak ada bukti penghematan transfer dari menghapus sumber atau menambah varian gambar. Pengaturan Sharp dan pemilihan gambar tidak diubah.
- Pada sembilan viewport, thumbnail TikTok berukuran 101 × 179 sampai 226 × 402 px dan X 258 × 145 sampai 539 × 303 px. Rasio tampilan tetap 9:16 dan 16:9 dengan object-fit cover. Pemotongan dua foto X yang rasionya berbeda terjadi di kartu seperti sebelumnya.

### Pengukuran lokal

Windows, Node 26.14.0, npm 11.21.3, Edge 159.0.4402.78. Median tiga kali `npm run build` menggunakan Stopwatch termasuk prebuild dan Sharp. Lighthouse 13.9.1 dijalankan tiga kali per versi dengan profil mobile simulasi di Vite preview lokal, Edge headless baru setiap kali, GPU dinonaktifkan. Angka Lighthouse dan Web Vitals merupakan hasil lab lokal.

| Metrik | Phase 7 | Phase 8 |
|---|---:|---:|
| JavaScript (byte) | 280.078 | 280.078 |
| CSS (byte) | 29.643 | 29.643 |
| Gambar di dist termasuk SVG dan PNG asli (byte) | 2.583.082 | 2.583.082 |
| Total dist (byte) | 5.049.286 | 5.049.286 |
| Transfer Lighthouse (byte) | 329.322 | 329.322 |
| Request Lighthouse | 13 | 13 |
| Build lengkap (ms) | 1.730 | 1.741 |
| Lighthouse Performance | 100 | 100 |
| LCP (ms) | 981,8 | 980,5 |
| CLS | 0 | 0 |
| TBT (ms) | 30 | 29,5 |

Build masing-masing 1.880 / 1.730 / 1.694 ms dan 1.936 / 1.741 / 1.724 ms. Selisih median berada dalam variasi pengukuran. Tidak ada klaim peningkatan kecepatan.

### Hasil verifikasi

- `npm run check` lulus. ESLint dan Prettier sesuai, 17/17 tes Node, validasi CMS, build produksi, 22/22 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Perbandingan byte independen mengonfirmasi 632/632 PNG identik tanpa perubahan baseline atau toleransi. Semua 21 berkas dist identik berdasarkan SHA-256, termasuk HTML, skrip tema, CSP dan gambar.
- Tes berkas sementara mencakup nama dan tipe unggahan tidak valid, subfolder, PNG transparan, JPEG, GIF dan WebP dua frame serta AVIF. Pembersihan pertama terkendala penguncian berkas oleh Sharp di Windows. Cache dinonaktifkan khusus di tes gambar dan pengujian diulang. Uji prebuild terpisah menerima konten valid serta menolak thumbnail hilang dan embed X tidak valid.
- Tes browser menghitung ulang hash dari skrip inline dan memeriksa sembilan direktif CSP termasuk Formspree dan iframe X. Mode pengembangan lulus tanpa error atau peringatan konsol. Wrangler 4.177.0 berhasil memeriksa `wrangler.json` dan membaca dist dengan `--dry-run` setelah izin akses direktori pengguna. Tidak ada perubahan Wrangler, dependensi, CMS, unggahan, CSS atau konfigurasi deployment.
- Pengujian terbatas pada Edge lokal. Clipboard, iframe X, Formspree dan tab tersembunyi disimulasikan. Axe tidak menemukan pelanggaran. Kontras masih memerlukan pemeriksaan manual. Tidak ada push, merge, PR atau deploy.

## Phase 9

Acuan kode Phase 8 adalah `977b885`. [Evaluasi kesiapan TypeScript](typescript-readiness.md) memuat manfaat, biaya, risiko, metode pengukuran dan urutan migrasi jika disetujui.

- Rekomendasi saat ini adalah mempertahankan JavaScript. Belum ada persetujuan eksplisit untuk konversi. Hanya dokumentasi yang berubah. Kode website, dependensi, konfigurasi, konten, aset dan baseline tetap utuh.
- Pemeriksaan eksperimental TypeScript 6.0.3 dijalankan tanpa emit dari folder sementara dengan paket cache npm. Pemeriksaan strict terhadap 39 berkas JS dan JSX menghasilkan 149 diagnostik di 29 berkas, termasuk 104 terkait tipe implisit. Ada tiga diagnostik tambahan pada deklarasi Stripe melalui Formspree. Hasil ini mengukur kesiapan migrasi dan tidak menunjukkan jumlah kegagalan saat aplikasi berjalan.
- Perhatian utama meliputi modul yang dipakai bersama oleh Node dan browser, perbedaan bentuk embed X sebelum dan sesudah transformasi Vite, props opsional, ref DOM, serta tipe bahasa dan tema. Validasi runtime CMS tetap diperlukan.

### Hasil verifikasi

- `npm run check` lulus. ESLint dan Prettier sesuai, 17/17 tes Node, validasi CMS, build produksi, 22/22 E2E, 8/8 pemindaian axe dan 36/36 skenario visual lulus. Perbandingan independen mengonfirmasi 632/632 PNG identik dengan Phase 0 dan 21/21 berkas dist identik dengan Phase 8 berdasarkan SHA-256. Total dist tetap 5.049.286 byte.
- Pemeriksaan strict eksperimental belum lulus dan terpisah dari pengujian aplikasi. Tidak ada regresi visual atau fungsi yang terdeteksi. Pengujian memakai Edge lokal di Windows dengan simulasi clipboard, iframe X, Formspree serta status tab tersembunyi. Kontras tetap memerlukan pemeriksaan manual. Tidak ada push, merge, PR atau deploy.

## Phase 10

Acuan kode `a29cef5` dibandingkan dengan aplikasi awal `7036390`. Pengguna memilih tetap menggunakan JavaScript. Pada fase ini hanya README dan dokumentasi yang berubah. Lihat [laporan akhir](final-report.md) untuk inventaris fungsi, pengukuran, selisih dan batas pengujian.

- Instalasi bersih dari cache npm di salinan terpisah berhasil. `npm ls --all` tanpa masalah. `npm run check` lulus, termasuk lint, format, 17 tes Node, validasi CMS, build, 22 E2E, 8 pemindaian axe dan 36 skenario visual. Preview, uji dev dan Wrangler 4.177.0 dengan `--dry-run` lulus.
- Seluruh 632 PNG identik hingga tingkat byte. Semua 36 laporan cocok setelah urutan permintaan dan nama bundle dinormalisasi. Hasil observasi fungsi sama, kecuali perbaikan aksesibilitas tombol bahasa dari Phase 1. Hanya simbol dekoratif di About yang ditandai untuk pemeriksaan kontras, dengan rasio terukur 7,03:1 dan 7,69:1.
- Terhadap Phase 0, 18 dari 21 berkas dist identik. JavaScript bertambah 1.624 byte dan CSS 5.668 byte. HTML hanya berbeda pada dua nama bundle. Terhadap Phase 9, semua berkas dist identik. Tidak ada perubahan baseline atau toleransi.
- Pemeriksaan impor dan cleanup tidak menemukan siklus atau penumpukan listener, observer, timer dan dialog yang dipantau. Tidak ada regresi baru terdeteksi. Pengujian memakai Edge di Windows dan layanan simulasi. Browser lain, perangkat fisik, pembaca layar serta integrasi eksternal nyata belum diuji.
- Panduan [arsitektur](../architecture.md), [desain](../design-system.md), [komponen](../component-guidelines.md), [pengembangan](../development.md), [pengujian](../testing.md) dan [konten](../content-management.md) tersedia dari README. Aturan AGENTS.md yang ada tetap sesuai.

## Checkpoint akhir

Seluruh fase master plan selesai. Tidak ada push, PR, merge atau deploy. Tunggu instruksi pengguna sebelum publikasi. Commit terakhir dokumentasi dapat dilihat dengan `git log -1 --format=%H -- docs/refactor/progress.md`.
