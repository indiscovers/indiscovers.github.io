# Temuan awal dan risiko

Acuan `7036390`. Semua temuan di bawah mendahului refactor. Tidak ada perbaikan produk dalam Phase 0. Prioritas tinggi berarti berdampak pada penggunaan atau dapat menghentikan render, sedang berarti berisiko ketika kode berkembang, rendah berarti perawatan. Perubahan perilaku memerlukan persetujuan.

**Pembaruan Phase 1.** Pengguna menyetujui perbaikan nama aksesibel tombol bahasa. Header kini memakai `ID — Bahasa Indonesia` dan `EN — English`. Aturan label-content-name-mismatch lulus dalam delapan pemindaian. Lint, format dan tes browser tersedia melalui npm. Workflow CI tidak diubah. Tabel berikut mempertahankan catatan awal untuk perbandingan.

## Teramati atau dapat dibuktikan dari kode

| Prioritas | Lokasi | Bukti dan dampak | Tindak lanjut yang diusulkan |
|---|---|---|---|
| Tinggi | src/components/Header.jsx baris 70–82 | Delapan pemindaian axe melaporkan label-content-name-mismatch (serious) pada dua tombol. Teks ID/EN berbeda dari nama aksesibel Bahasa Indonesia/English. Perintah suara berdasarkan label terlihat dapat sulit digunakan. | Rekam sebagai temuan lama pada Phase 1. Minta keputusan sebelum mengganti nama aksesibel. |
| Sedang | src/components/Header.jsx:47, src/hooks/useNavigation.js:8–30 | ID section muncul dua kali. Rumus memakai max / 4 dan 2 − i untuk tiga section. DOM saat ini lengkap. | Phase 2, satu daftar lalu uji posisi anchor yang berbagi batas scroll. |
| Sedang | src/components/Carousel.jsx, Social.jsx, XPost.jsx | Filter, host, render manual/khusus X, jalur PNG produksi, fokus dan swipe bercampur dalam carousel. Jalur X bergantung pada transformasi Vite. | Phase 3 dan 6, pastikan path transform tetap cocok, pertahankan fokus, inert, validasi pesan dan timer. |
| Sedang | src/components/Social.jsx, index.html, src/translations.js, theme.js, src/hooks/usePreferences.js, src/global.css | URL profil dan deskripsi ID berulang, kunci tema dan warna meta bergantung pada nilai di tempat lain. Metadata OG/Twitter tetap ID walaupun bahasa UI EN. | Phase 2, 4 dan 7, pertahankan hasil HTML, inisialisasi tema dan hash CSP. |
| Sedang | src/components/Hero.jsx, Contact.jsx, XPost.jsx, translations.js | Eyebrow dan label Email ditulis langsung. Teks dialog dan status X memiliki percabangan bahasa di komponen. | Phase 7, dokumentasikan teks tetap dan uji kesetaraan kamus. |
| Sedang | optimize-images.mjs, src/components/Carousel.jsx, public/uploads | Dua PNG asli berjumlah 2.347.729 byte ikut disalin ke dist bersama WebP 119.734 byte. DOM produksi meminta WebP. Ukuran paket deploy berbeda dari transfer awal. | Phase 8, audit konsumen URL sebelum memutuskan perubahan. Jaga unggahan asli. |
| Rendah | src/components/Icon.jsx:34, src/global.css:140 | Kunci envelope tidak dipanggil oleh pemanggil Icon, termasuk nama dinamis. Tiga pemakai pixelLink saat ini tidak memiliki span anak. | Phase 4–5, konfirmasi kembali sebelum menghapus. |
| Rendah | src/Footer.module.css:13–32, src/components/XPost.css | Aturan kedua untuk anchor pertama menimpa 19 px dan −1 px dengan 26 px dan 0. Flex-wrap pada 640 px juga berlaku sampai 960 px. Beberapa blok .xpActions button terpisah. | Phase 4, pertahankan hasil cascade dan urutan import. |
| Sedang | package.json, tests/, .github/workflows/security.yml | Tes bawaan hanya mencakup validasi CMS dan persiapan embed. Tidak ada script lint, format atau tes browser dalam CI. | Phase 1 setelah persetujuan. Jangan menimpa baseline untuk meluluskan tes. |

## Risiko bersyarat yang belum terjadi pada matriks

- **Tinggi** di `useNavigation.js`. Section yang hilang menghasilkan null sebelum akses offsetTop dan id. `Header.jsx` dan hook juga mengasumsikan ResizeObserver tersedia. Perubahan komposisi berpotensi menghentikan efek layout.
- **Sedang** di `useAutoplay.js:20` dan `Carousel.jsx:10`. Autoplay mengasumsikan IntersectionObserver, sedangkan useReveal memeriksa ketersediaan. Filter memakai URL.canParse. Dialog memerlukan showModal, inert dan CSS :has(). Hanya satu versi Edge diuji. Belum ada bukti kegagalan pada browser target lain.
- **Sedang** di `ContactForm.jsx:11–22`. Constraint validation browser menghentikan submit email tidak valid sebelum handler. Cabang invalidForm aplikasi tidak muncul dalam uji biasa. Jangan menyimpulkan cabang itu mati atau mengubah strategi validasi tanpa keputusan produk.
- **Sedang** di `src/components/Carousel.jsx`. Indeks tidak disesuaikan saat daftar menyusut. Data saat ini statis selama sesi sehingga skenario ini belum terjadi.
- **Perlu pemeriksaan manual** untuk color-contrast yang ditandai incomplete oleh axe. Hasil ini tidak membuktikan pelanggaran kontras. Belum ada pengukuran pembaca layar atau perangkat sentuh fisik.

## Batas keputusan

Tidak ada usulan redesign yang diterapkan. Perbaikan aksesibilitas, perilaku perangkat lama, penanganan status form dan perubahan metadata perlu dipisahkan dari pekerjaan mempertahankan tampilan. Hasil pengulangan visual dicatat di [visual-regression.md](visual-regression.md).
