# Quick Start Guide - SK Taman Muhibbah Portal

Panduan ringkas untuk setup dan jalankan projek dalam 5 minit.

---

## 🚀 Setup Pantas

### 1. Install Dependencies
```bash
npm install
```
⏱️ **Masa:** ~30 saat

---

### 2. Jalankan Development Server
```bash
npm run dev
```
✅ **Buka browser:** http://localhost:5173

⏱️ **Masa:** 5 saat

---

### 3. Build untuk Production
```bash
npm run build
```
✅ **Output:** Folder `dist/`

⏱️ **Masa:** ~3 saat

---

## 📂 Fail Penting

| Fail | Fungsi |
|------|--------|
| `src/App.jsx` | Main app component |
| `src/components/` | Semua komponen React |
| `src/data/sampleData.js` | Data contoh |
| `src/index.css` | Global styles |
| `tailwind.config.js` | Tailwind customization |

---

## 🎨 Customization Pantas

### Tukar Warna
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      royal: {
        purple: '#581c87',  // ← Tukar di sini
        gold: '#f59e0b',    // ← Tukar di sini
      }
    }
  }
}
```

### Tukar Data Sekolah
Edit `src/data/sampleData.js`:
```js
export const schoolInfo = {
  name: 'SK Taman Muhibbah',  // ← Edit
  code: 'JBA8028',              // ← Edit
  address: '...',               // ← Edit
  // ...
}
```

### Tambah Berita Baru
Dalam `src/data/sampleData.js`:
```js
export const news = [
  {
    id: 5,  // ← ID baru
    title: 'Tajuk Berita',
    excerpt: 'Ringkasan berita...',
    date: '2025-01-15',
    category: 'Pengumuman',
    image: 'https://...',
  },
  // ... berita lain
]
```

---

## 🔧 Troubleshooting

### Port 5173 sudah digunakan?
```bash
npm run dev -- --port 3000
```

### Build gagal?
```bash
# Delete node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Cache issue?
```bash
# Clear cache
rm -rf node_modules/.vite
npm run dev
```

---

## 📱 Test Responsive

1. Buka DevTools (F12)
2. Toggle Device Toolbar (Ctrl+Shift+M)
3. Test di:
   - iPhone 12 (390x844)
   - iPad (768x1024)
   - Desktop (1920x1080)

---

## ✅ Pre-Deployment Checklist

- [ ] Test semua navigasi berfungsi
- [ ] Test responsive di mobile
- [ ] Semua imej load dengan betul
- [ ] Borang hubungi berfungsi
- [ ] Galeri lightbox berfungsi
- [ ] Build tanpa error (`npm run build`)
- [ ] Review `README.md`
- [ ] Update `CHANGELOG.md`

---

## 🌐 Deploy Sekarang!

```bash
# 1. Commit ke Git
git add .
git commit -m "Ready for deployment"
git push

# 2. Deploy ke Cloudflare
# Ikut panduan dalam DEPLOYMENT.md
```

---

## 📚 Dokumentasi Lain

- `README.md` - Dokumentasi lengkap
- `DEPLOYMENT.md` - Panduan deployment
- `CHANGELOG.md` - Version history
- `PROJECT_SUMMARY.md` - Ringkasan projek

---

## 💡 Tips

1. **Development:** Guna `npm run dev` untuk hot reload
2. **Production:** Guna `npm run build` sebelum deploy
3. **Preview:** Guna `npm run preview` untuk test build
4. **VSCode:** Install Tailwind CSS IntelliSense extension

---

## 🎯 Next Steps

1. ✅ Setup projek → **5 minit**
2. ✅ Customize data → **10 minit**
3. ✅ Deploy → **5 minit**
4. 🔄 Fasa 2: Backend integration

---

**Total Setup Time: 20 minit** ⚡

**Happy Coding! 🚀**
