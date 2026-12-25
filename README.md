# Indiscovers

Landing page Indiscovers dengan React dan Vite.

## Pengembangan lokal

Gunakan Node.js versi yang didukung Vite, lalu jalankan

```sh
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite. Untuk membuat build produksi, jalankan `npm run build`.

## Struktur

- `src/main.jsx` berisi komponen React dan interaksi.
- `src/translations.js` berisi teks Indonesia dan Inggris.
- `src/style.css` berisi gaya dan tema.
- `public/assets` berisi logo dan ilustrasi.

## GitHub Pages

Di Settings → Pages → Build and deployment, pilih GitHub Actions sebagai sumber. Workflow deploy membangun situs dari `main` dan menerbitkan hasil `dist` ke GitHub Pages. Situs ditujukan untuk https://indiscovers.github.io/.

Halaman ini mencakup Tentang, Media Sosial, Kontak, pilihan bahasa, tema gelap, dan tombol salin email.
