# Indiscovers Panorama

Jalankan `npm ci` dan `npm run dev` untuk pengembangan. Gunakan `npm run typecheck`, `npm run build`, lalu `npm run preview` untuk menguji Worker lokal.

## Publikasi

Cloudflare Workers Builds memantau branch `main`. Perintah `npm run build` menghasilkan Worker OpenNext dan aset di `.open-next`. Worker `indiscovers-github-io` melayani https://indiscovers.com. Alamat `workers.dev` dan URL pratinjau dimatikan di `wrangler.json` karena tidak melewati aturan WAF domain. Uji versi baru secara lokal dengan `npm run preview` setelah build.

Setelah rilis, periksa bahasa, tema, thumbnail, PDF Media Kit, dan status HTTP 404. Jika rilis bermasalah, pulihkan versi produksi sebelumnya dari Deployments di Cloudflare. Tag `pre-panorama` menyimpan kode situs sebelum migrasi.

## Konten

Di Pages CMS, pilih branch produksi dan buka Latest Picks. Tambahkan entri baru di akhir daftar. Carousel menampilkan entri aktif dari bawah ke atas, sehingga entri baru langsung tampil pertama. Isi judul kedua bahasa dan unggah thumbnail ke `public/uploads`. Teks halaman berada di `content/messages.ts`. Konfigurasi Formspree berada di `config/contact.ts`.

## Operasi produksi

Worker membatasi permintaan per IP per lokasi Cloudflare dalam jendela 60 detik.
Batas POST adalah 60, sedangkan halaman dan optimasi gambar masing-masing 300.
Aset yang dilayani langsung oleh Cloudflare dan kiriman langsung ke Formspree
tidak melewati penghitung ini. Jika ada keluhan HTTP 429 dari jaringan bersama,
periksa log Worker dan sesuaikan ratelimits di wrangler.json. Jika penghitung
gagal, Worker meneruskan permintaan dan mencatat peringatan tanpa alamat IP.

Workflow Production health memeriksa halaman, penanda konten dan header setiap
jam. Jalankan ulang dari Actions setelah pemulihan. Jika rilis merusak situs,
pulihkan deployment sebelumnya di Cloudflare, lalu revert commit terkait di
GitHub agar build berikutnya tidak menerbitkan kembali perubahan yang rusak.
