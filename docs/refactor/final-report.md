# Laporan akhir refactor Indiscovers

**Phase 10 — COMPLETED.** JavaScript dan JSX dipertahankan. Tidak ada perubahan aplikasi pada fase ini. Pengujian tidak menemukan regresi tampilan atau fungsi dalam cakupan yang dijalankan. Publikasi belum dilakukan.

| Acuan | Nilai |
|---|---|
| Branch lokal | `refactor/indiscovers-foundation` |
| Aplikasi awal | `7036390`, [baseline Phase 0](baseline.md) dan [matriks visual](visual-regression.md) |
| Aplikasi yang diuji | `a29cef5`, hasil build sama dengan Phase 8 |
| Lingkungan | Windows, Node 26.14.0, npm 11.21.3, Edge headless 159.0.4402.78, Playwright 1.66.1, axe-core 4.14.1 |

## Hasil verifikasi

`npm ci --offline --no-audit --no-fund --logs-max=0` dipakai pada salinan bersih 115 berkas terlacak tanpa node_modules atau dist lama. Sebanyak 161 paket terpasang dari cache lokal. `npm ls --all` tidak melaporkan masalah. Proyek memiliki 15 dependensi langsung, termasuk alat lint, format dan pengujian. Delapan dependensi awal tetap memakai versi terpasang yang sama. Tidak ada konversi TypeScript.

| Pengujian | Hasil | Bukti |
|---|---|---|
| Lint dan format | PASS | ESLint tanpa peringatan, Prettier sesuai |
| Unit dan integrasi Node | PASS | 17 dari 17 lulus, tanpa skip. Meliputi i18n, konfigurasi, konten, URL, filter, embed dan gambar |
| CMS | PASS | Data saat ini valid. Pengujian terisolasi menerima data sah serta menolak gambar yang hilang dan embed X yang salah |
| Build dan preview | PASS | 69 modul Vite, optimasi Sharp, HTTP 200 di preview lokal. Mode dev juga lulus uji menu dan fokus setelah reload |
| E2E | PASS | 22 dari 22 lulus |
| Visual | PASS | 36 dari 36 kombinasi, 632 dari 632 PNG identik per byte. Manifest dan toleransi tidak diubah |
| Aksesibilitas otomatis | PASS | Delapan pemindaian axe tanpa pelanggaran. Satu aturan per pemindaian membutuhkan penelaahan tambahan |
| Cloudflare | PASS lokal | Wrangler 4.177.0 membaca `./dist` melalui `--dry-run`. Konfigurasi dan fallback SPA tetap sama |

## Inventaris fungsi dibandingkan dengan Phase 0

Bukti lokal di luar Git tersimpan di `../indiscovers-qa-final-a29cef5/`. Folder `test-results` memuat 632 PNG dan 36 laporan visual. Berkas `observations10.json` memuat pengamatan gerak, navigasi, aset dan axe. Seluruh 107 berkas terlacak selain Markdown di salinan uji identik dengan berkas di repositori.

| Area | Hasil pemeriksaan |
|---|---|
| Navigasi | Skip link, lima anchor, menu desktop dan mobile, Escape, klik luar, header ringkas, indikator, progres dan kembali ke atas diuji. Tujuan yang berbagi posisi akhir dan section yang hilang juga diuji |
| Bahasa dan tema | ID dan EN, tema terang dan gelap, persistensi setelah reload, penyimpanan diblokir serta pilihan tidak valid diuji. Teks UI dan paragraf CMS dipisahkan. Kunci penyimpanan dan bahasa awal tetap sama |
| Hero dan gerak | PDF, hover artwork dan pengembalian posisi diuji. Pada titik acuan, pergeseran X tetap −2,94 px. Reveal tetap 450 ms, slide 350 ms. Sampel opacity pada 0%, 50% dan 100% cocok. Reduced motion menonaktifkan efek terkait |
| Carousel | Nol, satu dan beberapa item, panah, titik, loop, fokus, swipe, hover, sentuhan dan tab tersembunyi diuji. Kedua platform tetap di slide pertama pada 7.800 ms dan pindah pada 8.100 ms. Jeda, lanjut dan fokus mengikuti urutan awal |
| X | Kartu manual, dialog, resize iframe simulasi ke 220 px, penolakan sumber pesan salah, timeout 15 detik, tautan alternatif, Escape, klik latar dan tombol tutup diuji |
| Kontak | Clipboard simulasi, seleksi manual, input tidak valid, pending, gagal, coba ulang, sukses dan reset diuji. Dua POST simulasi per kombinasi visual. Tidak ada pengiriman sungguhan |
| Aset dan metadata | PDF, robots, sitemap dan gambar berbagi mengembalikan 200 dengan tipe serta ukuran yang sama. Metadata, JSON-LD, hash tema, sembilan direktif CSP, endpoint Formspree dan iframe X diperiksa |

Pengulangan `observe.mjs` cocok dengan hasil awal kecuali bagian pemindaian aksesibilitas. Semua laporan 36 kombinasi cocok setelah mengurutkan permintaan dan menormalkan nama bundle. Tidak ada anchor putus, overflow horizontal, aset gagal, pageerror, error atau warning console pada matriks. Sebanyak 99 pemeriksaan tambahan terhadap dimensi dan gaya terhitung di sekitar breakpoint, tema dan gerak cocok dengan acuan Phase 7.

## Selisih terukur

