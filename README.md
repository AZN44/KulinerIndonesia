 <div align="center">

# Kuliner Daerah Indonesia

### Jelajahi Cita Rasa Kuliner di Indonesia

Website untuk mengenal dan menjelajahi berbagai makanan khas dari seluruh daerah di Indonesia.

[![Demo Website](https://img.shields.io/badge/Lihat-Demo_Website-00C7B7?style=flat-square&logo=vercel&logoColor=white)](https://kuliner-indonesiaa.vercel.app/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)

</div>

---

## 🌐 Demo Website

Website dapat diakses secara langsung melalui tautan berikut:

**[Kuliner Daerah Indonesia](https://kuliner-indonesiaa.vercel.app/)**

Silakan kunjungi website untuk menjelajahi berbagai informasi mengenai makanan khas dari berbagai daerah di Indonesia.

---

## 🖼️ Tampilan Website

<div align="center">

<img src="https://github.com/AZN44/KulinerIndonesia/blob/main/Tampilan.jpg" width="90%" alt="Tampilan Website Kuliner Daerah Indonesia">

</div>

---

## 📖 Tentang Proyek

**Kuliner Daerah Indonesia** merupakan website yang dikembangkan untuk memperkenalkan kekayaan kuliner tradisional dari berbagai daerah di Indonesia.

Website ini menyediakan berbagai informasi mengenai makanan khas, mulai dari nama makanan, asal daerah, provinsi, deskripsi, gambar, bahan-bahan, hingga cara pembuatannya.

Pengguna juga dapat mencari makanan berdasarkan nama serta menyaring daftar makanan berdasarkan provinsi asalnya.

Proyek ini dibuat sebagai media informasi digital yang bertujuan untuk meningkatkan pengetahuan masyarakat mengenai kuliner daerah sekaligus membantu melestarikan warisan kuliner Indonesia.

## ✨ Fitur

- **Pencarian Makanan**

  Memudahkan pengguna mencari berbagai makanan berdasarkan nama.

- **Filter Provinsi**

  Menyaring daftar makanan berdasarkan provinsi asal.

- **Daftar Favorit**

  Menyimpan dan mengelola daftar makanan yang disukai pengguna.

- **Detail Makanan**

  Menampilkan informasi lengkap mengenai makanan, termasuk deskripsi, bahan-bahan, dan cara memasak.

- **Konten Dinamis**

  Menampilkan informasi makanan yang diperoleh secara langsung dari database.

- **Navigasi Website**

  Memudahkan pengguna berpindah antarhalaman dan mengakses berbagai bagian website.

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Membangun struktur halaman website. |
| CSS3 | Mengatur tampilan, tata letak, dan responsivitas website. |
| JavaScript | Mengelola interaksi dan fungsionalitas website. |
| Node.js | Menjalankan JavaScript pada sisi server. |
| Express.js | Mengelola server dan routing backend. |
| Supabase | Menyediakan layanan database dan penyimpanan data. |

## 📁 Struktur Proyek

Berikut merupakan gambaran struktur direktori proyek:

```text
KulinerIndonesia/
│
├── assets/
│   └── preview.png
│
├── css/
│
├── js/
│
├── index.html
├── package.json
├── package-lock.json
├── server.js
│
└── README.md
```

## 🚀 Cara Menjalankan Proyek

Ikuti langkah-langkah berikut untuk menjalankan proyek secara lokal.

### Persyaratan

Pastikan perangkat sudah memiliki beberapa perangkat lunak berikut:

- [Node.js](https://nodejs.org/)
- npm (biasanya sudah termasuk dalam instalasi Node.js)
- Peramban web (Google Chrome, Firefox, dan sebagainya)
- Git

### 1. Mengunduh Repository

Buka terminal, kemudian jalankan perintah berikut:

```bash
git clone https://github.com/AZN44/KulinerIndonesia.git
```

### 2. Masuk ke Direktori Proyek

```bash
cd KulinerIndonesia
```

### 3. Memasang Dependencies

Jalankan perintah berikut untuk memasang seluruh kebutuhan proyek:

```bash
npm install
```

### 4. Mengatur Environment

Jika proyek menggunakan variabel lingkungan, buat file `.env` pada direktori utama proyek.

Contoh konfigurasi:

```env
PORT=3000
SUPABASE_URL=alamat_supabase
SUPABASE_KEY=kunci_supabase
```

Sesuaikan konfigurasi tersebut dengan pengaturan proyek yang sebenarnya.

**Catatan:** Jangan membagikan file `.env` atau memasukkan kunci API rahasia ke repository publik.

### 5. Menjalankan Server

```bash
npm start
```

### 6. Membuka Website

Setelah server berhasil dijalankan, buka peramban dan akses alamat berikut:

```text
http://localhost:3000
```

## 🗄️ Database

Proyek ini menggunakan **Supabase** sebagai layanan database untuk menyimpan dan mengelola informasi kuliner.

Data yang disimpan meliputi:

| Kolom | Keterangan |
|---|---|
| Nama Makanan | Nama makanan khas daerah. |
| Daerah Asal | Daerah asal makanan. |
| Provinsi | Provinsi asal makanan. |
| Deskripsi Singkat | Penjelasan singkat mengenai makanan. |
| Deskripsi | Informasi lebih lengkap mengenai makanan. |
| Gambar | Tautan gambar makanan. |
| Kalori | Informasi kandungan kalori makanan. |
| Bahan | Daftar bahan yang digunakan. |
| Cara Memasak | Langkah-langkah pembuatan makanan. |

## 🔧 Pengembangan Proyek

Proyek ini dikembangkan secara bertahap melalui beberapa proses, mulai dari perencanaan, pembuatan prototype, pengembangan fitur, pengujian, hingga penyempurnaan.

Beberapa aspek yang menjadi fokus pengembangan antara lain:

- Penyempurnaan tampilan dan desain antarmuka.
- Pengembangan fitur pencarian dan penyaringan makanan.
- Pengelolaan daftar makanan favorit.
- Integrasi dan pengelolaan database.
- Peningkatan kemudahan penggunaan website.
- Perbaikan fungsi berdasarkan hasil pengujian.

## 🎯 Tujuan Proyek

Melalui pengembangan website ini, diharapkan pengguna dapat lebih mudah mengenal berbagai makanan khas dari seluruh Indonesia.

Selain itu, proyek ini diharapkan dapat menjadi salah satu media digital untuk memperkenalkan dan menjaga keberagaman kuliner tradisional Indonesia agar tetap dikenal oleh generasi berikutnya.

---

<div align="center">

**Kuliner Daerah Indonesia**

*Dibuat dengan penuh perhatian untuk memperkenalkan kekayaan kuliner Indonesia.*

🌐 [Kunjungi Website](https://kuliner-indonesiaa.vercel.app/) · 💻 [Lihat Repository](https://github.com/AZN44/KulinerIndonesia)

</div>
