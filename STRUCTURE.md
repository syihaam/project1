# 📂 Struktur Project Detail

## Overview
```
yearbook-app/
│
├── public/                      # Static files
│   ├── index.html              # HTML template
│   ├── favicon.ico             # App icon
│   └── manifest.json           # PWA manifest
│
├── src/                        # Source code
│   │
│   ├── components/             # React components
│   │   ├── Navbar.js          # Component navbar
│   │   ├── Navbar.module.css  # Styling navbar
│   │   ├── SearchBar.js       # Component search & filter
│   │   ├── SearchBar.module.css
│   │   ├── StudentCard.js     # Component card siswa
│   │   ├── StudentCard.module.css
│   │   ├── StudentList.js     # Component list & grid
│   │   └── StudentList.module.css
│   │
│   ├── data/                   # Data layer
│   │   └── studentsData.js    # Array of Objects siswa
│   │
│   ├── App.js                  # Main component
│   ├── App.module.css          # Main styling
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
│
├── node_modules/               # Dependencies
├── package.json                # Project config
├── package-lock.json           # Lock file
├── .gitignore                  # Git ignore rules
└── README.md                   # Dokumentasi
```

## 📝 Penjelasan Setiap File

### `/src/components/Navbar.js`
**Fungsi**: Menampilkan navigation bar di bagian atas
**Props**: Tidak ada
**Features**:
- Logo dengan emoji 🎓
- Judul "Yearbook 2026"
- Tagline
- Sticky position
- Float animation

---

### `/src/components/SearchBar.js`
**Fungsi**: Input search dan filter
**Props**:
- `searchTerm` - nilai search saat ini
- `onSearchChange` - handler untuk search
- `selectedKelas` - kelas yang dipilih
- `onKelasChange` - handler filter kelas
- `selectedJurusan` - jurusan yang dipilih
- `onJurusanChange` - handler filter jurusan

**Features**:
- Real-time search
- Dropdown filter kelas
- Dropdown filter jurusan
- Icon search 🔍

---

### `/src/components/StudentCard.js`
**Fungsi**: Menampilkan card individual siswa
**Props**:
- `student` - object data siswa

**Features**:
- Foto siswa
- Overlay dengan badge kelas-jurusan
- Nama siswa dengan gradient
- Info kelas & jurusan
- Quote dengan styling khusus
- Hover scale effect
- Smooth transitions

---

### `/src/components/StudentList.js`
**Fungsi**: Container untuk grid cards
**Props**:
- `students` - array siswa yang sudah difilter

**Features**:
- Grid responsive layout
- Render cards dengan .map()
- Empty state jika data kosong
- Fade in animation

---

### `/src/data/studentsData.js`
**Fungsi**: Menyimpan data siswa
**Export**: Array of Objects

**Struktur Data**:
```javascript
{
  id: number,
  nama: string,
  kelas: string,
  jurusan: string,
  foto: string (URL),
  quote: string
}
```

**Total Data**: 10 siswa
**Jurusan**: RPL, TKJ, MM
**Kelas**: XI, XII

---

### `/src/App.js`
**Fungsi**: Main component & state management
**State**:
- `searchTerm` - untuk search
- `selectedKelas` - untuk filter kelas
- `selectedJurusan` - untuk filter jurusan

**Logic**:
- `filteredStudents` - useMemo untuk filter data
- Kombinasi filter: search + kelas + jurusan
- Pass props ke child components

**Structure**:
```
App
├── Navbar
├── Main
│   ├── Header (title + subtitle)
│   ├── SearchBar
│   └── StudentList
│       └── StudentCard (multiple)
└── Footer
```

---

### `/src/index.js`
**Fungsi**: Entry point aplikasi
**Tugas**:
- Import React & ReactDOM
- Import App component
- Render ke DOM
- Strict Mode enabled

---

## 🎨 CSS Modules Explanation

### Kenapa CSS Modules?
✅ **Scoped styling** - tidak ada konflik class  
✅ **Modular** - setiap component punya style sendiri  
✅ **Maintainable** - mudah di-maintain  
✅ **No global pollution** - tidak mencemari global scope  

