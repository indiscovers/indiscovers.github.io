# Arsitektur Indiscovers

Indiscovers adalah situs satu halaman berbasis React dan JavaScript. Vite membangun berkas statis untuk Cloudflare Workers. Tidak ada router atau server aplikasi di repositori. [Arsitektur Phase 0](refactor/architecture.md) merekam struktur sebelum refactor.

## Dari HTML ke halaman

1. `index.html` memuat metadata, favicon, dua preload font, artwork dan entri modul. Plugin `scripts/build/theme-and-csp.js` menyisipkan isi `src/theme.js` agar tema terpasang sebelum React merender. Pada build produksi, CSP ditempatkan sebelum skrip dengan hash dari teks yang sama.
2. [main.jsx](../src/main.jsx) mengimpor CSS global sebelum App dan membuat satu root. [App](../src/app/App.jsx) memasang preferensi, efek reveal, skip link, Header, HomePage dan Footer.
3. [HomePage](../src/pages/HomePage.jsx) menyediakan `main#main` yang dapat menerima fokus. Halaman meneruskan tiga paragraf CMS menurut bahasa ke Hero, About dan Contact. Social membaca data platform secara terpisah.

| Pemilik | Tanggung jawab dan batas |
|---|---|
| `src/config` | Identitas, bahasa, tema, kunci penyimpanan, navigasi, profil, batas carousel dan Formspree. Nilai ini bersifat publik |
| `src/i18n` | Kamus ID dan EN, label bersama serta metadata berbagi. Teks editorial berada di `src/content` |
| `src/hooks` | usePreferences menyelaraskan bahasa, tema, atribut HTML, metadata dan penyimpanan. useReveal mengamati section beratribut data-reveal |
| `src/components/layout` | Header, Footer, BrandLink, Container dan Section. useNavigation mengukur section yang tersedia, progres scroll dan tautan aktif |
| `src/components/ui` | Kontrol, tautan, ikon dan Carousel. Pemanggil menentukan isi slide dan label |
| `src/features` | Hero mengatur pointer ilustrasi. About menampilkan perkenalan. Social mengatur profil dan postingan. Contact menangani salin email dan formulir |
| `src/styles` dan `src/utils` | Token, gaya global, pembentuk URL aset dan penggabung nama kelas. CSS Modules berada di dekat pemiliknya |

## Alur data dan interaksi

- **Bahasa dan tema.** Pilihan sah dari localStorage dipakai saat membuka halaman. Bahasa cadangan adalah Indonesia. Tema tanpa pilihan tersimpan mengikuti preferensi sistem saat inisialisasi. Deskripsi halaman mengikuti bahasa, sedangkan kartu Open Graph dan Twitter tetap memakai metadata Indonesia.
- **Navigasi.** Header memakai satu daftar tautan untuk desktop dan mobile. useNavigation menggunakan hash untuk membedakan tujuan dengan posisi scroll akhir yang sama. ResizeObserver memperbarui pengukuran. Event scroll dijadwalkan lewat requestAnimationFrame.
- **Media sosial.** Data profil digabung dengan postingan CMS di Social. SocialCard menyaring tautan menggunakan visiblePosts dan memilih PostLink atau XPost. Carousel mengatur indeks, fokus, swipe dan autoplay. SocialCard membuka XPostDialog melalui portal dan menangguhkan autoplay kartu tersebut.
- **Embed X.** Validasi dan plugin Vite memakai [prepareXPost](../scripts/content/x-embed.js) untuk mengekstrak ID dan kutipan teks. Dialog memuat iframe hanya saat dibuka. Pesan ukuran harus berasal dari origin X dan jendela iframe yang benar. Timeout 15 detik menyediakan tautan alternatif.
- **Kontak.** Contact mengatur Clipboard API, seleksi manual dan status 4,5 detik. ContactForm memvalidasi isian, mengunci input selama pengiriman dan mengatur status hasil. Endpoint yang sama membatasi koneksi formulir pada CSP.

## Build dan publikasi

`npm run build` menjalankan validasi konten, Vite dan optimasi Sharp secara berurutan. [README](../README.md#build-dan-aset) merinci peran setiap skrip. Sumber CMS dan unggahan berada di Git. Direktori `dist` dihasilkan ulang saat build.

`wrangler.json` menunjuk `./dist` dengan fallback aplikasi satu halaman. Konfigurasi pemicu di Cloudflare terpisah dari workflow PR `.github/workflows/security.yml`. Verifikasi lokal tidak menerbitkan situs. Lihat [pengembangan](development.md), [konten](content-management.md) dan [pengujian](testing.md).
