# Fondasi desain Indiscovers

[Daftar token](../src/styles/tokens.css) menyimpan nilai bersama. [CSS global](../src/styles/global.css) mengimpornya sebelum reset, aturan dasar, preferensi gerak, kontrol dan utilitas bersama. `src/main.jsx` memuat CSS global sebelum App. CSS Modules tetap dimuat melalui komponen masing-masing.

## Warna dan tema

Tema terang memakai `:root`. Tema gelap menimpa nilai melalui `:root[data-theme='dark']`. [Skrip tema](../src/theme.js) menetapkan tema sebelum React merender halaman. Saat mengubah warna dasar, samakan juga `themeColors` di [konfigurasi situs](../src/config/site.js) untuk meta theme-color.

| Token | Terang | Gelap |
|---|---|---|
| `--color-background` | #f1efe8 | #101e2b |
| `--color-panel` | #e6e4dc | #192d3e |
| `--color-surface` | #f4f2eb | #192d3e |
| `--color-social` | #e1e4e0 | #142635 |
| `--color-text-primary` | #203b4d | #e5edf0 |
| `--color-text-muted` | #4b606d | #b1c1cb |
| `--color-accent` | #33556e | #9fc4df |
| `--color-divider` | #c8ccc8 | #30485a |
| `--color-surface-line` | #bdc6c8 | #344d60 |
| `--color-icon-hover` | #d9e0e0 | #243d50 |
| `--color-stroke` | Teks utama | Aksen |
| `--color-shadow` | Garis permukaan | Latar halaman |
| `--color-header-shadow` | #203b4d1a | #0004 |

Pada tema gelap, `--color-logo-background` bernilai #e6e4dc, `--color-switch-border` #486174 dan `--color-switch-selected` #102333. Ketiganya hanya dipakai oleh selector tema gelap. Kedua tema memakai #69a7cd untuk ujung progress dan #081727 untuk bayangan dialog. Warna khusus hover profil (#101820, putih), efek TikTok (#25f4ee, #fe2c55) dan latar dialog `rgb(7 20 35/0.64)` tetap di fitur sosial.

## Tipografi

| Pemakaian | Nilai |
|---|---|
| `--font-display` | Jersey, monospace, bobot 400 |
| `--font-body` | Plex, monospace, bobot dasar 500 |
| `--font-post` | Segoe UI, sans-serif, bobot 600 untuk judul kartu dan 400 untuk kutipan X |
| `--font-size-heading` | `clamp(2.5rem, 4.4vw, 4rem)`, tinggi baris 0.98 |
| `--font-size-body` | `clamp(1rem, 1.32vw, 1.125rem)` |
| `--font-size-label` | `clamp(0.75rem, 1vw, 0.8125rem)` |
| `--font-size-action` | 0.875rem |
| `--font-size-caption`, `--font-size-small`, `--font-size-control` | 12px, 13px, 14px |

Judul hero memakai `min(7.7vw, 6.4375rem)`, 7.7vw pada 701–980px dan `min(14.7vw, 88px)` sampai 700px. Tinggi barisnya 0.89 dan jarak hurufnya −0.012em. Ukuran khusus judul hero, logo, judul kartu dan kutipan X tetap di modul pemilik. Pertahankan perbedaan satuan rem dan px.

## Prosedur perubahan

1. Tentukan cakupan. Untuk warna bersama, ubah pasangan token terang dan gelap di `src/styles/tokens.css`. Untuk satu komponen, periksa CSS Module pemilik dan pemakaian token yang sama di tempat lain. Periksa juga hover, fokus, pilihan aktif, status nonaktif dan warna bayangan.
2. Jika warna dasar berubah, perbarui `themeColors` dan cek meta theme-color setelah pergantian tema dan reload. Uji kunjungan pertama dengan preferensi sistem terang serta gelap. Plugin build menghitung hash skrip tema secara otomatis.
3. Untuk mengganti font, simpan WOFF2 dan lisensinya di `public/assets`. Sesuaikan `@font-face`, bobot, `--font-display` atau `--font-body` dan preload di `index.html`. Pertahankan kesesuaian URL, tipe font dan atribut crossorigin. Pastikan tes pemuatan font masih memeriksa keluarga yang dipakai.
4. Bandingkan pemenggalan judul, tinggi kartu, posisi indikator navigasi, label tombol, formulir dan footer dalam ID serta EN. Periksa lebar di kedua sisi breakpoint, zoom, keterbacaan dan kontras. Gunakan [prosedur pengujian](testing.md) dan tinjau selisih sebelum menyetujui perubahan visual.

## Ruang dan tata letak

