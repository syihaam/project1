# 📦 Panduan Instalasi & Menjalankan Project

## Prerequisites (Yang Harus Diinstall Dulu)

### 1. Node.js & npm
**Download**: https://nodejs.org/

**Cek instalasi**:
```bash
node --version
# Output: v18.x.x atau lebih baru

npm --version
# Output: 9.x.x atau lebih baru
```

**Jika belum terinstall**:
- Download installer dari website Node.js
- Pilih versi LTS (Long Term Support)
- Install dengan default settings
- Restart terminal/command prompt

---

## 🚀 Cara Menjalankan Project

### Opsi 1: Project Sudah Ada (Clone/Download)

```bash
# 1. Masuk ke folder project
cd yearbook-app

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm start
```

### Opsi 2: Membuat Project Baru dari Awal

```bash
# 1. Buat project React baru
npx create-react-app yearbook-app

# 2. Masuk ke folder
cd yearbook-app

# 3. Buat struktur folder
mkdir src/components
mkdir src/data

# 4. Copy semua file yang sudah dibuat ke folder yang sesuai

# 5. Jalankan
npm start
```

---

## 📝 Perintah-Perintah Penting

### Development
```bash
# Menjalankan development server
npm start

# Server akan berjalan di:
# http://localhost:3000

# Hot reload aktif - perubahan otomatis terlihat
```

### Build Production
```bash
# Build untuk production
npm run build

# Output di folder: build/
# File sudah di-optimize dan minify
```

### Testing
```bash
# Jalankan test (jika ada)
npm test
```

### Eject (HATI-HATI!)
```bash
# Expose semua config (irreversible!)
npm run eject

# ⚠️ Jangan lakukan ini kecuali benar-benar perlu
```

---

## 🔧 Troubleshooting

### Problem 1: Port 3000 sudah digunakan

**Error**:
```
Something is already running on port 3000
```

**Solution**:
```bash
# Windows - Kill process di port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Atau gunakan port lain
set PORT=3001
npm start
```

**Mac/Linux**:
```bash
# Kill process
lsof -ti:3000 | xargs kill -9

# Atau gunakan port lain
PORT=3001 npm start
```

---

### Problem 2: Module not found

**Error**:
```
Module not found: Can't resolve './components/...'
```

**Solution**:
```bash
# Hapus node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install

# Windows (PowerShell)
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

---

### Problem 3: npm install gagal

**Error**:
```
npm ERR! code EACCES
```

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Install ulang
npm install

# Jika masih error, coba dengan admin/sudo
# Windows: Run as Administrator
# Mac/Linux: sudo npm install
```

---

### Problem 4: Browser tidak auto-open

**Solution**:
```bash
# Manual buka browser ke:
http://localhost:3000

# Atau set environment variable
set BROWSER=chrome
npm start
```

---

### Problem 5: CSS tidak apply

**Checklist**:
- ✅ File CSS harus bernama `*.module.css`
- ✅ Import: `import styles from './Component.module.css'`
- ✅ Usage: `className={styles.className}`
- ✅ Bukan: `className="className"`

---

## 📂 Struktur File yang Harus Ada

```
yearbook-app/
├── node_modules/           # ✅ Otomatis setelah npm install
├── public/
│   └── index.html         # ✅ Default dari CRA
├── src/
│   ├── components/        # ✅ Buat manual
│   │   ├── Navbar.js
│   │   ├── Navbar.module.css
│   │   ├── SearchBar.js
│   │   ├── SearchBar.module.css
│   │   ├── StudentCard.js
│   │   ├── StudentCard.module.css
│   │   ├── StudentList.js
│   │   └── StudentList.module.css
│   ├── data/              # ✅ Buat manual
│   │   └── studentsData.js
│   ├── App.js             # ✅ Replace default
│   ├── App.module.css     # ✅ Buat baru
│   ├── index.js           # ✅ Replace default
│   └── index.css          # ✅ Replace default
├── package.json           # ✅ Default dari CRA
└── README.md              # ✅ Custom documentation
```

---

## 🌐 Akses dari Device Lain (Same Network)

### Cara 1: Menggunakan IP Local

```bash
# 1. Cari IP address komputer
# Windows
ipconfig
# Cari: IPv4 Address (contoh: 192.168.1.100)

# Mac/Linux
ifconfig
# Cari: inet (contoh: 192.168.1.100)

# 2. Jalankan dengan host 0.0.0.0
set HOST=0.0.0.0
npm start

# 3. Akses dari device lain:
http://192.168.1.100:3000
```

---

## 📱 Testing di Mobile

### Menggunakan Chrome DevTools

1. Buka Chrome DevTools (F12)
2. Click icon "Toggle device toolbar" (Ctrl+Shift+M)
3. Pilih device (iPhone, iPad, Android, dll)
4. Test responsive design

### Menggunakan Real Device

1. Pastikan laptop & phone di WiFi yang sama
2. Jalankan dengan `HOST=0.0.0.0`
3. Akses dari phone: `http://[IP_LAPTOP]:3000`

---

## 🔄 Update Dependencies

```bash
# Cek outdated packages
npm outdated

# Update semua ke latest
npm update

# Update specific package
npm install react@latest react-dom@latest
```

---

## 🎯 Environment Variables

Buat file `.env` di root project:

```env
# Port custom
PORT=3001

# Disable auto browser open
BROWSER=none

# Enable source maps
GENERATE_SOURCEMAP=true
```

---

## 📊 Performance Tips

### 1. Production Build
```bash
npm run build
# Serve dengan static server
npx serve -s build
```

### 2. Analyze Bundle Size
```bash
npm install --save-dev source-map-explorer
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

### 3. Lighthouse Audit
- Buka Chrome DevTools
- Tab "Lighthouse"
- Generate report
- Follow recommendations

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts
```

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=build
```

### GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json
"homepage": "https://username.github.io/yearbook-app",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Create React App**: https://create-react-app.dev
- **CSS Modules**: https://github.com/css-modules/css-modules
- **MDN Web Docs**: https://developer.mozilla.org

---

## ✅ Checklist Sebelum Deploy

- [ ] `npm run build` berhasil tanpa error
- [ ] Test di berbagai browser (Chrome, Firefox, Safari)
- [ ] Test responsive di mobile & tablet
- [ ] Semua link & button berfungsi
- [ ] Tidak ada console errors
- [ ] Performance score > 90 (Lighthouse)
- [ ] Accessibility score > 90
- [ ] SEO optimized (meta tags, dll)

---

## 🆘 Butuh Bantuan?

### Official Resources
- React Discord: https://discord.gg/react
- Stack Overflow: Tag `reactjs`
- GitHub Issues: Create React App repo

### Common Commands Cheat Sheet
```bash
npm start          # Run development server
npm run build      # Build for production
npm test           # Run tests
npm install        # Install dependencies
npm update         # Update packages
npm cache clean    # Clear cache
```

---

**Selamat coding! 🎉**

Jika ada error atau pertanyaan, cek troubleshooting section di atas atau search error message di Google/Stack Overflow.
