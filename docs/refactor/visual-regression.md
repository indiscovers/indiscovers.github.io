# Regresi visual Indiscovers

## Acuan aktif untuk sakelar tema

Ekstrak arsip `indiscovers-visual-theme-switch.zip` di samping repo sesuai [panduan pengujian](../testing.md). SHA-256 arsip adalah `46ffb7e831846145c9d07c652c77cad654d298411fabecd5f0e1f54eb05512ce`. Tes memverifikasi manifest, daftar nama dan seluruh 632 PNG secara persis.

Acuan ini memakai tiga postingan TikTok dan tiga X dari `336d471`. Tombol lama di header berubah menjadi sakelar tema. Perubahannya juga tampak pada halaman penuh, menu terbuka dan latar buram dialog X. Pengambilan gambar status memuat menunggu dokumen iframe simulasi dan logo siap agar garis setinggi satu piksel di bawah indikator memuat ikut tergambar secara konsisten.

Perbandingan dengan build `336d471` menggunakan data CMS yang sama menghasilkan 432 PNG identik. Selisih pada 200 gambar lainnya terurai sebagai berikut.

| Tampilan | Jumlah | Batas perubahan |
|---|---:|---|
| Halaman penuh dan header | 72 | Hanya header. Semua piksel halaman di bawah header identik |
| Menu terbuka | 20 | Header dan posisi menu pada lebar 390 px. Tepi kanan menu mengikuti tombol yang bergeser 6 px |
| Dialog X | 108 | Header di balik latar buram hingga baris piksel 72. Isi dialog tetap sama |

Semua 36 laporan memiliki tinggi halaman, font, tautan, bahasa, tema dan nilai overflow yang sama. Perubahan pada tiga tampilan carousel dibandingkan dengan Phase 0 sudah ada di `336d471`.

Untuk meninjau perubahan desain berikutnya, jalankan prosedur pengambilan di bawah pada dua build dengan data CMS yang sama. Simpan hasil dalam dua folder baru. Periksa batas piksel yang berubah, ukuran halaman dan laporan masing-masing kombinasi. Pertahankan arsip lama dan tinjau perubahan sebelum menetapkan acuan baru.

## Arsip Phase 0

Acuan `7036390`. Simpan direktori berikut di workspace yang sama dengan repo. PNG dan hasil pengamatan lokal berada di luar Git sehingga clone baru membutuhkan salinan artefak.

