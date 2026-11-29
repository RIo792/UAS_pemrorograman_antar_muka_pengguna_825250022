# WebKapal - Tripzap React JSX

Project ini merekonstruksi halaman Tripzap dari tujuh file HTML `Webpage, Complete` dan folder aset sumber yang diberikan.

## Struktur utama

```text
src/
  components/   Komponen React per section asli, header, footer, dan runtime
  data/         Daftar resource CSS/JavaScript asli per halaman
  pages/        Komposisi JSX untuk tujuh halaman
  styles/       Override global kecil untuk root React
  App.jsx       Routing dan layout bersama
  main.jsx      Entry point React
public/
  tripzap-assets/source/  CSS, JavaScript, gambar, dan aset tiap halaman
  tripzap-assets/inline-styles/ CSS inline hasil simpanan HTML
```

## Halaman

- `/` — Home 1
- `/home-two` — Home 2
- `/our-yachts` — Our Yachts
- `/popular-destinations` — Popular Destinations
- `/destinations-details` — Destinations Details
- `/our-blog` — Our Blog
- `/contact` — Contact

## Menjalankan project

Pastikan Node.js dan npm sudah terpasang. Jalankan dari folder yang berisi `package.json`:

```bash
npm install
npm run dev
```

Untuk membuat versi production:

```bash
npm run build
```

## Catatan implementasi

Isi tiap section halaman dikonversi menjadi JSX. CSS dan JavaScript tema asli dimuat per halaman melalui `OriginalPageRuntime.jsx` dari aset lokal yang tersedia, supaya layout, hover, slider, carousel, WOW reveal, counter, dan plugin tema bisa mengikuti implementasi sumber lebih dekat daripada versi komponen buatan sebelumnya.

Beberapa background CSS yang tidak disertakan oleh fitur `Webpage, Complete` tetap memakai URL sumber aslinya. Karena itu, gambar tersebut membutuhkan koneksi internet saat dijalankan. Aset font/icon tertentu yang tidak ikut tersimpan pada folder `_files` juga belum dapat dipastikan berjalan identik.

## Batasan aset dan pemeriksaan

Fitur `Webpage, Complete` tidak menyimpan semua file yang dirujuk oleh CSS. Beberapa background masih mengarah ke URL asli Tripzap, dan sebagian font/icon binary tidak ditemukan di tujuh arsip aset yang diberikan. Elemen-elemen tersebut mungkin memerlukan koneksi internet atau aset tambahan untuk tampil identik.

Pemeriksaan yang berhasil dilakukan pada hasil ini: semua 47 file JavaScript/JSX lolos pemeriksaan sintaks, seluruh import relatif lokal ter-resolve, dan seluruh 957 referensi file lokal dari manifest resource ditemukan. `npm run build` belum dijalankan karena dependensi npm tidak tersedia di lingkungan pembuatan ini; jalankan `npm install` terlebih dahulu di komputer lokal.
