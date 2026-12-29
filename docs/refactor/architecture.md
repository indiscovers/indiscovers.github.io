# Arsitektur awal Indiscovers

Acuan audit lokal `7036390d2f4ba564f64ccda32417a896cbb81a77`. Situs satu halaman tanpa router atau server aplikasi. Semua jalur di bawah relatif terhadap root repo.

## Komposisi dan kepemilikan state

```text
index.html → src/main.jsx → createRoot(#root) → App.jsx
  ├─ usePreferences → bahasa, tema → translations.js ← content/descriptions.json
  ├─ useReveal → elemen [data-reveal]
  ├─ #home → skip link → #main
  ├─ Header → useNavigation, Icon
  ├─ main#main
  │  ├─ Hero → InteractiveArt, Icon
  │  ├─ About#about → SectionHead
  │  ├─ Social#social → SectionHead, Profile × 2 → Icon, Carousel
  │  │  └─ Carousel → useAutoplay, Icon, XPost → PostDialog melalui portal
  │  └─ Contact#contact → SectionHead, Icon, ContactForm → useSubmit
  └─ Footer → Icon
```

- `src/main.jsx` mengimpor `global.css` sebelum App. App memilih kamus berdasarkan bahasa dan meneruskan teks serta preferensi melalui props. `src/utils.js` menyediakan penggabung nama kelas `cx` dan pembentuk URL `asset` berdasarkan BASE_URL.
- `theme.js` di awal head membaca `indiscovers-theme`, menggunakan preferensi OS bila nilai tidak valid. `usePreferences` membaca dataset tersebut dan `indiscovers-language` (default ID, alternatif EN). Efek memperbarui localStorage, lang HTML, deskripsi, tema dan theme-color. Akses storage dibungkus try/catch. Teks editorial dipisahkan dari label UI.
- `Header.jsx` mengelola menu, tombol bahasa, tema, pengukuran garis aktif dengan ResizeObserver serta fokus setelah Escape. Menu menutup saat memilih tautan atau menekan di luar. Navigasi desktop dan mobile berbagi daftar tautan. Skip link menuju main yang memiliki tabIndex −1.
- `hooks/useNavigation.js` mendengarkan scroll, resize, hashchange dan klik anchor. ResizeObserver mengamati body. requestAnimationFrame menggabungkan pengukuran, membatasi rasio scroll ke 0–1 dan memperbarui transform progress. Header menjadi ringkas di atas 28 px. Indikator menggunakan posisi tiga section, tinggi viewport, ruang tersisa, arah scroll, hash dan scroll-padding. Observer, listener dan frame dibersihkan ketika komponen dilepas.
- `Hero.jsx` menautkan #social dan PDF Media Kit. InteractiveArt menghitung pergeseran dua sumbu dari posisi mouse dalam kotak gambar (rentang ±3,5 px, skala 1,035). Leave/cancel mengembalikan posisi. Reduced motion mencegah gerakan. `useReveal` memakai IntersectionObserver dengan threshold 0,12 dan memeriksa isIntersecting, kemudian menandai tiap section sekali. Hook melewati pengamatan saat API tidak tersedia atau gerakan dikurangi.
- `Footer.jsx` menampilkan merek, tahun lokal dari Date, atribusi Pixel Icon Library dan CC BY 4.0, serta dua anchor ke #home. `Icon.jsx` memilih SVG dekoratif berdasar nama, ukuran dan currentColor.

## Media sosial

`Social.jsx` menggabungkan profil, host dan JSON lokal. TikTok @indiscoverss memiliki dua kartu manual. X @indiscovers memiliki dua kartu manual dan satu embed. Profil tetap ada bila daftar kosong. Tautan profil, postingan dan PDF membuka tab baru dengan noopener dan noreferrer.

1. `Carousel.jsx` menyaring visible, judul, URL valid, HTTPS dan host. Maksimal tiga postingan. Judul Inggris kosong memakai judul ID, judul berbentuk URL pada kartu manual memakai label generik. Thumbnail lazy/async dari /uploads memakai turunan .png.webp dalam produksi dan disembunyikan jika pemuatan gagal.
2. Setiap instans menyimpan indeks, arah, sentuhan awal, status membaca, fokus dan popup. Indeks berputar dengan modulo. Satu slide tidak menampilkan kontrol. Tombol panah, titik dan ArrowLeft/Right mengganti slide. Fokus dari dalam slide dipindahkan ke tujuan. Swipe horizontal minimal 40 px dan minimal 1,4 kali jarak vertikal. Slide nonaktif memakai aria-hidden dengan tabIndex −1 atau inert.
3. `useAutoplay.js` menjadwalkan timeout 8.000 ms melalui useEffectEvent saat minimal 50% area slide terlihat dan tab aktif. Pause per platform, pointer mouse di atas slide, fokus di slide, sentuhan, popup dan tab tersembunyi menghentikan timer. Reduced motion menjeda saat inisialisasi dan ketika preferensi berubah. Timer, observer dan listener dibersihkan.
4. `XPost.jsx` menampilkan cuplikan teks. Tombol membuka dialog native di document.body melalui createPortal. Parameter iframe mencakup ID, bahasa, tema, dnt, conversation dan embedId. Tinggi diterima lewat postMessage dari origin platform.twitter.com dan contentWindow iframe aktif, metode resize, bilangan bulat 0–10.000. Nilai nol atau timeout 15 detik menampilkan tautan alternatif. Tombol tutup, klik latar dan Escape menutup dialog. Tombol keyboard dalam dialog tidak diteruskan ke carousel.