- Baseline tetap di `D:\Project Web Indiscovers\indiscovers-visual-7036390\` (632 PNG, 49.685.850 byte gambar).
- Pengambilan ulang pada build yang sama di `D:\Project Web Indiscovers\indiscovers-visual-check\`.
- Setiap kombinasi memakai folder seperti `390x844-id-light`. File report.json berisi ukuran, font, bahasa, tema, tautan, respons, jumlah POST tiruan dan pesan console.
- comparison.json di root baseline memuat SHA-256 setiap PNG, hitungan identik dan koordinat perbedaan. dist-sha256.json merekam output build. observations.json menyimpan pengamatan terpisah mengenai motion, navigasi, salin email, aset dan axe.

## Matriks yang terekam

Angka menunjukkan jumlah PNG tiap kombinasi. Lima viewport sampai 780 px menampilkan tombol menu. Pada desktop menu mobile disembunyikan oleh CSS.

| Viewport | ID terang | ID gelap | EN terang | EN gelap | Menu terbuka |
|---|---:|---:|---:|---:|---|
| 320 × 568 | 18 | 18 | 18 | 18 | Ya |
| 375 × 812 | 18 | 18 | 18 | 18 | Ya |
| 390 × 844 | 18 | 18 | 18 | 18 | Ya |
| 430 × 932 | 18 | 18 | 18 | 18 | Ya |
| 768 × 1024 | 18 | 18 | 18 | 18 | Ya |
| 1024 × 768 | 17 | 17 | 17 | 17 | Tidak berlaku |
| 1366 × 768 | 17 | 17 | 17 | 17 | Tidak berlaku |
| 1440 × 900 | 17 | 17 | 17 | 17 | Tidak berlaku |
| 1920 × 1080 | 17 | 17 | 17 | 17 | Tidak berlaku |

| Nama PNG | Isi |
|---|---|
| full, header, hero, about, social, contact, footer | Halaman penuh dan potongan selebar halaman dengan tambahan hingga 5 px di atas dan bawah. Social memuat slide pertama |
| menu | Viewport dengan menu terbuka, 20 gambar |
| carousel-second, carousel-embed | Slide kedua kedua platform, lalu TikTok kedua dan X ketiga yang memiliki embed |
| x-loading, x-fallback, x-loaded | Dialog ketika memuat, setelah timeout, lalu setelah dibuka kembali dan menerima tinggi dari iframe tiruan. Isi widget asli tidak direkam |
| form-empty, form-invalid, form-sending, form-error, form-sent | Kosong, email invalid dengan fokus, proses kirim, gagal, sukses. Bubble native browser di luar DOM tidak dijadikan acuan |

## Pemeriksaan otomatis mulai Phase 1

Dari root repo jalankan `npm ci` lalu `npm run test:visual`. Sediakan Edge versi acuan dan folder acuan aktif. Kosongkan port 4173 sebelum tes. Playwright membangun ulang situs, menjalankan preview Vite di loopback, lalu menutup server setelah tes. Setiap kombinasi memiliki konteks baru. Hasil disimpan di `test-results/` dan dapat diganti oleh eksekusi berikutnya. Folder acuan tetap terpisah.

`e2e/visual.spec.js` memeriksa hash manifest asli, daftar file, SHA-256 acuan dan hasil tangkapan. Tidak ada pembaruan snapshot otomatis. Skrip `e2e/capture.js` dipakai bersama oleh CLI dan Playwright. Masing-masing memeriksa pemuatan font, aset, target anchor, overflow horizontal, console, validasi dan respons form tiruan.

Pada dialog X, browser dapat menggambar iframe dan latar buram pada frame yang berbeda. Tes menunggu frame yang identik dengan PNG acuan. Alur memajukan waktu 15 detik hingga tautan alternatif terlihat. Pada layout satu kolom, tes merekam keadaan itu langsung. Pada dua kolom, carousel di sebelahnya juga dapat bergerak. Tes membuka kembali dialog dengan tinggi nol dari iframe tiruan agar browser menggambar ulang latar. Tinggi 220 px mensimulasikan widget berhasil dimuat. Tes interaksi terpisah memeriksa timeout dan tujuan tautan fallback tanpa membuka ulang dialog.

## Mengulang secara manual tanpa menimpa acuan

Gunakan Windows dan Edge 159.0.4402.78 yang sama. Dependensi tes sekarang tersedia melalui lockfile proyek.

```powershell
npm ci
npm test
npm run build
npm run preview -- --port 4173 --strictPort
```

Di terminal kedua dengan direktori kerja yang sama, pilih nama folder baru untuk setiap percobaan.

```powershell
node docs/refactor/capture.mjs ../indiscovers-visual-candidate
node docs/refactor/observe.mjs ../indiscovers-visual-candidate/observations.json
```

Untuk mengulang satu lebar saja tambahkan argumen angka, misalnya `node docs/refactor/capture.mjs ../candidate-mobile 390`. Kedua skrip menolak menimpa tujuan yang sudah ada. Data Phase 0 memuat dua postingan TikTok dan tiga X, embed di urutan ketiga. Perubahan CMS, versi Edge, font sistem atau OS perlu dicatat sebelum membandingkan.

- Playwright menjalankan Edge headless dengan GPU dinonaktifkan untuk capture, DPR 1, locale id-ID, timezone Asia/Jakarta, preferensi OS terang, bahasa dan tema dipasang melalui localStorage. Viewport mobile memakai ukuran CSS tanpa emulasi perangkat fisik.
- Clock dimulai pada 29 Desember 2026 pukul 12.00 WIB untuk menjaga tahun footer. Skrip menunggu font lokal dan decode semua gambar, memaksa eager hanya dalam tes, menonaktifkan transisi, animasi dan smooth scroll melalui stylesheet di konteks uji, serta menyembunyikan caret. Clock dimajukan terkontrol untuk frame dan timeout. Potongan dibuat dengan Sharp dari frame halaman penuh agar header sticky tidak menutup konten.
- Permintaan hanya diteruskan ke preview lokal. X dan Formspree disimulasikan, koneksi lain diblokir. Formspree mengembalikan respons aplikasi dengan errors lalu sukses. Tidak ada efek samping produksi. Skrip observe menggunakan halaman terpisah dengan animasi aplikasi aktif lalu reduced motion.
- Dinamika scroll dan rasterisasi menimbulkan variasi pada percobaan awal. Pengaturan akhir membekukan transisi sejak awal dan memakai rendering tanpa GPU. Tidak ada perubahan source produksi.

## Hasil pemeriksaan ulang Phase 0

Semua 36 full.png identik. Sebanyak 629 dari 632 PNG identik byte demi byte. Hanya tiga x-fallback.png memiliki perbedaan di area latar buram di bawah dialog. Selisih maksimum 1 dari 255 per kanal RGB. Tidak ada toleransi yang diterapkan atau gambar acuan yang ditukar untuk meluluskan perbandingan.

| Kombinasi | Piksel berbeda | Rentang x dan y, mulai dari nol |
|---|---:|---|
| 1024 × 768 EN gelap | 432 | 535–621 dan 731–756 |
| 1920 × 1080 EN terang | 182 | 987–1123 dan 1065–1079 |
| 1920 × 1080 ID terang | 220 | 987–1123 dan 1064–1079 |

Untuk membandingkan hasil baru secara ketat, periksa jumlah file dan hash dari PowerShell. Periksa setiap perbedaan secara visual, termasuk ketiga kasus di atas.

```powershell
$base = Get-Content -Raw ../indiscovers-visual-theme-switch/comparison.json | ConvertFrom-Json
$candidate = '../indiscovers-visual-candidate'
(Get-ChildItem -LiteralPath $candidate -Recurse -Filter *.png).Count
foreach ($image in $base.sha256.PSObject.Properties) {
  $path = Join-Path $candidate $image.Name
  if (!(Test-Path -LiteralPath $path) -or (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash -ne $image.Value) {
    $image.Name
  }
}
```
