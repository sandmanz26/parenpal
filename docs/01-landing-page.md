# Recap — Landing Page (Homepage)

> **Request date:** 2026-06-18
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Membuat website parenting app (versi web dari mobile app) dengan React + Tailwind,
**frontend saja, tanpa backend**. Warna & layout mengikuti screenshot referensi.
Mulai dari **homepage** terlebih dahulu.

## 2. Keputusan Produk (PM notes)

| # | Keputusan | Alasan |
|---|-----------|--------|
| 1 | Screenshot referensi diperlakukan sebagai **landing/marketing page**, bukan dashboard app | Konten di dalam mockup HP (Jonathan, Growth, Activities) adalah **produk**-nya; halaman luarnya adalah landing |
| 2 | Adaptasi mobile→web: hero **2 kolom** (teks kiri, mockup kanan) + section marketing tambahan | Layar lebar butuh konten lebih agar tidak kosong; pola standar SaaS landing |
| 3 | Brand placeholder: **"Nura"** | Pendek, lembut, cocok parenting. Mudah diganti |
| 4 | Mockup HP me-render ulang dashboard app | Pengunjung langsung melihat produk aslinya |

## 3. Yang Dibangun

- **Navbar** — sticky, blur, responsif (hamburger di mobile)
- **Hero** — badge trust, headline, subcopy, CTA ganda, trust points, mockup HP
- **PhoneMockup** — replika dashboard: profil anak, progress bar, kartu aktivitas
  (Breakfast/Slide), Growth overview (Weight/Height/Head circ.), teaser Activities
- **Features** — 6 fitur (Growth tracking, Milestone, Activities, Tips, Reminders, Privacy)
- **HowItWorks** — 3 langkah
- **CTA** — banner ajakan daftar
- **Footer** — link grup + copyright

## 4. Tech Stack

| Layer | Pilihan | Catatan |
|-------|---------|---------|
| Framework | React 18 + Vite | Dev cepat, build ringan |
| Styling | Tailwind CSS v4 | Config via `@theme` di `src/index.css` |
| Routing | react-router-dom (terpasang) | Disiapkan untuk halaman berikutnya |
| Icons | Inline SVG (`src/components/icons.jsx`) | Tanpa dependency icon library |
| Font | Plus Jakarta Sans | Geometric, ramah, cocok produk konsumer |

## 5. Design Tokens (palet dari screenshot)

| Token | Hex | Pemakaian |
|-------|-----|-----------|
| `brand-600` | `#5b3fd9` | Primary / tombol / aksen |
| `ink` | `#2b2a4c` | Heading |
| `ink-soft` | `#4b4a6a` | Body text |
| `lavender-50` | `#f6f4fd` | Background halaman |
| `lavender-100/200` | `#efebfb` / `#e6e0f8` | Surface & border lembut |
| `grow-500/600` | `#3fae6b` / `#2f9457` | Aksen growth (badge hijau) |

## 6. Struktur File

```
src/
├── App.jsx                 # Komposisi section landing
├── main.jsx                # Entry React
├── index.css               # Tailwind + design tokens (@theme)
└── components/
    ├── icons.jsx           # Set ikon SVG
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── PhoneMockup.jsx
    ├── Features.jsx
    ├── HowItWorks.jsx
    ├── CTA.jsx
    └── Footer.jsx
```

## 7. Verifikasi

- `npm run build` ✅ sukses (tanpa error)
- Screenshot desktop ✅ cocok dengan referensi
- Screenshot mobile (375px) ✅ responsif, hamburger menu berfungsi

## 8. Saran / Next Steps

1. **Ganti emoji** (👦🥗🛝) dengan ilustrasi/asset asli untuk look lebih premium.
2. **Halaman App/Dashboard** — bangun produk aslinya (saat ini baru jadi mockup statis).
3. **Konten asli** untuk angka "12,000+ parents", harga, dsb (saat ini placeholder).
4. **Aksesibilitas** — audit kontras & focus state sebelum produksi.
5. **i18n** — kalau target pasar Indonesia, siapkan terjemahan ID.