## Kontak

`Contact.jsx` memiliki mailto, Clipboard API dan seleksi manual dengan Range/Selection saat salin gagal. Feedback role=status dihapus setelah 4.500 ms. `ContactForm.jsx` memakai pesan terkontrol, penghitung karakter, validasi native, trim, checkValidity dan batas 100/254/1.000 untuk nama/email/pesan. Honeypot _gotcha ikut dalam FormData. Tombol nonaktif untuk pesan kosong atau pengiriman berjalan. Saat mengirim, field readOnly dan form aria-busy. Hasil sukses mereset form, hasil lain atau exception menampilkan kegagalan. Edit menghapus status. `src/contact.js` memasok ID publik untuk Formspree dan CSP.

## CSS dan aset

| Pemilik | Perilaku yang perlu dipertahankan |
|---|---|
| global.css | Font lokal Jersey 10 dan IBM Plex Mono, variabel tema, reset, .pixelLink, .solid, .pixelIcon, skip, focus-visible, smooth scroll, scroll-padding 104/88/80 px, reduced motion |
| Layout.module.css, Header.module.css | Lebar maksimum 1.190 px, jarak luar responsif, brand, sticky, progress dan garis aktif. Menu mobile sampai 780 px. Teks brand header hilang sampai 377 px |
| Hero.module.css, Section.module.css | Grid hero menjadi satu kolom sampai 700 px. About menjadi satu kolom sampai 900 px. Artwork pixelated, reveal 450 ms |
| Social.module.css, components/XPost.css | Grid kartu menjadi satu kolom sampai 960 px, tata letak X berubah lagi pada 640 px. Slide 350 ms, dialog 200 ms, backdrop blur, scroll terkunci dan aturan dialog sampai 560 px. XPost memakai CSS global |
| Contact.module.css, Footer.module.css | Panel kontak menjadi satu kolom sampai 780 px, aksi bertumpuk sampai 430 px, kredit footer berpindah baris sampai 960 px |

Breakpoint lebar yang ditemukan dalam CSS adalah 360, 370, 377, 420, 430, 560, 640, 700, 701, 780, 850, 900, 960, 980, 1000, 1050 dan 1150 px. Warna dan ukuran mengikuti cascade saat ini. Tidak ada token atau aturan yang dipindah.

## Konten, build dan publikasi

- Pages CMS menulis `src/content/{descriptions,tiktok,x}.json` dan `public/uploads` menurut `.pages.yml`. Tidak ada sinkronisasi sosial langsung. `scripts/check-content.js` memeriksa ekstensi, nama dan format Sharp. `scripts/content.js` membaca pola URL YAML dan memvalidasi enam deskripsi, jumlah, tipe, judul, URL dan referensi thumbnail, termasuk entri tersembunyi.
- `scripts/x-embed.js` memakai parse5 untuk mengambil satu blockquote Twitter, mencocokkan akun dan ID dengan URL, lalu membentuk teks dan ID string. Vite menjalankan prepareXPost sebelum transformasi JSON pada path khusus /src/content/x.json. HTML embed mentah tidak dirender.
- `vite.config.js` memakai plugin React, x-posts dan theme-and-csp. Mode dev menyisipkan skrip tema. Build menormalkan akhir baris, menghitung SHA-256 untuk skrip inline dan menyisipkan CSP melalui meta. Sumber lokal untuk skrip, gaya, font dan gambar, iframe Tweet serta koneksi ke endpoint Formspree dibatasi secara eksplisit.
- `optimize-images.mjs` berjalan sesudah Vite. Hanya dist diolah. Logo dibatasi 128 × 128, unggahan JPEG/PNG dibatasi 720 × 480 dengan fit inside tanpa pembesaran. Versi lebih kecil dipilih sebelum menulis JPEG atau membuat WebP lossless pendamping PNG. GIF, AVIF dan WebP unggahan tidak diubah.
- `index.html` memuat favicon, preload font dan artwork, canonical, Open Graph, Twitter Card dan JSON-LD Person. robots.txt dan sitemap.xml menunjuk indiscovers.com. Metadata sosial tetap ID saat preferensi bahasa berubah.
- `.github/workflows/security.yml` pada PR menjalankan instalasi tanpa skrip, audit high, tes Node dan build di Ubuntu Node LTS. Dependabot mingguan untuk npm dan Actions. Menurut README, push main memicu Cloudflare Workers Builds. `wrangler.json` menentukan Worker indiscovers-github-io, aset ./dist, fallback SPA dan observability. Konfigurasi remote tidak disentuh.