### Naming Convention
```css
.componentName { }      /* PascalCase untuk component */
.elementName { }        /* camelCase untuk element */
.modifierName { }       /* camelCase untuk modifier */
```

### Import & Usage
```javascript
import styles from './Component.module.css';

<div className={styles.container}>
  <h1 className={styles.title}>Title</h1>
</div>
```

---

## 🔄 Data Flow

```
studentsData.js (raw data)
        ↓
    App.js (state & filter logic)
        ↓
    filteredStudents (computed)
        ↓
    StudentList (receive filtered data)
        ↓
    StudentCard.map() (render each card)
```

---

## 🎯 Component Hierarchy

```
App
│
├─ Navbar
│  └─ Logo + Tagline
│
├─ Main
│  │
│  ├─ Header
│  │  ├─ Title
│  │  └─ Subtitle
│  │
│  ├─ SearchBar
│  │  ├─ Search Input
│  │  └─ Filter Dropdowns
│  │
│  └─ StudentList
│     ├─ Grid Container
│     └─ StudentCard (x10)
│        ├─ Image
│        ├─ Overlay
│        ├─ Content
│        │  ├─ Name
│        │  ├─ Info
│        │  └─ Quote
│        └─ Hover Effects
│
└─ Footer
   └─ Copyright
```

---

## 🚀 Performance Optimizations

1. **useMemo** - Mencegah re-filter yang tidak perlu
2. **CSS Modules** - Faster than CSS-in-JS
3. **Functional Components** - Lebih ringan dari class
4. **Key props** - Optimasi React rendering
5. **Image lazy loading** - Browser native

---

## 📱 Responsive Strategy

### Mobile First Approach
```css
/* Base styles untuk mobile */
.element { }

/* Tablet */
@media (min-width: 769px) { }

/* Desktop */
@media (min-width: 1025px) { }
```

### Grid Breakpoints
- **Mobile**: 1 column
- **Tablet**: 2 columns
- **Desktop**: 3+ columns (auto-fill)

---

## 🎨 Design System

### Typography Scale
- **Heading 1**: 2.5rem (40px)
- **Heading 2**: 1.8rem (28.8px)
- **Heading 3**: 1.4rem (22.4px)
- **Body**: 1rem (16px)
- **Small**: 0.875rem (14px)

### Spacing Scale
- **xs**: 0.5rem (8px)
- **sm**: 1rem (16px)
- **md**: 1.5rem (24px)
- **lg**: 2rem (32px)
- **xl**: 3rem (48px)

### Border Radius
- **Small**: 8px
- **Medium**: 12px
- **Large**: 20px
- **Pill**: 20px+

### Shadows
```css
/* Card shadow */
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

/* Hover shadow */
box-shadow: 0 20px 60px rgba(102, 126, 234, 0.4);
```

---

## 🔧 Customization Guide

### Mengganti Warna Tema
Edit gradient di setiap `.module.css`:
```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Background gradient */
background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
```

### Menambah Jurusan Baru
1. Tambah data di `studentsData.js`
2. Tambah option di `SearchBar.js`:
```javascript
<option value="NEWJURUSAN">New Jurusan</option>
```

### Mengubah Layout Grid
Edit `StudentList.module.css`:
```css
.grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  /* Ubah 300px untuk mengatur lebar minimum card */
}
```

---

## 📚 Dependencies

### Production
- `react`: ^18.x - Core library
- `react-dom`: ^18.x - DOM rendering
- `react-scripts`: ^5.x - Build tools

### Development
- Sudah include di create-react-app
- Webpack, Babel, ESLint, dll.

---

## 🐛 Common Issues & Solutions

### Issue: Port 3000 sudah digunakan
**Solution**: 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Atau gunakan port lain
set PORT=3001 && npm start
```

### Issue: Module not found
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: CSS tidak apply
**Solution**:
- Pastikan import dengan `.module.css`
- Gunakan `styles.className` bukan string

---

**Dokumentasi ini memberikan pemahaman lengkap tentang struktur dan cara kerja aplikasi.**
