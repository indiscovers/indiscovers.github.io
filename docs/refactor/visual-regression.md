# Baseline visual Phase 0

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

## Mengulang tanpa menimpa acuan

Gunakan Windows dan Edge 159.0.4402.78 yang sama. Dari root repo jalankan perintah berikut bila menyiapkan lingkungan baru. Instalasi alat terpisah diperlukan hanya jika belum tersedia.

```powershell
npm ci
npm install --prefix ../indiscovers-phase0-tools --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright-core@1.66.1 axe-core@4.14.1
npm test
npm run build
npm run preview -- --port 4173 --strictPort
```

Di terminal kedua dengan direktori kerja yang sama, pilih nama folder baru untuk setiap percobaan.

```powershell
node docs/refactor/capture.mjs ../indiscovers-visual-candidate
node docs/refactor/observe.mjs ../indiscovers-visual-candidate/observations.json
```

Untuk mengulang satu lebar saja tambahkan argumen angka, misalnya `node docs/refactor/capture.mjs ../candidate-mobile 390`. Kedua skrip menolak menimpa tujuan yang sudah ada. Data acuan mengasumsikan dua postingan TikTok dan tiga X, embed di urutan ketiga. Perubahan CMS, versi Edge, font sistem atau OS perlu dicatat sebelum membandingkan.

- Playwright menjalankan Edge headless dengan GPU dinonaktifkan untuk capture, DPR 1, locale id-ID, timezone Asia/Jakarta, preferensi OS terang, bahasa dan tema dipasang melalui localStorage. Viewport mobile memakai ukuran CSS tanpa emulasi perangkat fisik.
- Clock dimulai pada 29 Desember 2026 pukul 12.00 WIB untuk menjaga tahun footer. Skrip menunggu font lokal dan decode semua gambar, memaksa eager hanya dalam tes, menonaktifkan transisi, animasi dan smooth scroll melalui stylesheet di konteks uji, serta menyembunyikan caret. Clock dimajukan terkontrol untuk frame dan timeout. Potongan dibuat dengan Sharp dari frame halaman penuh agar header sticky tidak menutup konten.
- Permintaan hanya diteruskan ke preview lokal. X dan Formspree disimulasikan, koneksi lain diblokir. Formspree mengembalikan respons aplikasi dengan errors lalu sukses. Tidak ada efek samping produksi. Skrip observe menggunakan halaman terpisah dengan animasi aplikasi aktif lalu reduced motion.
- Dinamika scroll dan rasterisasi menimbulkan variasi pada percobaan awal. Pengaturan akhir membekukan transisi sejak awal dan memakai rendering tanpa GPU. Tidak ada perubahan source produksi.

## Hasil pemeriksaan ulang

Semua 36 full.png identik. Sebanyak 629 dari 632 PNG identik byte demi byte. Hanya tiga x-fallback.png memiliki perbedaan di area latar buram di bawah dialog. Selisih maksimum 1 dari 255 per kanal RGB. Tidak ada toleransi yang diterapkan atau gambar acuan yang ditukar untuk meluluskan perbandingan.

| Kombinasi | Piksel berbeda | Rentang x dan y, mulai dari nol |
|---|---:|---|
| 1024 × 768 EN gelap | 432 | 535–621 dan 731–756 |
| 1920 × 1080 EN terang | 182 | 987–1123 dan 1065–1079 |
| 1920 × 1080 ID terang | 220 | 987–1123 dan 1064–1079 |

Untuk membandingkan hasil baru secara ketat, periksa jumlah file dan hash dari PowerShell. Periksa setiap perbedaan secara visual, termasuk ketiga kasus di atas.

```powershell
$base = Get-Content -Raw ../indiscovers-visual-7036390/comparison.json | ConvertFrom-Json
$candidate = '../indiscovers-visual-candidate'
(Get-ChildItem -LiteralPath $candidate -Recurse -Filter *.png).Count
foreach ($image in $base.sha256.PSObject.Properties) {
  $path = Join-Path $candidate $image.Name
  if (!(Test-Path -LiteralPath $path) -or (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash -ne $image.Value) {
    $image.Name
  }
}
```
