# Panduan komponen

## Tentukan lokasi dari pemakainya

| Kebutuhan | Lokasi | Contoh |
|---|---|---|
| Interaksi generik tanpa data platform | `src/components/ui` | Button, IconButton, Carousel |
| Struktur halaman dan navigasi | `src/components/layout` | Container, Section, Header |
| Konten dan perilaku satu fitur | `src/features/<fitur>` | ContactForm, SocialCard, XPostDialog |
| Komposisi fitur | `src/pages` | HomePage |

Mulai dari komponen lokal. Pindahkan ke UI bersama ketika pemakai lain memerlukan perilaku yang sama. Tempatkan state pada komponen terdekat yang mengoordinasikan semua pemakai. Hindari menyimpan ulang nilai yang bisa diturunkan dari props.

## Menambahkan komponen

1. Buat berkas JSX dan CSS Module di folder pemilik. Impor dengan ekstensi dan kapitalisasi yang sesuai. Pakai [token desain](design-system.md) untuk nilai bersama.
2. Gunakan elemen HTML sesuai aksi. [Button](../src/components/ui/Button.jsx) dengan `href` merender tautan. Tanpa `href`, gunakan `type="submit"` hanya untuk mengirim formulir. ExternalLink membuka tab baru dengan `noopener noreferrer`.
3. Berikan `label` untuk IconButton. Ikon di dalamnya dekoratif. Nama aksesibel kontrol dengan teks harus menyertakan teks yang terlihat. Contohnya, tombol EN bernama `EN — English`. Ambil teks antarmuka dari kamus dan teruskan konten CMS secara terpisah.
4. Untuk efek browser, lepaskan listener pada target dan fungsi yang sama, hentikan observer, batalkan timer dan frame tertunda saat perlu. Uji unmount sebelum operasi selesai. Untuk dialog, uji Escape, fokus kembali ke pembuka dan klik latar.
5. Uji keyboard, pointer, fokus terlihat, dua bahasa, dua tema, reduced motion dan lebar sempit. Tambahkan tes perilaku di `e2e` atau tes fungsi murni di `tests`.

## Contoh section

Untuk section baru yang sudah didaftarkan di [navigasi](../src/config/navigation.js), ikuti pola ini dalam `src/features/projects/Projects.jsx`. Contoh ini membutuhkan entri `projectsSection`, `projectsIndex` dan `projectsHeading` sebagaimana dijelaskan di [panduan pengembangan](development.md#menambah-section-dan-fitur).

```jsx
import Section from '../../components/layout/Section.jsx';
import { projectsSection } from '../../config/navigation.js';

export default function Projects({ t, text }) {
  return (
    <Section id={projectsSection.id} index={t.projectsIndex}>
      <h2>{t.projectsHeading}</h2>
      <p>{text}</p>
    </Section>
  );
}
```

Section menyediakan label indeks dan penanda reveal. Berikan `fullWidth` jika latar harus selebar layar dengan isi di dalam Container. Jaga satu judul utama halaman dan urutkan heading sesuai hierarki.

## Memakai Carousel

Berikan `items`, `name`, `labels`, `settings`, `renderSlide` dan `suspended` seperti di [SocialCard](../src/features/social/SocialCard.jsx). Label meliputi group, play, pause, previous, next dan goTo. Fungsi render menerima item, status aktif dan indeks. Berikan key stabil dan pastikan slide nonaktif tidak dapat menerima fokus. PostLink memakai tabIndex, sedangkan XPost memakai inert untuk kelompok kontrol.

Uji nol, satu dan beberapa item, perpindahan melingkar, swipe horizontal, fokus dan jeda. Daftar saat ini tetap selama sesi. Bila daftar menjadi dinamis, uji pengurangan jumlah item saat slide terakhir aktif sebelum memakai pola yang sama.
