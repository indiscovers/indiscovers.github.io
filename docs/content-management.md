# Mengelola konten Indiscovers

Pages CMS membaca [skema editor](../.pages.yml). Konten dan unggahan disimpan di Git dan dapat dibaca publik, termasuk entri tersembunyi. Jangan simpan rahasia, data pribadi atau materi yang belum boleh dipublikasikan.

## Lokasi konten

| Menu Pages CMS | Sumber | Pemakaian |
|---|---|---|
| Deskripsi Website | `src/content/descriptions.json` | intro untuk Hero, aboutText untuk Tentang dan contactText untuk Kontak |
| Konten terbaru · TikTok | `src/content/tiktok.json` | Kartu vertikal 9:16 |
| Konten terbaru · X | `src/content/x.json` | Kartu horizontal 16:9 atau kutipan dengan dialog |
| Media | `public/uploads` | Jalur JSON dimulai dengan `/uploads/` |

## Langkah editor

1. Masuk ke [Pages CMS](https://app.pagescms.org/) dengan akun GitHub yang memiliki akses ke repositori Indiscovers. Pilih branch pengujian untuk meninjau perubahan sebelum publikasi. Menyimpan ke main dapat memicu build dan publikasi Cloudflare.
2. Untuk deskripsi, isi ketiga bidang dalam Bahasa Indonesia dan Inggris. Jangan kosongkan salah satu bahasa. Baris baru akan ditampilkan. Label navigasi dan tombol dikelola melalui [kamus UI](development.md#menambah-terjemahan).
3. Untuk postingan, masukkan judul Indonesia dan URL yang sesuai dengan pola editor. Jika judul Inggris kosong, judul utama tetap dipakai. Urutkan dari yang terbaru. Maksimal tiga entri per platform, termasuk yang disembunyikan. Aktifkan **Tampilkan di website** untuk menayangkan entri.
4. Thumbnail opsional. Gunakan JPG/JPEG, PNG, WebP, GIF atau AVIF dengan ekstensi sesuai isi dan nama tanpa `?`, `#` atau `%`. Gunakan ukuran seperti 1080 × 1920 untuk TikTok dan 1920 × 1080 untuk X. Hindari menaruh teks penting di tepi karena kartu memakai pemotongan sesuai rasio.
5. Untuk dialog X, tempel satu blok lengkap dari X Publish milik @indiscovers dengan ID yang sama seperti URL postingan. Kutipan menggunakan teks asli. Widget dimuat saat pengunjung memilih **Lihat postingan**. Kosongkan embed untuk memakai kartu manual.
6. Simpan pada branch yang dipilih. Periksa judul, urutan, gambar, tautan, versi Inggris dan tampilan mobile. Perubahan isi dapat mengubah acuan visual dan jumlah slide yang diasumsikan pengujian.

## Pemeriksaan lokal dan penanganan kesalahan

Jalankan `npm run prebuild` untuk memeriksa konten tanpa membuat dist. Gunakan `npm run build` dan `npm run preview` untuk memeriksa hasil. Lihat [alur gambar](../README.md#build-dan-aset). Edit unggahan di public, karena dist dibuat ulang setiap build.

| Pesan | Tindakan |
|---|---|
| Invalid text / Invalid posts | Periksa isian yang kosong, struktur daftar dan batas tiga entri |
| Invalid post URL | Periksa protokol HTTPS, domain, akun dan bentuk jalur pada skema editor |
| Unsupported upload / Image format mismatch | Periksa nama, ekstensi dan format file yang sebenarnya, termasuk unggahan yang belum dipakai |
| Unknown thumbnail | Cocokkan jalur, subfolder, huruf besar-kecil dan nama file di public/uploads |
| X embed must match / Expected one X Publish blockquote | Tempel ulang blok dari postingan yang benar atau kosongkan embed |

Saat menambah bidang, selaraskan skema, JSON, fungsi pemeriksa dan komponen pembaca. Untuk deskripsi, perbarui `checkDescriptions` di `scripts/content/validate.js` dan HomePage. Tambahkan contoh valid serta tidak valid ke tes. Hindari memasukkan HTML mentah dari CMS ke halaman.