| Metrik | Phase 0 | Phase 10 | Selisih |
|---|---:|---:|---:|
| JavaScript (byte) | 278.454 | 280.078 | +1.624 |
| CSS (byte) | 23.975 | 29.643 | +5.668 |
| HTML (byte) | 3.792 | 3.792 | 0 |
| Total dist (byte) | 5.041.994 | 5.049.286 | +7.292 |
| Berkas dist | 21 | 21 | 0 |
| Respons lokal awal per ukuran uji | 13 | 13 | 0 |
| Tes Node | 9 | 17 | +8 |
| Pemindaian axe dengan pelanggaran | 8 | 0 | −8 |

- Dari 21 berkas, 18 identik berdasarkan SHA-256. Setelah kedua nama bundle dikembalikan ke nama awal di memori, hash HTML cocok. JS berubah karena label bahasa, konfigurasi, komposisi halaman, UI bersama, carousel dan i18n. Kenaikan CSS berasal dari Phase 4 (+5.418 byte untuk token dan CSS Modules) dan Phase 6 (+250 byte untuk pemisahan carousel). [Progres per fase](progress.md) memuat rinciannya.
- Seluruh 21 berkas identik dengan build sebelum Phase 10. Git tidak mencatat perubahan pada public, data CMS, skema Pages, wrangler.json atau workflow GitHub dibandingkan dengan awal. Dua PNG asli tetap tersedia. Halaman produksi meminta turunan WebP.
- Pada 390 × 844 dan 1366 × 768, satu detik setelah font siap tanpa scroll, masing-masing ada 13 respons 200 dari 12 URL lokal unik. Dalam skenario visual lengkap terjadi 14 respons lokal per kombinasi. Routing Playwright memengaruhi cache. Satu build ulang memerlukan 1.947 ms dibandingkan pengamatan awal 3.286,5 ms. Data ini tidak cukup untuk menyimpulkan percepatan.
- Perbaikan nama aksesibel pada Phase 1 sudah disetujui. Kedua tombol tetap menampilkan ID dan EN. Hasil awal axe memuat satu aturan yang dilanggar pada dua tombol per pemindaian. Hasil akhir tidak memuat pelanggaran. Aturan color-contrast yang belum konklusif hanya menunjuk simbol dekoratif ▼ di About. Elemen memakai aria-hidden. Warna teks dan latar terhitung memberi rasio 7,03:1 pada tema terang dan 7,69:1 pada tema gelap dalam kedua bahasa serta kedua lebar.
- Selisih sementara pada spasi footer di Phase 2 dan 7 telah dikoreksi. Pada hasil akhir tidak ada selisih gambar termasuk latar dialog X. Tidak ada perbaikan perilaku produk tambahan pada Phase 10.

## Audit kode dan lifecycle

- Seluruh 53 berkas src terjangkau dari entri React atau skrip tema. Pemeriksaan jalur mencatat 102 impor relatif termasuk CSS di src. Pemeriksaan lebih luas atas 76 berkas JS, JSX, MJS dan CSS menemukan 140 pernyataan impor JS relatif, tanpa jalur putus atau siklus pada graf yang diperiksa. Semua ekspor statis src dan scripts memiliki pemakai. Prettier dipanggil lewat CLI.
- Pencarian blok delapan baris berturut-turut dengan panjang gabungan di atas 130 karakter setelah pemangkasan spasi tepi tidak menemukan salinan identik lintas berkas src. Metode ini tidak mendeteksi semua kemiripan logika. Ikon envelope dan aturan `.pixelLink span` tetap menjadi kandidat pembersihan dari Phase 0. Tidak ditemukan pemakai saat ini. Keduanya dibiarkan agar QA tidak mengubah kode produksi.
- Pemeriksaan efek mencakup scroll, resize, hash, menu, media query, visibilitychange, pesan iframe, ResizeObserver, IntersectionObserver, salin email, autoplay dan timeout dialog. Hook navigasi membatalkan frame terjadwal. Frame fokus sekali jalan pada Carousel memeriksa ref sebelum mengakses slide.
- Build uji di memori memasang lalu melepas App pada root React yang sama. Dialog atau menu dibuka saat timer salin dan autoplay aktif. Setelah setiap pelepasan pada 72 siklus terakhir, penghitung listener aplikasi pada window, document dan media query, observer, timer 4.500/8.000/15.000 ms serta dialog kembali ke nol. Listener Playwright diinisialisasi sebelum pengukuran. Tidak ada error atau peringatan React yang teramati.
- Snapshot sesudah garbage collection pada siklus 8, 40 dan 72 masing-masing mencatat satu dokumen, 82 simpul dan 314 listener total termasuk infrastruktur. Heap terpakai naik dari 3.612.028 menjadi 3.832.888 lalu 3.959.668 byte. Dari siklus 40 ke 72, kategori code bertambah 119.000 byte, sedangkan ukuran kategori object dan closure tetap. Tidak terdeteksi penumpukan resource aplikasi yang dipantau. Uji terbatas ini tidak membuktikan bebas kebocoran jangka panjang.

## Batas verifikasi dan keputusan

Pengujian browser terbatas pada Edge lokal. Perangkat fisik, pembaca layar, browser lain, audit registry online, tujuan tautan luar, CMS jarak jauh, akun Cloudflare dan layanan eksternal nyata tidak diverifikasi. Temuan deklarasi Stripe pada [evaluasi TypeScript](typescript-readiness.md) tetap dicatat jika migrasi dipertimbangkan lagi. Tidak ada perubahan dependensi untuk menanganinya.

Checkpoint ini mengakhiri master plan. Tidak ada push, merge, PR atau deploy. Publikasi memerlukan instruksi tersendiri.
