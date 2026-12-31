import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "6",
    title: "Deteksi Konten Ofensif NLP (Bi-GRU + FastText)",
    slug: "deteksi-konten-ofensif-nlp",
    description:
      "Aplikasi web deteksi ujaran kebencian & bahasa kasar berbahasa Indonesia berbasis Deep Learning Hybrid Bi-GRU + Conv1D + FastText dengan F1-Score 89,53%.",
    thumbnail: "/images/project/deteksi-konten-ofensif/thumbnail.webp",
    gallery: [
      "/images/project/deteksi-konten-ofensif/thumbnail.webp",
      "/images/project/deteksi-konten-ofensif/uji-ofensif.webp",
      "/images/project/deteksi-konten-ofensif/uji-sopan.webp",
      "/images/project/deteksi-konten-ofensif/evaluasi-model.webp",
    ],
    tags: ["Deep Learning", "NLP", "Bi-GRU", "FastText", "Flask", "React"],
    category: "AI & Machine Learning",
    date: "Desember 2026",
    background:
      "Tingginya ujaran kebencian dan bahasa kasar di media sosial serta chat game online membutuhkan sistem moderasi otomatis berbahasa Indonesia yang akurat dan peka konteks. Proyek ini mengembangkan model klasifikasi biner (Ofensif vs Non-Ofensif) sekaligus mengintegrasikannya ke aplikasi web edukatif KOMDIGI Sahabat Tunas Digital.",
    challenges:
      "Dataset media sosial Indonesia penuh dengan bahasa slang, noise encoding emoji, 146 duplikat dan 6 konflik label, serta ambiguitas antara label Hate Speech dan Abusive. Selain itu, model Deep Learning awal sempat stagnan dan ukuran arsip model .keras mencapai 142,54 MB (melebihi batas 100 MB GitHub).",
    solution:
      "Sebagai penanggung jawab Data Preprocessing & Target Engineering, saya membangun pipeline pembersihan regex, normalisasi kamus slang (dengan pengecualian kata ganti agar konteks negasi tetap terjaga), serta penyatuan label Bitwise OR (HS | Abusive) hingga menghasilkan 13.009 data bersih. Dari 12 eksperimen model, arsitektur Hybrid Bi-GRU + Conv1D + Dual Pooling + Pre-trained FastText unggul dengan F1-Score Ofensif 89,53%, Akurasi Uji 88,24%, dan Recall 90,40%, dipangkas ukurannya menjadi 53,51 MB, dan diintegrasikan real-time melalui REST API Flask dan frontend React + Vite.",
    links: {
      github: "https://github.com/naufalbaihaqiz/Machine-Learning",
    },
  },
  {
    id: "5",
    title: "CampuShift — Campus Secondhand Exchange",
    slug: "campusshift",
    description:
      "Aplikasi mobile Android (Flutter) untuk jual, barter, dan hibah barang bekas perlengkapan kuliah antar mahasiswa dengan titik temu aman & serah terima QR.",
    thumbnail: "/images/project/campusshift/thumbnail.webp",
    gallery: [
      "/images/project/campusshift/thumbnail.webp",
      "/images/project/campusshift/modul-listing.webp",
      "/images/project/campusshift/modul-transaksi.webp",
      "/images/project/campusshift/alur-inti.webp",
    ],
    tags: ["Flutter", "Dart", "MVVM", "Node.js", "Firebase FCM"],
    category: "Mobile Development",
    date: "Desember 2026",
    background:
      "Mahasiswa sering mencari atau melepas barang bekas perlengkapan kuliah lewat grup chat tanpa kepastian kondisi fisik barang, lokasi COD yang aman, maupun bukti serah terima. CampuShift menyatukan alur Jual, Barter (dengan opsi cash top-up), dan Hibah dalam satu aplikasi khusus mahasiswa Universitas Andalas.",
    challenges:
      "Merancang arsitektur MVVM yang modular untuk dikerjakan secara paralel oleh tim lintas modul (Listing, Safe-Meet Point GPS, Barter dual-confirmation, QR Handover, dan Hibah), sambil menjaga validasi foto riil kamera, sinkronisasi status barang secara real-time, serta notifikasi push FCM lintas kondisi aplikasi.",
    solution:
      "Mengembangkan aplikasi Android dengan Flutter (Material 3) dan state management Provider terhubung ke REST API Node.js/Express berautentikasi JWT. Sebagai penanggung jawab Modul 1 (Listing & Kondisi Fisik), saya mengimplementasikan CRUD listing Jual/Hibah dengan foto kamera riil, pelabelan kondisi, serta pencarian dan filter barang.",
    links: {
      github: "https://github.com/naufalbaihaqiz/CampusShift",
      demo: "https://github.com/muhammadhabib16/CampusShift/releases/latest",
    },
  },
  {
    id: "1",
    title: "Dashboard Booking Hotel",
    slug: "dashboard-booking-hotel",
    description:
      "Aplikasi web interaktif untuk manajemen pemesanan kamar hotel, dilengkapi dengan visualisasi data untuk melacak tren booking.",
    thumbnail: "/images/project/dashboard-booking/dashboardbookinghotel.png",
    gallery: [
      "/images/project/dashboard-booking/dashboardbookinghotel.png",
    ],
    tags: ["Power BI", "ETL Pentaho"],
    category: "Web Development",
    date: "Desember 2025",
    background:
      "Manajemen reservasi hotel yang masih manual sering menyebabkan overbooking dan kesulitan dalam melacak pendapatan bulanan.",
    challenges:
      "Membangun antarmuka dashboard yang intuitif untuk membantu hotel dalam pengambilan keputusan bisnis berdasarkan data.",
    solution:
      "Menggunakan Power BI untuk visualisasi data dan ETL Pentaho untuk memproses data transaksi pemesanan.",
    links: {
      github: "https://github.com/naufalbaihaqiz/Dashboard-BI-Hotel-Bookings",
      demo: "https://app.powerbi.com/view?r=eyJrIjoiM2NiYzJhMTEtNGMyZS00MTdlLTlhNDMtYWRjMzA4ZmVjNGVmIiwidCI6IjM0NjI3ODc0LWVkM2EtNDk3Yy04ZmI5LTE2Y2U3ZTk3NjRmMSIsImMiOjEwfQ%3D%3D",
    },
  },
  {
    id: "2",
    title: "Sistem Manajemen Cuti Pegawai",
    slug: "sistem-cuti-pegawai",
    description:
      "Sistem informasi untuk memfasilitasi pengajuan, persetujuan, dan pelacakan sisa kuota cuti pegawai secara digital.",
    thumbnail: "/images/project/sistem-cuti/sistemcutipegawai1.png",
    // Menambahkan array gallery dengan ketiga gambarnya
    gallery: [
      "/images/project/sistem-cuti/sistemcutipegawai1.png",
      "/images/project/sistem-cuti/sistemcutipegawai2.png",
      "/images/project/sistem-cuti/sistemcutipegawai3.png"
    ],
    tags: ["JavaScript", "Node.js", "Express", "MySQL"],
    category: "Web Development",
    date: "Juni 2026",
    background:
      "Proses pengajuan cuti menggunakan kertas formulir memakan waktu lama untuk mendapat persetujuan dan menyulitkan HRD dalam merekap sisa cuti.",
    challenges:
      "Merancang alur persetujuan (approval workflow) yang dinamis sesuai dengan hierarki jabatan di perusahaan.",
    solution:
      "Membangun portal web di mana pegawai dapat mengajukan cuti dengan satu klik, dan atasan dapat langsung memberikan persetujuan (Approve/Reject) melalui sistem.",
    links: {
      github: "https://github.com/naufalbaihaqiz/facultyware",
    },
  },
  {
    id: "3",
    title: "Pixel Raider Game",
    slug: "pixel-raider-game",
    description:
      "Game petualangan bergaya pixel-art 2D dengan mekanisme permainan yang adiktif dan menantang.",
    thumbnail: "/images/project/pixel-raider/pixelraidergame.png",
    gallery: [
      "/images/project/pixel-raider/pixelraidergame.png",
    ],
    tags: ["Java","Greenfoot"],
    category: "Web Development",
    date: "Oktober 2025",
    background:
      "Ketertarikan pribadi terhadap game retro dan keinginan untuk memahami logika dasar di balik pembuatan game browser.",
    challenges:
      "Mengimplementasikan deteksi tabrakan (collision detection) yang presisi dan mengelola loop game agar berjalan mulus di 60 FPS.",
    solution:
      "Menggunakan Java dan Greenfoot untuk merender grafis dan menangani fisika permainan tanpa bergantung pada engine game yang berat.",
    links: {
      github: "https://github.com"  
    },
  },
  {
    id: "4",
    title: "Sistem Pendukung Keputusan",
    slug: "sistem-pendukung-keputusan-pemilihan-laptop",
    description:
      "Sistem Pendukung Keputusan (SPK) Pemilihan Lokasi Bisnis Rental Kamera di Kota Padang Menggunakan Algoritma SAW",
    thumbnail: "/images/project/sistem-spk/sistempendukungkeputusan.png", 
    gallery: [
      "/images/project/sistem-spk/sistempendukungkeputusan.png",
      "/images/project/sistem-spk/image.png",
      
    ],
    tags: ["Javascript","HTML","CSS", 'expressjs', 'mysql'],
    category: "Web Development",
    date: "April 2026",
    background:
      "Menentukan lokasi terbaik untuk bisnis rental kamera sangat penting agar bisnis dapat berkembang pesat.",
    challenges:
      "Banyaknya lokasi yang memiliki potensi bagus sehingga sulit menentukan lokasi terbaik untuk bisnis rental kamera.",
    solution:
      "Menggunakan Algoritma SAW (Simple Additive Weighting) untuk menentukan lokasi terbaik untuk bisnis rental kamera.",
    links: {
      github: "https://github.com",
    },
  }
];