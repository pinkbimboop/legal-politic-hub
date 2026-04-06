# ⚖️ Legal-Politic Hub

> Platform Literasi Hukum & Politik Digital — Skripsi R&D PPKn

Platform literasi digital interaktif berbasis React untuk pembelajaran Pendidikan Kewarganegaraan (PPKn), mencakup materi Hukum Tata Negara, Konstitusi, Mahkamah Konstitusi, dan Dinamika Politik Indonesia.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm run dev
```

### 3. Buka di browser
```
http://localhost:5173
```

---

## 🔐 Login Demo

| Username | Password | Role          |
|----------|----------|---------------|
| `admin`  | `admin`  | Administrator |
| `user`   | `user`   | Mahasiswa     |

---

## 📁 Struktur Folder

```
legal-politic-hub/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx      # Wrapper layout utama
│   │   │   ├── Sidebar.jsx        # Sidebar desktop + Bottom nav mobile
│   │   │   ├── Topbar.jsx         # Header dengan search & theme toggle
│   │   │   └── ProtectedRoute.jsx # Auth guard
│   │   └── ui/
│   │       └── index.jsx          # Reusable components (Badge, Card, Modal, dll)
│   ├── context/
│   │   ├── AuthContext.jsx        # Mock auth + localStorage
│   │   └── ThemeContext.jsx       # Theme & reading preferences
│   ├── data/
│   │   └── mockData.js            # Mock data PPKn (materi, penulis, dll)
│   ├── pages/
│   │   ├── LoginPage.jsx          # Halaman login
│   │   ├── HomePage.jsx           # Beranda (lanjutkan baca, rekomendasi, penulis)
│   │   ├── EksplorasisPage.jsx    # Lab Konstitusi (grid + filter)
│   │   ├── PustakaPage.jsx        # Pustaka Saya (in-progress, selesai, tersimpan)
│   │   └── PengaturanPage.jsx     # Settings (akun, preferensi membaca, notifikasi)
│   ├── App.jsx                    # Root routing
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles + Tailwind + Theme vars
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json                    # SPA routing untuk Vercel
└── package.json
```

---

## 🎨 Fitur Utama

### ✅ Autentikasi (Mock)
- Login dengan `admin/admin` atau `user/user`
- Session tersimpan di `localStorage` (tidak logout saat refresh)
- Protected routes — redirect ke `/login` jika belum login

### ✅ Layout Responsif
- **Desktop**: Sidebar kiri fixed (264px) + konten
- **Mobile**: Bottom navigation bar dengan safe area
- Topbar sticky dengan greeting, search, notifikasi, toggle tema

### ✅ Halaman Beranda
- Stats card (materi dibaca, waktu belajar, tersimpan, selesai)
- "Lanjutkan Membaca" dengan progress ring animasi
- Horizontal scroll carousel materi rekomendasi
- Deretan avatar pakar/dosen
- Daftar materi populer (list view)

### ✅ Lab Konstitusi (Eksplorasi)
- Filter kategori: HTN, Konstitusi, MK, Politik Hukum, Legislasi, HAM
- Toggle view: Grid | List
- Search realtime
- Modal detail materi

### ✅ Pustaka Saya
- Tab: Sedang Dibaca / Selesai / Tersimpan
- Progress bar per materi

### ✅ Pengaturan
- **Tab Akun**: Profil user, info akun, logout
- **Tab Preferensi Membaca**:
  - 4 tema: Light, Dark, Sepia, Navy (diterapkan secara real-time)
  - Slider ukuran teks (12px–24px) + tombol A-/A+
  - Pemilihan font: Sans-serif / Serif
  - Preview teks langsung
  - Tombol reset ke bawaan
- **Tab Notifikasi**: Toggle switch animasi

### ✅ Animasi (Framer Motion)
- Page transition smooth saat pindah halaman
- Hover card (terangkat + scale)
- Modal masuk dari bawah (spring physics)
- Sidebar indicator dengan `layoutId`
- Notifikasi dropdown dengan scale + opacity
- Progress bar animated on load

---

## 🌐 Deploy ke Vercel

```bash
# 1. Build
npm run build

# 2. Push ke GitHub, lalu import di vercel.com
# vercel.json sudah dikonfigurasi untuk SPA routing
```

Atau langsung via CLI:
```bash
npm i -g vercel
vercel
```

---

## 🛠️ Tech Stack

| Library         | Versi   | Kegunaan                        |
|-----------------|---------|---------------------------------|
| React           | ^18.2   | UI framework                    |
| Vite            | ^5.2    | Build tool                      |
| Tailwind CSS    | ^3.4    | Utility-first styling           |
| Framer Motion   | ^11.0   | Animasi & transisi              |
| Lucide React    | ^0.383  | Icon library                    |
| React Router    | ^6.22   | Client-side routing (SPA)       |

---

## 📝 Catatan Pengembangan

- Semua data adalah **mock data** (tidak terhubung backend)
- Tema **Sepia** dan **Navy** bekerja dengan CSS class injection ke `<html>`
- `ThemeContext` menyimpan preferensi ke `localStorage` otomatis
- Komponen UI di `src/components/ui/index.jsx` bersifat reusable dan mudah dikembangkan

---

*Dibuat untuk keperluan Skripsi R&D Pendidikan Kewarganegaraan (PPKn)*