- `--container-max` membatasi lebar konten hingga 1190px. Layout mengurangi lebar tersedia sebesar 124px, turun ke 66px sampai 1000px dan 38px sampai 780px.
- `--space-section` memakai `clamp(32px, 4vw, 56px)`. Nilai `--space-grid`, `--space-stack`, `--space-group`, `--space-action`, `--space-control` dan `--space-compact` berturut-turut 24, 20, 16, 14, 12 dan 10px.
- `--target-min`, `--target-toggle` dan `--target-action` bernilai 44, 46 dan 48px. Ukuran spesifik tombol dialog, titik carousel dan ikon mengikuti modul lokal.
- `--radius-small`, `--radius-control`, `--radius-panel` dan `--radius-card` bernilai 3, 4, 5 dan 6px. Radius lokal tombol bahasa, dialog, menu dan ilustrasi adalah 2, 8, 9 dan 10px.
- `--border-control` dan `--border-panel` memakai garis solid 1 dan 2px dengan warna stroke. `--border-divider` memakai garis pemisah 1px. Batas hero dan outline fokus global tetap 3px. Input memakai outline fokus 2px.

### Bayangan dan lapisan

| Pemakaian | Geometri dan warna |
|---|---|
| Kontrol, aksi, aksi saat hover | Offset vertikal 2, 3, 5px dengan warna stroke |
| Panel | 4px ke kanan dan bawah dengan warna shadow. About menambahkan garis inset 4 dan 5px |
| Header ringkas, menu | `0 5px 20px` dengan warna header-shadow dan `0 10px 25px #203b4d22` |
| Dialog | `5px 5px 0 #081727, 0 20px 80px #0005`, sampai 560px menjadi `3px 3px #081727` |
| z-index | `--layer-hero-copy` 1, `--layer-menu` 4 di dalam header, `--layer-header` 20 dan `--layer-skip` 1000. Dialog memakai lapisan modal bawaan browser |

## Gerak

Nama di bawah memakai awalan `--duration-`. Waktu autoplay dan batas waktu jaringan tetap di konfigurasi JavaScript.

| Token | Durasi | Pemakaian |
|---|---|---|
| press | 0.14s | Tombol header |
| fast | 0.16s | Aksi utama, opacity indikator |
| feedback | 0.17s | Interaksi kartu dan panah |
| color | 0.18s | Warna navigasi dan ikon aksi |
| normal | 0.2s | Kartu, titik carousel dan dialog X |
| icon | 0.22s | Ikon platform dan pergeseran sakelar tema |
| header | 0.24s | Header dan lebar indikator |
| indicator | 0.28s | Posisi indikator |
| slow | 0.35s | Ilustrasi dan perpindahan slide |
| reveal | 0.45s | Kemunculan section |

`--ease-standard` memakai ease, `--ease-out` memakai ease-out dan `--ease-indicator` memakai `cubic-bezier(0.2, 0.7, 0.2, 1)`. Transisi header mencantumkan kedua bentuk backdrop-filter agar daftar properti build tetap sama saat durasi menggunakan variabel. Preferensi reduced motion mematikan transisi, animasi dan smooth scroll. Nilai dinamis `--left`, `--width`, `--shift-x` dan `--shift-y` diisi melalui JavaScript. Variabel `--shrink`, `--inset` dan `--entry` bersifat lokal.

## Sakelar tema

[ThemeSwitch](../src/components/layout/ThemeSwitch.jsx) menerima tema aktif dari [usePreferences](../src/hooks/usePreferences.js). Nama aksesibel mengikuti bahasa dan status `aria-checked` menunjukkan apakah mode gelap aktif. Klik, Space, dan Enter membalik status. Saat digeser, `--drag` mengikuti gerakan horizontal. Tema berubah saat pengguna melepas setelah menggeser minimal seperempat lebar kontrol.

[CSS Module sakelar](../src/components/layout/ThemeSwitch.module.css) mengatur diameter penanda dan jarak geser melalui `--diameter` sebesar 34 px di desktop dan 28 px hingga lebar layar 780 px. Tinggi area sentuh tetap mengikuti `--target-toggle`.

## Breakpoint dan verifikasi

Media query tetap memakai angka langsung pada modul terkait. Semua batas berikut memakai max-width dalam px kecuali rentang 701–980.

| Bagian | Batas |
|---|---|
| Scroll padding halaman | 104px, menjadi 88px pada 850 dan 80px pada 640 |
| Header dan layout | 1050, 1000, 850, 780, 420, 377, 370 |
| Hero dan aksi utama | 1150, 850, 701–980, 700, 640, 370 |
| Judul section dan About | 900, 700 |
| Social dan dialog X | 960, 640, 560, 360 |
| Contact dan footer | 1000, 960, 780, 430 |

Jalankan `npm run check` dengan [acuan visual aktif](refactor/visual-regression.md). Saat mengubah token, bandingkan juga gaya terhitung dan dimensi di kedua sisi breakpoint, tema terang dan gelap, serta mode gerak normal dan reduced motion. Untuk dialog X, periksa animasi pembukaan, penguncian scroll, fallback dan pengembalian fokus.
