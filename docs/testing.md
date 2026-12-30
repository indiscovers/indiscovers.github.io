# Pengujian Indiscovers

## Persiapan

Jalankan perintah dari root repo setelah `npm ci`. Pengujian Node dapat dijalankan sendiri. Playwright menggunakan kanal `msedge` dan memerlukan Edge lokal. Port `127.0.0.1:4173` harus kosong karena [setup Playwright](../e2e/preview.js) membuka dan menutup server preview sendiri.

Ekstrak `indiscovers-visual-theme-switch.zip` di direktori induk repo. Pastikan `../indiscovers-visual-theme-switch/comparison.json` dan 632 PNG tersedia. Artefak ini disimpan di luar Git. Gunakan Windows dan Edge 159.0.4402.78, font yang sama serta isi CMS acuan. Tanpa artefak ini jalankan tes lain secara terpisah dan catat bahwa visual belum diverifikasi.

## Perintah

| Perintah | Cakupan |
|---|---|
| `npm run lint` | ESLint dengan batas nol peringatan, termasuk aturan React Hooks |
| `npm run format:check` | Pemeriksaan Prettier tanpa menulis ulang berkas |
| `npm test` | Tes Node atas konfigurasi, CMS, X, i18n, filter sosial dan pemrosesan gambar |
| `npm run prebuild` | Nama dan tipe unggahan, deskripsi, postingan, URL, embed dan referensi gambar |
| `npm run build` | Prebuild, Vite dan Sharp. Jalankan `npm run preview` untuk inspeksi manual |
| `npm run test:e2e` | Build dan interaksi di browser, termasuk metadata dan CSP |
| `npm run test:a11y` | Build dan axe pada 390 dan 1366 px, kedua bahasa dan tema |
| `npm run test:visual` | Build dan perbandingan sembilan viewport × dua bahasa × dua tema |
| `npm run check` | Lint, format, tes Node, build dan ketiga proyek Playwright |

Setelah build, gunakan perintah berikut untuk mengulang satu kelompok tanpa membangun ulang.

```sh
npm exec -- playwright test --project=e2e e2e/social.e2e.spec.js
```

Untuk memeriksa konfigurasi Cloudflare secara lokal setelah build, gunakan Wrangler yang sudah tersedia dengan `wrangler deploy --dry-run --config wrangler.json`. Pastikan keluar di tahap dry-run dan direktori asetnya dist. Pemeriksaan ini tidak menguji pengaturan akun jarak jauh.

## Menelaah hasil

- Playwright menulis ke `test-results/`. Simpan bukti yang diperlukan sebelum mengulang tes. Tes interaksi memblokir permintaan luar yang tidak diharapkan. Iframe X dan formulir menggunakan respons simulasi. Hindari pengiriman formulir nyata saat pemeriksaan manual.
- Bandingkan PNG, daftar nama, dimensi, font, console, anchor dan `report.json`. Periksa versi browser, data CMS, font, tema, bahasa dan waktu animasi saat ada selisih. Pertahankan manifest serta ambang perbandingan. [Prosedur visual](refactor/visual-regression.md) menjelaskan cara membuat kandidat baru tanpa menimpa acuan.
- Untuk mengulangi observasi Phase 0, jalankan `npm run preview -- --port 4173 --strictPort` setelah build. Di terminal lain jalankan `node docs/refactor/observe.mjs ../observations-candidate.json` dengan nama keluaran yang belum ada. Bandingkan dengan `../indiscovers-visual-7036390/observations.json`, terutama motion, fokus, navigasi, salin email dan hasil axe.
- Periksa hasil axe yang belum konklusif secara terpisah. Coba Tab, Shift+Tab, Escape, tombol panah, fokus setelah dialog ditutup, nama aksesibel, zoom dan reduced motion. Gunakan pembaca layar dan perangkat target bila tersedia.
- Untuk meninjau lifecycle, pasang dan lepas App pada root uji, buka menu atau dialog, aktifkan autoplay dan salin email sebelum melepas komponen. Hitung listener, observer, timer dan elemen dialog sesudah cleanup. Pisahkan listener tetap milik browser, React dan Playwright dari milik aplikasi. Bandingkan beberapa snapshot heap setelah garbage collection. Pemeriksaan tambahan ini dilakukan saat QA akhir, terpisah dari `npm run check`.

## Saat ada regresi

Isolasi perubahan terkecil yang memicu masalah. Bandingkan dengan commit sebelumnya dan baseline Phase 0. Perbaiki penyebabnya, ulangi tes terkait dan jalankan pemeriksaan lengkap. Catat temuan lama dan keputusan perubahan produk secara terpisah. Jangan mengganti baseline untuk meloloskan tes.
