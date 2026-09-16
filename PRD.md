# Product Requirements Document (PRD)

## Web Portofolio Modern - Mahasiswa SI & Tech Enthusiast

**Dokumen Status:** Draft
**Target Platform:** Web (Desktop, Tablet, Mobile)
**Tech Stack:** Next.js (App Router), Tailwind CSS, Framer Motion (untuk animasi), Vercel (Hosting)

---

## 1. Pendahuluan

### 1.1 Tujuan Produk

Membangun website portofolio profesional dan modern untuk menampilkan identitas, keahlian, dan rekam jejak sebagai mahasiswa Sistem Informasi Universitas Andalas, Web Developer, dan Data Engineer. Web ini dirancang untuk menarik perhatian rekruter, klien potensial, dan koneksi akademik/profesional.

### 1.2 Target Audiens

- _Tech Recruiter_ & HR (mencari kandidat _internship_ atau _full-time_).
- Klien _Freelance_ (membutuhkan jasa pembuatan web atau analisis data).
- Sesama mahasiswa dan akademisi (kolaborasi riset/proyek).

---

## 2. Fitur Utama (Core Features)

### 2.1 Tema Gelap & Terang (Dark/Light Mode)

- _Toggle switch_ interaktif di _navbar_ untuk mengubah tema secara instan.
- _State_ tema disimpan di _local storage_ agar preferensi pengunjung tetap tersimpan saat _refresh_ atau kunjungan berikutnya.
- Palet warna yang disesuaikan secara adaptif (misal: aksen biru/ungu neon untuk _dark mode_, biru elegan untuk _light mode_).

### 2.2 Responsif & Adaptif (Mobile-First Design)

- Layout menyesuaikan otomatis dari layar _smartphone_ kecil hingga monitor _ultrawide_.
- Navigasi _hamburger menu_ yang mulus di perangkat _mobile_.
- _Grid system_ fleksibel untuk menampilkan galeri proyek.

### 2.3 Animasi & Interaksi Modern (Powered by Framer Motion)

- **Page Transitions:** Transisi mulus saat berpindah halaman (tanpa _loading_ kasar).
- **Scroll Reveal:** Elemen (teks, gambar proyek) muncul secara perlahan (_fade-in up_) saat di-_scroll_.
- **Hover Effects:** Tombol interaktif, kartu proyek yang sedikit terangkat dan bersinar saat di-_hover_, serta efek _parallax_ ringan pada _hero section_.
- **Typing Animation / Dynamic Text:** Teks di _hero section_ yang berganti secara dinamis (contoh: "Web Developer" -> "Data Engineer" -> "SI Unand Student").

---

## 3. Struktur Halaman & Navigasi (Sitemap)

### 3.1 Halaman Beranda (Home - `/`)

- **Hero Section:** Foto profil profesional, teks perkenalan interaktif, dan tombol _Call-to-Action_ ("Lihat Proyek" & "Unduh CV").
- **About Me:** Ringkasan singkat tentang latar belakang pendidikan (Sistem Informasi Universitas Andalas), minat di bidang integrasi Web & Data, serta pengalaman kepanitiaan/organisasi (HIPMI PT, P2MW).
- **Tech Stack Marquee:** Animasi logo teknologi berjalan (Node.js, Express, React, Next.js, Python, SQL, Power BI, dll).
- **Featured Projects:** _Preview_ 2-3 proyek terbaik (contoh: Sistem Pendukung Keputusan TOPSIS, Dashboard Clustering Data).
- **Contact Section:** Formulir kontak sederhana dan tautan ke LinkedIn, GitHub, dan Email.

### 3.2 Halaman Proyek (Projects - `/projects`)

- Daftar lengkap portofolio dengan **Fitur Filter**:
  - _All_
  - _Web Development_ (MVC, API, Frontend)
  - _Data Engineering / Science_ (Pipeline, Clustering, Dashboard)
- Kartu proyek dengan gambar _thumbnail_, judul, deskripsi singkat, tag teknologi, dan tautan ke detail/repositori.

### 3.3 Halaman Detail Proyek (Project Detail - `/projects/[slug]`)

- Halaman dinamis untuk membedah _case study_ proyek.
- Struktur: Latar Belakang Masalah $\rightarrow$ Solusi & Arsitektur (Web/Data) $\rightarrow$ Teknologi yang Digunakan $\rightarrow$ Tangkapan Layar (Screenshots) $\rightarrow$ Kesimpulan / Hasil.

---

## 4. Kebutuhan File Pendukung & Aset (Untuk Disiapkan)

Untuk membangun web ini, berikut adalah daftar aset dan informasi yang perlu disiapkan:

### 4.1 Aset Visual (Media)

- **Foto Profil Utama:** Resolusi tinggi, profesional namun santai (cocok untuk _Hero Section_, latar belakang transparan direkomendasikan).
- **Foto/Screenshot Proyek (Min. 3-4 gambar per proyek):**
  - Tangkapan layar web MVC Sistem Pendukung Keputusan.
  - Tangkapan layar visualisasi data (Power BI dashboard) dari proyek _clustering_ K-Means/Apriori.
  - Snippet arsitektur data atau kode (opsional, untuk menambah kesan teknis).
- **Dokumentasi Kegiatan (Opsional):** Foto saat bertugas sebagai Asisten Lab RDBI, kegiatan HIPMI PT, atau presentasi akademik, untuk memperkuat bagian "Tentang Saya" atau "Pengalaman".

### 4.2 Aset Teks (Copywriting)

- **CV / Resume Terbaru:** Format PDF, dioptimalkan untuk diunduh pengunjung.
- **Deskripsi Diri (Bio):** Teks 1-2 paragraf yang menyoroti perpaduan _skill_ Web Development (JavaScript/Node.js ekosistem) dan Data Engineering (Python, SQL).
- **Data Proyek Lengkap:** Untuk setiap proyek siapkan: Judul, Tahun (misal: Feb 2026, Mei 2026), Latar Belakang, Tantangan Teknis, dan Tautan (GitHub/Live Demo).

---

## 5. Deployment & Analitik

- **Platform:** Vercel (Terintegrasi langsung dengan GitHub repository).
- **Domain:** Menggunakan domain bawaan `.vercel.app` atau _custom domain_ (misal: `namakamu.com`).
- **Analitik:** Integrasi Vercel Analytics untuk melacak jumlah pengunjung, _page views_, dan performa _website_ tanpa perlu _setup_ Google Analytics yang rumit.

## 6. Rencana Pelaksanaan (Milestones)

1. **Fase 1: Desain & Persiapan (Minggu 1)** - Pengumpulan file pendukung, pembuatan _wireframe_ kasar, dan setup repositori Next.js.
2. **Fase 2: Pengembangan Frontend & Animasi (Minggu 2)** - Slicing UI dengan Tailwind, integrasi Framer Motion, implementasi Dark Mode.
3. **Fase 3: Integrasi Konten (Minggu 3)** - Memasukkan data proyek, gambar, dan merapikan halaman detail proyek.
4. **Fase 4: Testing & Deployment (Minggu 4)** - Uji coba responsivitas di berbagai perangkat, optimasi SEO (Meta tags), dan _deploy_ ke Vercel.
