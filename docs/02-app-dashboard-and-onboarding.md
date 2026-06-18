# Recap — App Dashboard & Add Kid Onboarding

> **Request date:** 2026-06-18
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Adaptasi 2 layar mobile ke versi web:

1. **Add kid profile** (form onboarding — state kosong & terisi)
2. **Home dashboard** (lengkap dengan bottom navigation)

User menekankan: pakai **product mindset** — kalau ada yang salah/lebih baik, beri tahu.

## 2. 🔍 Temuan & Perbaikan (PM mindset)

Beberapa hal di desain mobile yang saya nilai keliru dan **saya perbaiki**:

| # | Masalah di screenshot | Perbaikan |
|---|------------------------|-----------|
| 1 | **"103 kg" untuk Height** (mustahil) | Diperbaiki ke **"103 cm"** |
| 2 | Section **Sleep/Meal/Milestones/Tip of the day** semua isinya placeholder sama ("80ml Bottle · 120 kcal Meals · 2hrs ago") | Tiap section diisi konten **sesuai konteks**: Milestones = daftar milestone; Tip = tip parenting asli |
| 3 | Inkonsistensi "Growth overview" (Head circ.) vs "Health overview" (Step) antar screenshot | Pakai versi terbaru: **Health overview + Step** |

> Catatan terdokumentasi juga sebagai komentar di `src/data/dashboard.js`.

## 3. 🔄 Adaptasi Mobile → Web

| Elemen mobile | Versi web |
|---------------|-----------|
| Bottom tab bar (Home/Tracker/Meal Planner/Parenting/Premium) | **Sidebar kiri** (desktop) + tetap **bottom nav** di layar kecil (`< lg`) |
| Dashboard 1 kolom scroll | **Multi-kolom grid** (Health overview 3 tile sejajar; Sleep/Meal/Milestones/Tip jadi grid 2 kolom) |
| Form full-screen | Form **terpusat (max-w-xl)** sebagai focused flow tanpa sidebar |
| Profile header di atas konten | Tetap sebagai **header card** di dashboard |

## 4. Yang Dibangun

**Routing** (react-router-dom):

| Path | Halaman |
|------|---------|
| `/` | Landing page |
| `/app` | Dashboard (Home) |
| `/app/add-kid` | Add kid profile (focused, tanpa sidebar) |
| `/app/tracker`, `/meal-planner`, `/parenting`, `/premium` | Placeholder "coming soon" |

**Komponen baru:**

```
src/
├── pages/
│   ├── DashboardPage.jsx
│   ├── AddKidPage.jsx
│   └── PlaceholderPage.jsx
├── data/
│   └── dashboard.js            # mock data terpusat
└── components/app/
    ├── AppLayout.jsx           # sidebar + bottom nav + <Outlet>
    ├── Sidebar.jsx             # nav desktop + Premium upsell
    └── dashboard/
        ├── DashboardHeader.jsx # profil anak + progress + notif
        ├── ActivityStrip.jsx   # kartu aktivitas horizontal
        ├── HealthOverview.jsx  # 3 stat tile
        └── SectionCard.jsx     # wrapper + MetricRow (reusable)
```

**Interaksi:**
- Form `Add kid` punya state + validasi: tombol **Next disabled** sampai nama, sex, & birthday terisi (meniru mobile). Avatar emoji berubah sesuai pilihan sex.
- Date picker membatasi tanggal maksimal = hari ini (tidak bisa pilih masa depan).
- Nav aktif ditandai (`NavLink` active state).

## 5. Restrukturisasi

Komponen landing dipindah ke `src/components/landing/`, app ke `src/components/app/`,
dan komposisi halaman dipindah ke `src/pages/`. Tujuan: pemisahan domain yang jelas
seiring app bertambah besar.

## 6. Verifikasi

- `npm run build` ✅ sukses (53 modul)
- Dashboard desktop ✅ (sidebar, header, activity, health overview cm)
- Konten section ✅ (Sleep/Meal/Milestones/Tip terisi benar, bukan placeholder)
- Add kid form ✅ (layout & validasi)

## 7. Saran / Next Steps

1. **State global anak** — saat ini data mock statis. Perlu store (Context/Zustand) agar
   "Add kid" benar-benar menambah & dashboard bisa ganti anak aktif.
2. **Multi-anak switcher** di header/sidebar.
3. **Halaman Tracker & Meal Planner** (saat ini placeholder).
4. **Modal "Add" log** untuk Sleep/Meal/Milestones (tombol Add belum berfungsi).
5. **Ganti emoji** dengan ilustrasi/foto asli.
