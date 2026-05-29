# ⚡ Quick Start Guide

## 🎯 Langkah Cepat (5 Menit)

### 1️⃣ Install Node.js
Jika belum punya Node.js:
- Download: https://nodejs.org/
- Install versi LTS
- Restart terminal

### 2️⃣ Masuk ke Folder Project
```bash
cd yearbook-app
```

### 3️⃣ Install Dependencies
```bash
npm install
```
⏱️ Tunggu 2-3 menit (tergantung koneksi internet)

### 4️⃣ Jalankan Aplikasi
```bash
npm start
```

### 5️⃣ Buka Browser
Otomatis terbuka di: **http://localhost:3000**

---

## ✨ Itu Saja!

Aplikasi sudah berjalan. Sekarang Anda bisa:
- 🔍 Search siswa berdasarkan nama
- 🎯 Filter berdasarkan kelas (XI/XII)
- 📚 Filter berdasarkan jurusan (RPL/TKJ/MM)
- 📱 Resize browser untuk lihat responsive design
- 🖱️ Hover pada card untuk lihat animasi

---

## 🎨 Mau Edit?

### Edit Data Siswa
File: `src/data/studentsData.js`

Tambah siswa baru:
```javascript
{
  id: 11,
  nama: "Nama Kamu",
  kelas: "XII",
  jurusan: "RPL",
  foto: "https://i.pravatar.cc/300?img=30",
  quote: "Quote inspiratif kamu"
}
```

### Edit Warna
File: `src/App.module.css` atau file CSS lainnya

Cari dan ganti:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Edit Teks
File: `src/components/Navbar.js`

Ganti judul atau tagline sesuai keinginan.

---

## 🛑 Stop Server

Tekan: **Ctrl + C** di terminal

---

## 📖 Dokumentasi Lengkap

- **README.md** - Overview & fitur lengkap
- **STRUCTURE.md** - Penjelasan struktur folder & code
- **INSTALLATION.md** - Troubleshooting & deployment

---

## 🚀 Next Steps

1. ✅ Jalankan aplikasi (sudah!)
2. 📝 Baca README.md untuk detail fitur
3. 🎨 Customize sesuai kebutuhan
4. 📱 Test di mobile device
5. 🌐 Deploy ke internet (Vercel/Netlify)

---

**Happy Coding! 🎉**
