# 🎓 Yearbook App - Aplikasi Buku Tahunan Siswa

Aplikasi modern untuk menampilkan profil siswa dalam bentuk card yang elegant dan responsive. Dibuat dengan React JS dan CSS Modules.

## ✨ Fitur

- 📋 Menampilkan daftar siswa dalam bentuk card modern
- 🔍 Search siswa berdasarkan nama (real-time)
- 🎯 Filter berdasarkan kelas (XI, XII)
- 📚 Filter berdasarkan jurusan (RPL, TKJ, MM)
- 📱 Fully responsive (mobile & desktop)
- 🎨 Dark mode dengan gradient modern
- ✨ Smooth animations dan hover effects
- 🚫 Empty state ketika data tidak ditemukan
- ⚡ Performance optimized dengan useMemo

## 🛠️ Teknologi

- **React JS** - Library JavaScript untuk UI
- **CSS Modules** - Styling modular dan scoped
- **React Hooks** - useState, useMemo untuk state management
- **Functional Components** - Modern React pattern

## 📁 Struktur Folder

```
yearbook-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Navbar.module.css
│   │   ├── SearchBar.js
│   │   ├── SearchBar.module.css
│   │   ├── StudentCard.js
│   │   ├── StudentCard.module.css
│   │   ├── StudentList.js
│   │   └── StudentList.module.css
│   ├── data/
│   │   └── studentsData.js
│   ├── App.js
│   ├── App.module.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Cara Install & Menjalankan

### Prerequisites
- Node.js (versi 14 atau lebih baru)
- npm atau yarn

### Langkah-langkah:

1. **Masuk ke folder project**
   ```bash
   cd yearbook-app
   ```

2. **Install dependencies** (sudah terinstall saat create-react-app)
   ```bash
   npm install
   ```

3. **Jalankan aplikasi**
   ```bash
   npm start
   ```

4. **Buka browser**
   - Aplikasi akan otomatis terbuka di `http://localhost:3000`
   - Jika tidak, buka manual di browser

5. **Build untuk production** (opsional)
   ```bash
   npm run build
   ```

## 📊 Data Siswa

Data siswa disimpan dalam file `src/data/studentsData.js` sebagai Array of Objects dengan struktur:

```javascript
{
  id: 1,
  nama: "Ahmad Rizki Pratama",
  kelas: "XII",
  jurusan: "RPL",
  foto: "https://i.pravatar.cc/300?img=12",
  quote: "Code is poetry, bugs are just unexpected features."
}
```

Total: 10 siswa dummy dengan berbagai kelas dan jurusan.

## 🎨 Desain & Styling

### Color Palette
- **Background**: Dark gradient (#0f0c29, #302b63, #24243e)
- **Primary**: Purple-Blue gradient (#667eea, #764ba2)
- **Text**: Light gray (#e2e8f0, #a0aec0)
- **Cards**: Semi-transparent white dengan blur effect

### Animations
- Fade in on load
- Hover scale effect pada cards
- Smooth transitions (0.3s - 0.4s)
- Float animation pada logo
- Pulse animation pada empty state

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 769px - 1024px
- Desktop: > 1024px

## 🔧 Component Breakdown

### 1. **Navbar**
- Logo dengan animasi float
- Tagline aplikasi
- Sticky position

### 2. **SearchBar**
- Input search dengan icon
- 2 dropdown filter (Kelas & Jurusan)
- Real-time filtering

### 3. **StudentCard**
- Foto siswa dengan overlay
- Nama, kelas, jurusan
- Quote/bio dengan styling khusus
- Hover effects

### 4. **StudentList**
- Grid layout responsive
- Render cards menggunakan .map()
- Empty state component

### 5. **App (Main)**
- State management untuk search & filter
- useMemo untuk optimasi filtering
- Layout utama aplikasi

## 💡 Cara Modifikasi

### Menambah Data Siswa
Edit file `src/data/studentsData.js`:
```javascript
{
  id: 11,
  nama: "Nama Siswa Baru",
  kelas: "XII",
  jurusan: "RPL",
  foto: "https://i.pravatar.cc/300?img=25",
  quote: "Quote inspiratif di sini"
}
```

### Mengubah Warna
Edit file CSS Module yang sesuai, cari gradient atau color values:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Menambah Filter Baru
1. Tambah state di `App.js`
2. Tambah dropdown di `SearchBar.js`
3. Update logic filtering di `useMemo`

## 📝 Best Practices yang Diterapkan

✅ Component-based architecture  
✅ CSS Modules untuk styling isolation  
✅ React Hooks untuk state management  
✅ useMemo untuk performance optimization  
✅ Responsive design  
✅ Clean code dengan komentar seperlunya  
✅ Semantic HTML  
✅ Accessibility considerations  
✅ Modern ES6+ syntax  
✅ Proper file organization  

## 🎯 Learning Points

Project ini mengajarkan:
- Array methods (.map(), .filter())
- React state management
- Component composition
- CSS Modules
- Responsive design
- Animation & transitions
- Performance optimization
- Modern UI/UX patterns

## 📸 Screenshots

Aplikasi menampilkan:
- Navbar dengan gradient modern
- Search bar dengan filter
- Grid cards yang responsive
- Hover effects yang smooth
- Empty state yang informatif

## 🤝 Kontribusi

Untuk menambah fitur atau memperbaiki bug:
1. Fork repository
2. Buat branch baru
3. Commit changes
4. Push ke branch
5. Buat Pull Request

## 📄 License

MIT License - bebas digunakan untuk pembelajaran

## 👨‍💻 Author

Dibuat dengan ❤️ untuk pembelajaran React JS

---

**Happy Coding! 🚀**
