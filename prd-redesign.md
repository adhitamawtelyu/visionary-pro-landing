# Product Requirements Document (PRD): Redesign Landing Page Visionary Pro

## 1. Masalah Utama Desain Sekarang
- **Kesan "AI-Generic":** Desain terasa kaku, tidak memiliki karakter unik atau identitas merek (*brand voice*) yang kuat, dan terlihat layaknya templat *boilerplate* standar.
- **Kurang "Manusiawi":** Kurangnya sentuhan emosional, *micro-copy* yang menarik, serta interaksi yang membangun koneksi dengan pengguna.
- **Monolitik & Tidak Rapi:** Seluruh kode saat ini tergabung dalam satu file `index.html` yang besar, membuat pemeliharaan (*maintenance*) dan kolaborasi menjadi rentan terhadap kesalahan (*error-prone*).
- **Struktur Kurang Menjual:** Alur informasi (hirarki visual) belum teroptimasi untuk mengarahkan pengguna menyelesaikan aksi / konversi.

## 2. Tujuan Redesign
- **Meningkatkan Kepercayaan & Kredibilitas:** Menghadirkan kesan premium, matang, estetis, dan profesional.
- **Memperbaiki Pengalaman Pengguna (UX):** Membuat alur informasi yang lebih jelas dan intuitif dengan transisi yang nyaman.
- **Restrukturisasi Kode (Modularitas):** Memisahkan logika, gaya, dan struktur halaman (*separation of concerns*) agar pengembangan lanjutan jauh lebih mudah.
- **Optimasi Konversi:** Memperjelas *Call-to-Action* (CTA) dan memposisikan nilai jual (*value proposition*) lebih strategis.

## 3. Prinsip Visual & Art Direction
- **Premium & Modern:** Menggunakan palet warna yang harmonis (elegan dan tidak *ngejreng* sembarangan), mendukung estetika bersih (seperti *dark mode* yang *sleek* atau warna netral dengan aksen kuat).
- **Manusiawi & Dinamis:** Penggunaan tipografi modern (seperti Inter, Roboto, atau Outfit), pemanfaatan ruang kosong (*white space*) secara optimal, dan menghindari aset visual yang kaku.
- **Interaktif:** Memberikan respons visual pada setiap aksi pengguna, seperti *hover effects*, transisi lembut, dan *micro-animations* yang membuat halaman terasa "hidup".

## 4. Struktur Halaman Baru
Alur halaman dirancang menggunakan metode AIDA (*Attention, Interest, Desire, Action*):
1. **Header/Navbar:** Logo, navigasi, dan tombol CTA utama (menempel di atas / *sticky* saat di-*scroll*).
2. **Hero Section:** *Headline* utama yang kuat, *sub-headline* penjelas nilai produk, tombol CTA ganda (Primer & Sekunder), beserta visual pendukung (*mockup*/ilustrasi).
3. **Social Proof (Kepercayaan):** Barisan logo klien/mitra, metrik performa, atau ulasan singkat.
4. **Fitur Utama:** Penjabaran fitur yang solutif dengan *grid layout* (visual + teks).
5. **Cara Kerja:** Penjelasan alur penggunaan secara ringkas (langkah 1-2-3).
6. **Harga / Paket (Pricing):** Kartu harga yang membedakan opsi secara jelas.
7. **FAQ:** Daftar pertanyaan umum dalam format *accordion*.
8. **Footer:** Tautan navigasi sekunder, media sosial, kontak, dan informasi legalitas.

## 5. Rencana Pemisahan File (Arsitektur Modular)
Untuk menyelesaikan masalah monolitik, basis kode akan dipecah menjadi:
```text
/root/apple-site/
├── index.html          (Kerangka utama; terbagi rapi menggunakan komentar dan tag semantik per section)
├── styles/
│   ├── main.css        (Variabel warna, tipografi, dan reset)
│   ├── layout.css      (Grid, kontainer, header, footer)
│   └── components.css  (Tombol, kartu, form, dan accordion)
├── scripts/
│   ├── main.js         (Inisialisasi awal)
│   ├── animations.js   (Logika efek scroll dan animasi)
│   └── ui.js           (Logika interaksi seperti menu mobile & accordion)
└── assets/
    ├── images/         (Foto, mockup)
    └── icons/          (SVG/ikon vektor)
```

## 6. Komponen yang Harus Dibuat
- **Sistem Grid & Layout:** Kontainer responsif untuk membatasi lebar maksimal konten.
- **Tombol (Buttons):** Varian Primer (warna aksen kuat), Sekunder (outline/transparan), dan teks biasa.
- **Kartu (Cards):** Varian untuk *Feature Card*, *Pricing Card*, dan *Testimonial Card*.
- **Elemen Interaktif:** *Navbar Hamburger Menu* (mobile) dan komponen *Accordion* (FAQ).
- **Tipografi Global:** Hierarki standar untuk *Heading* (H1-H6), *Body*, dan teks penunjang.

## 7. Prioritas Implementasi
1. **Fase 1: Setup Lingkungan:** Membuat struktur direktori baru, memindahkan aset lama, dan membuat file kosong yang dibutuhkan.
2. **Fase 2: Kerangka HTML:** Menulis ulang struktur HTML dasar (`index.html`) per *section* menggunakan penamaan *class* yang standar.
3. **Fase 3: Implementasi Desain Global:** Mengisi `styles/main.css` dan `layout.css`, menerapkan *font*, warna, dan jarak dasar (*spacing*).
4. **Fase 4: Styling Komponen:** Mengerjakan detail `styles/components.css` untuk elemen spesifik (Tombol, Kartu, dll).
5. **Fase 5: Interaksi & Animasi:** Menghidupkan menu responsif, fungsi *accordion*, dan efek visual melalui `scripts`.
6. **Fase 6: Review & Refinement:** Pengecekan responsivitas, aksesibilitas, dan uji coba interaksi.

## 8. Acceptance Criteria
- [ ] Tidak ada lagi struktur file monolitik; aset, CSS, dan JS harus berada di foldernya masing-masing.
- [ ] Desain dapat menyesuaikan ukuran layar dengan mulus (*responsive / mobile-first*).
- [ ] Pengalaman visual terasa premium dan memiliki hierarki membaca yang jelas (judul dan CTA menonjol).
- [ ] Interaksi dasar (seperti tombol, menu *mobile*, *accordion*) berfungsi 100% tanpa celah (*bug*).
- [ ] Adanya animasi mikro yang halus saat pengguna berinteraksi (contoh: *hover state*).
- [ ] Halaman dapat dimuat dengan lancar (skor performa standar yang baik, tidak ada aset besar yang tidak dioptimasi).

## 9. Non-Goals
- Tidak akan menambahkan halaman baru di luar cakupan *landing page* utama (misal: halaman blog atau *dashboard*).
- Tidak mengimplementasikan *framework* reaktif modern seperti React/Vue; proyek ini tetap murni menggunakan HTML/CSS/JS (Vanilla) untuk kemudahan.
- Tidak akan mengubah sistem *backend*, otentikasi, atau integrasi *database*.
- Tidak membuat teks (*copywriting*) akhir secara utuh; *copy* spesifik sementara akan disesuaikan menggunakan teks *placeholder* yang kontekstual.
