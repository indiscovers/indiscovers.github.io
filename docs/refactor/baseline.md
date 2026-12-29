# Phase 0 — Audit dan baseline

Diukur 30 Desember 2026 WIB di worktree `indiscovers-v21`. Remote origin `https://github.com/indiscovers/indiscovers.github.io.git`. HEAD awal `7036390d2f4ba564f64ccda32417a896cbb81a77` pada `sync/cloudflare-optimized` sama dengan referensi lokal origin/main. Branch baru `refactor/indiscovers-foundation` dibuat dari HEAD itu. Main berada di worktree terpisah. Master plan sudah ada sebagai file untracked dan tetap di luar commit.

## Lingkungan dan perintah

Windows NT 10.0.26300.0 x64, PowerShell, Node.js 26.14.0, npm 11.21.3. Edge headless 159.0.4402.78, playwright-core 1.66.1 dan axe-core 4.14.1 di direktori alat terpisah. Lihat [prosedur visual](visual-regression.md) untuk pengaturan browser. Dependensi terpasang menurut npm ls adalah React dan React DOM 19.3.1, @formspree/react 3.0.0, Vite 8.4.6, @vitejs/plugin-react 6.4.0, parse5 8.1.1, Sharp 0.35.6 dan yaml 2.9.1.

| Perintah di root repo | Hasil pengukuran awal |
|---|---|
| `npm ci --prefer-offline --no-audit --no-fund --logs-max=0` | 36 paket dalam 5 detik dari lockfile. Audit registry tidak dijalankan |
| `npm ls --depth=0` | 8 dependensi langsung sesuai instalasi |
| `npm test` | 9/9 lulus, 0 dilewati, 382,4636 ms. Lima tes konten dan empat tes embed X |
| `npm run build` | Validasi konten, Vite 50 modul dan optimasi Sharp lulus. Total Stopwatch 3,2865 detik, Vite 668 ms |
| `npm run preview -- --port 4173 --strictPort` | HTTP 200 di http://127.0.0.1:4173/ |
| `node docs/refactor/capture.mjs ../indiscovers-visual-7036390` | 36 kombinasi dan 632 PNG. Formspree dan iframe X disimulasikan |
| `node docs/refactor/observe.mjs ../phase0-observe2.json` | Pengamatan navigasi, clipboard, motion dan axe. Hasil disimpan sebagai observations.json di folder baseline |

Instalasi proyek, tes dan build awal tanpa error atau warning. Saat menyiapkan alat terpisah, npm global tidak tersedia dan akses registry dibatasi sandbox. Instalasi alat lokal berhasil dengan akses yang diizinkan. Skrip pengujian tidak memerlukan perubahan package.json atau lockfile.

## Ukuran hasil build

| Hasil | Byte di dist | Keterangan |
|---|---:|---|
| index.html | 3.792 | Gzip menurut Vite 1,26 kB |
| index-BwHK3OOY.js | 278.454 | Gzip menurut Vite 88,53 kB |
| index-86xjHu7g.css | 23.975 | Gzip menurut Vite 6,01 kB |
| Dua WOFF2 | 27.780 | Jersey dan Plex |
| Logo, artwork dan hearts.svg | 10.753 | 4.600 + 4.494 + 1.659 |
| indiscovers-share.png | 33.127 | 1200 × 630 |
| Media Kit | 2.115.735 | PDF diakses lewat tautan |
| uploads | 2.539.202 | PNG 2.347.729, WebP 119.734 dan JPEG 71.739 |
| Seluruh dist | 5.041.994 | 21 file termasuk lisensi, robots, sitemap dan .gitkeep |

Dua WebP portrait berukuran 270 × 480 dari PNG 1080 × 1920. arce.jpg menjadi 552 × 480 dan mobs.jpg 589 × 277. Logo berubah dari 256 × 256 ke 128 × 128 pada output. Artwork 1280 × 1280. Ukuran di disk tidak mencerminkan transfer jaringan. SHA-256 per file tersedia di dist-sha256.json di direktori baseline.

## Pemeriksaan browser dan integrasi

- Pengukuran terpisah tanpa scroll pada 390 × 844 dan 1366 × 768 dengan ID terang, konteks baru, routing Playwright aktif, satu detik setelah font siap. Masing-masing 13 respons HTTP 200 untuk 12 URL lokal unik. Selama seluruh skenario screenshot, 14 respons lokal per kombinasi termasuk pemuatan ulang logo saat dialog muncul. Routing mengubah perilaku cache.
- Lima target anchor ditemukan, tidak ada anchor lokal putus. PDF, robots.txt, sitemap.xml dan gambar OG mengembalikan 200 dengan tipe sesuai. Sembilan URL HTTPS eksternal dan satu mailto diinventarisasi tanpa membuka tujuan. Ketersediaan eksternal tidak diukur.
- Tidak ada pageerror, error console, warning console, aset gagal atau overflow horizontal halaman awal pada 36 kombinasi. Navigasi #social dari menu dan desktop, persistensi EN gelap setelah reload dan salin email dengan Clipboard tiruan teramati pada 390 dan 1366 px.
- Submit kosong nonaktif. Email tidak valid ditolak sebelum permintaan. Dua POST tiruan per kombinasi menguji respons kesalahan lalu sukses, termasuk reset pesan. Dialog X menguji loading, timeout 15 detik, resize iframe tiruan ke 220 px, penutupan lewat Escape dan tombol. Tidak ada POST ke layanan nyata.
- Pada 1366 × 768, dua timer 8.000 ms tercatat setelah carousel terlihat. Pasangan indeks TikTok/X berbasis satu bergerak dari 1/1 pada 7.800 ms ke 2/2 pada 8.100 ms. Setiap langkah berikutnya melompati 8.100 ms. Jeda TikTok menghasilkan 2/3, lanjut 1/1, fokus 1/2. ArrowRight memindahkan fokus ke tautan TikTok kedua. Dengan reduced motion, kedua indeks tetap 1 dan tidak ada timer 8.000 ms.
- Web Animations API pada 0%, 50% dan 100% menunjukkan opacity reveal 0,75 → 0,921161 → 1 dalam 450 ms serta slide 0,35 → 0,795018 → 1 dalam 350 ms. Mouse menggeser artwork −2,94 px pada sumbu X di titik uji. Dengan reduced motion tidak ada kedua animasi dan pergeseran tersebut.
- **Aksesibilitas FAIL** pada pemeriksaan otomatis. Untuk setiap kombinasi ID/EN, terang/gelap pada 390 dan 1366 px, axe mencatat 46 aturan lulus, satu pelanggaran label-content-name-mismatch pada dua tombol bahasa dan satu aturan color-contrast yang memerlukan pemeriksaan manual. Lihat [temuan awal](technical-debt.md).

## Batas cakupan

Belum ada script lint proyek. Tidak dilakukan audit npm online, Lighthouse, pengukuran Web Vitals, pembaca layar, browser lain, perangkat fisik, akses CMS jarak jauh atau deployment. Swipe fisik, tab tersembunyi, semua variasi jumlah slide, jalur salin manual, penolakan pesan iframe asing dan setiap kondisi fokus/hover belum diuji menyeluruh. Alur tersebut tercatat di [arsitektur](architecture.md). Tes browser pada fase ini terbatas pada baseline lokal.
