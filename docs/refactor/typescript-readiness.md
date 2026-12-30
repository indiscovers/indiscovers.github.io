# Kesiapan TypeScript

**Phase 9 · Acuan `977b885` · Pertahankan JavaScript untuk saat ini.**

Website saat ini memiliki satu halaman, dua bahasa dan dua platform sosial. Validasi CMS, tes komponen melalui browser dan pembandingan visual sudah melindungi perilaku utamanya. Manfaat TypeScript paling jelas saat pengembang mengubah data yang dipakai banyak komponen. Untuk rilis ini, biaya perubahan lintas modul dan ketidakcocokan deklarasi dependensi mendukung penundaan konversi. Tinjau lagi sebelum menambah platform, halaman atau variasi data CMS. Konversi memerlukan persetujuan eksplisit.

## Apa yang diukur

Pemeriksaan membaca 39 berkas di `src` (16 JS dan 23 JSX), termasuk skrip tema. Skrip build, konfigurasi Vite dan tes diperiksa untuk menemukan pemakai modul bersama, di luar hitungan diagnostik aplikasi. Proyek belum memiliki tsconfig, perintah typecheck, TypeScript atau deklarasi React sebagai dependensi langsung.

Pemeriksaan memakai API compiler TypeScript 6.0.3, `@types/react` 19.2.17, `@types/react-dom` 19.2.3 dan `csstype` 3.2.3 dari cache npm di direktori sementara. Tidak ada keluaran kompilasi atau instalasi di proyek. Untuk mengulang pengukuran, gunakan berkas JS dan JSX di `src` serta `node_modules/vite/client.d.ts` sebagai input, arahkan resolusi React dan React DOM ke deklarasi di atas, dan hitung diagnostik sebelum emit. Opsi yang dipakai adalah `allowJs`, `checkJs`, `strict`, `noEmit`, `resolveJsonModule`, JSX `react-jsx`, target ES2022, modul ESNext dan resolusi Bundler. Tipe global otomatis dinonaktifkan.

| Pemeriksaan | Hasil | Arti untuk migrasi |
|---|---|---|
| Strict pada JavaScript | 149 diagnostik di 29 berkas | 78 di components, 56 di features, 9 di hooks, 3 di pages, 2 di utils dan 1 di main.jsx |
| Parameter dan properti tanpa tipe eksplisit | 104 dari 149 | 27 TS7006, 1 TS7019 dan 76 TS7031. Satu definisi props dapat menyelesaikan beberapa diagnostik |
| Deklarasi pustaka diperiksa | 3 TS2724 tambahan | Ketiganya terkait Stripe. Melewati pemeriksaan deklarasi tetap menghasilkan 149 diagnostik aplikasi |
| Pemakai di luar src | 21 impor JS langsung dalam 8 berkas | Vite, skrip Node dan tes mengimpor 7 modul dari src. Perubahan ekstensi perlu diuji di semua pemakai |

Angka tersebut mengukur hasil inferensi pada JavaScript yang ada. Beberapa pesan berasal dari asumsi compiler atas properti opsional. Misalnya, Footer memanggil BrandLink tanpa `label` karena nama merek sudah tampil sebagai teks. Pemeriksaan menganggap properti itu wajib. Menambah label untuk membungkam pesan dapat mengubah nama aksesibel. Deklarasikan sifat opsionalnya jika konversi disetujui.

## Manfaat dan risiko per area

| Area | Manfaat | Risiko yang perlu diuji |
|---|---|---|
| Bahasa dan tema | Batasi kunci terjemahan, bahasa dan tema ke nilai yang didukung | localStorage dapat kosong atau diblokir. Pertahankan pemeriksaan nilai, fallback dan perubahan metadata |
| Carousel dan UI | Hubungkan tipe item dengan fungsi render, bedakan tombol dari tautan dan nyatakan pasangan nilai serta setter dari useAutoplay | Perubahan ref, fokus, timer atau atribut dapat memengaruhi keyboard dan pembaca layar |
| Konten sosial | Bedakan kartu manual dan embed, serta gambar atau judul Inggris yang opsional | `x.json` menyimpan HTML. Plugin Vite mengubahnya menjadi objek berisi `id` dan `excerpt`. Tipe JSON mentah tidak mewakili hasil transformasi. Pertahankan validasi CMS, sanitasi dan pemeriksaan pesan iframe |
| Formulir | Batasi status pengiriman dan jenis elemen input | `@formspree/react` 3.0.0 memuat deklarasi `@stripe/react-stripe-js` 3.11.0 yang meminta tiga tipe StripeTaxIdElement dari `@stripe/stripe-js` 5.10.0. Deklarasi itu tidak tersedia. ContactForm hanya memakai useSubmit. Uji kompatibilitas dependensi secara terpisah sebelum menerapkan pemeriksaan wajib |
| Build dan tes | Pemeriksaan tipe tersendiri dapat menangkap perubahan kontrak sebelum build | ESLint dan Prettier perlu mencakup TS dan TSX. Node, Vite dan Playwright harus tetap dapat memuat modul yang sama. Plugin CSP membaca `src/theme.js` sebagai teks, sehingga berkas ini perlu tetap berupa JavaScript yang dapat langsung dieksekusi |

## Urutan jika konversi disetujui

1. Siapkan pemeriksaan tipe tanpa emit, lint dan format TS/TSX. Izinkan JS dan TS berdampingan. Terapkan strict pada kode baru. Pisahkan pemeriksaan JS lama dari syarat kelulusan awal. Selidiki ketidakcocokan Stripe tanpa mengubah perilaku formulir.
2. Mulai dari tipe bersama, konfigurasi dan utilitas. Uji pemuatan modul oleh Node, Vite dan Playwright setiap kali jalur berubah. Turunkan tipe dari nilai konfigurasi bila memungkinkan.
3. Pisahkan model CMS mentah dan data hasil transformasi. Tetap validasi data luar saat dijalankan. Gunakan penyempitan tipe untuk data yang belum diketahui dan hindari `any` tanpa alasan.
4. Lanjutkan ke hooks, UI bersama, fitur, lalu entry point. Uji setiap tahap secara mandiri dengan pemeriksaan tipe dan `npm run check`. Bandingkan screenshot dengan Phase 0, periksa hash CSP, hasil build dan jalur Cloudflare. Hentikan tahap yang menimbulkan regresi.

Belum ada perubahan pada kode, konfigurasi atau dependensi. Hasil pengujian aplikasi tercatat di [progres Phase 9](progress.md#phase-9).
