# TODO: Implementasi Multi-Image Gallery & Restrukturisasi Folder

## 1. Restrukturisasi Folder Aset (`public/images/project/`)

- [ ] Buat sub-folder baru untuk masing-masing proyek di dalam `public/images/project/`.
  - [ ] `public/images/project/dashboard-booking/`
  - [ ] `public/images/project/sistem-cuti/`
  - [ ] `public/images/project/pixel-raider/`
- [ ] Pindahkan file gambar yang ada ke dalam folder masing-masing. Contoh:
  - Pindahkan `sistemcutipegawai1.png`, `sistemcutipegawai2.png`, `sistemcutipegawai3.png` ke dalam folder `sistem-cuti/`.
  - Pindahkan `dashboardbookinghotel.png` ke dalam folder `dashboard-booking/`.

## 2. Update Tipe Data Proyek (`src/types/index.ts`)

- [ ] Buka file tipe data dan tambahkan properti array untuk menampung banyak gambar.
  - Tambahkan properti `gallery?: string[];` ke dalam interface `Project`.

## 3. Update Data Proyek (`src/data/projects.ts`)

- [ ] Perbarui _path_ properti `thumbnail` agar menunjuk ke struktur folder yang baru.
- [ ] Tambahkan array `gallery` berisi _path_ gambar tambahan untuk masing-masing proyek.
  - Contoh untuk Sistem Manajemen Cuti Pegawai:
    ```typescript
    gallery: [
      "/images/project/sistem-cuti/sistemcutipegawai1.png",
      "/images/project/sistem-cuti/sistemcutipegawai2.png",
      "/images/project/sistem-cuti/sistemcutipegawai3.png",
    ];
    ```

## 4. Rombak Halaman Detail Proyek (`src/app/projects/[slug]/page.tsx`)

- [ ] Desain tata letak galeri gambar (bisa menggunakan _CSS Grid_ 2 kolom atau _Carousel/Slider_).
- [ ] Implementasikan komponen `Image` dari `next/image` di dalam pemetaan (mapping) array `project.gallery`.
- [ ] Tambahkan animasi menggunakan `framer-motion`:
  - Efek _fade-in_ beruntun (stagger) saat galeri pertama kali dirender.
  - Efek _zoom_ (`hover:scale-105`) saat gambar di-_hover_.
- [ ] (Opsional) Tambahkan fitur _Lightbox_ (klik gambar untuk memperbesar ke ukuran penuh).

## 5. Pengujian & Penyesuaian

- [ ] Periksa responsivitas galeri di perangkat _mobile_ (ubah _grid_ menjadi 1 kolom di layar kecil).
- [ ] Pastikan tidak ada _broken link_ atau gambar yang gagal dimuat.
