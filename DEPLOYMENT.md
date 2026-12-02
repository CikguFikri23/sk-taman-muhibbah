# Panduan Deployment - SK Taman Muhibbah Portal

Panduan lengkap untuk deploy portal ke Cloudflare Pages.

---

## Prasyarat

1. Akaun GitHub (dengan repositori private)
2. Akaun Cloudflare (percuma)
3. Kod sumber projek telah di-commit ke GitHub

---

## Langkah 1: Sediakan Repositori GitHub

```bash
# Initialize Git (jika belum)
git init

# Tambah remote origin
git remote add origin https://github.com/[username]/sk-taman-muhibbah.git

# Tambah semua fail
git add .

# Commit pertama
git commit -m "Initial commit: SK Taman Muhibbah Portal v1.0"

# Push ke GitHub
git push -u origin main
```

**PENTING:** Pastikan repositori adalah **PRIVATE**.

---

## Langkah 2: Deploy ke Cloudflare Pages

### Melalui Dashboard (Disyorkan untuk pemula):

1. **Log masuk ke Cloudflare**
   - Pergi ke https://dash.cloudflare.com
   - Log masuk atau daftar akaun baru (percuma)

2. **Buat Projek Pages**
   - Di sidebar, klik **Pages**
   - Klik butang **Create a project**
   - Pilih **Connect to Git**

3. **Sambung ke GitHub**
   - Klik **GitHub** dan beri akses ke repositori
   - Pilih repositori `sk-taman-muhibbah`
   - Klik **Begin setup**

4. **Konfigurasi Build**
   - **Project name:** `sk-taman-muhibbah`
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (default)
   - **Environment variables:** _(kosongkan buat masa ini)_

5. **Deploy**
   - Klik **Save and Deploy**
   - Tunggu proses build selesai (~2-3 minit)
   - Portal anda kini live di `https://sk-taman-muhibbah.pages.dev`

---

## Langkah 3: Setup Domain Tersuai (Optional)

Jika anda mempunyai domain sendiri (contoh: `www.sktamanmuhibbah.edu.my`):

1. Di Cloudflare Pages, pergi ke **Custom domains**
2. Klik **Set up a custom domain**
3. Masukkan domain anda
4. Ikut arahan untuk update DNS records
5. Tunggu propagation (~24 jam)

---

## Langkah 4: Automatic Deployments

Setiap kali anda push ke branch `main`, Cloudflare akan auto-deploy:

```bash
# Buat perubahan pada kod
git add .
git commit -m "Update: Tambah berita terbaru"
git push origin main

# Cloudflare akan auto-build dan deploy
```

---

## Troubleshooting

### Build Gagal

Jika build gagal, periksa:
1. Node version (pastikan 18+)
2. Dependencies lengkap (`package.json`)
3. Tiada syntax error dalam kod

### Preview tidak muncul

1. Clear cache browser
2. Periksa Console browser untuk errors
3. Pastikan build berjaya (check Cloudflare logs)

### Imej tidak muncul

1. Periksa URL imej dalam `sampleData.js`
2. Pastikan public folder di-commit ke Git
3. Check browser Console untuk 404 errors

---

## Environment Variables (Fasa Seterusnya)

Apabila integrasi Supabase siap, tambah Environment Variables:

1. Di Cloudflare Pages > **Settings** > **Environment variables**
2. Tambah:
   - `VITE_SUPABASE_URL` = `[your_supabase_url]`
   - `VITE_SUPABASE_ANON_KEY` = `[your_anon_key]`
3. Trigger rebuild manual

---

## Monitoring & Analytics

Cloudflare Pages menyediakan:
- **Analytics:** Lihat statistik traffic
- **Logs:** Semak build logs
- **Custom domains:** Setup domain tersuai
- **Preview deployments:** Test sebelum production

---

## Rollback ke Versi Lama

Jika ada masalah dengan deployment terbaru:

1. Pergi ke Cloudflare Pages > **Deployments**
2. Pilih deployment yang stabil
3. Klik **...** > **Rollback to this deployment**

---

## Security Checklist

- [x] Repositori GitHub adalah private
- [x] Tiada API keys dalam kod
- [x] `.env` dalam `.gitignore`
- [x] Environment variables setup betul
- [x] HTTPS enabled (automatic di Cloudflare)

---

## Sokongan

Jika menghadapi masalah:

1. **Cloudflare Docs:** https://developers.cloudflare.com/pages
2. **Cloudflare Community:** https://community.cloudflare.com
3. **GitHub Issues:** Buat issue di repositori

---

**Tahniah! Portal SK Taman Muhibbah kini live! 🎉**
