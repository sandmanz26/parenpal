# Recap — Demo State Switcher + Empty States + Meal Planner

> **Request date:** 2026-06-18
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

1. **Floating switcher** untuk berganti state app — salah satunya **empty state**
   (data saat ini = kondisi terisi, butuh varian kosong).
2. Bangun halaman **Meal Planner** (dari screenshot mobile).

## 2. Pendekatan (PM mindset)

- Empty state dibuat **global**: satu switcher mempengaruhi seluruh app (dashboard +
  meal planner), bukan per-halaman → lewat **React Context** (`DemoStateContext`).
- State **dipersist ke `localStorage`** (`nura:demo-state`) supaya pilihan bertahan saat reload.
- Arsitektur dibuat **extensible**: menambah state baru cukup di array `STATES` + data variant.

## 3. Yang Dibangun

### a. Demo State Switcher
- `src/context/DemoStateContext.jsx` — provider + hook `useDemoState()` (`state`, `setState`, `isEmpty`).
- `src/components/app/FloatingSwitcher.jsx` — FAB mengambang kanan-bawah, bisa di-collapse,
  segmented control **Filled / Empty**. Diposisikan di atas bottom-nav mobile agar tidak menumpuk.
- Dipasang di `AppLayout` → tampil di semua halaman app.

### b. Empty States
- `src/components/app/EmptyState.jsx` — komponen reusable (emoji + judul + body + CTA, ukuran `sm`/`md`).
- Dashboard kini punya empty state di tiap bagian:
  | Section | Empty |
  |---------|-------|
  | Header | progress 0%, "No activities planned for today yet." |
  | Upcoming activities | "No activities yet" + Add activity |
  | Health overview | "No measurements yet" + Add measurement |
  | Sleep / Meal / Milestones / Tip | empty kecil + CTA masing-masing |

### c. Meal Planner (`/app/meal-planner`)
Adaptasi dari mobile → web:
| Mobile | Web |
|--------|-----|
| Date strip 7 hari | Row day-pill (Sun–Sat) |
| Suggestions (foto) | Kartu horizontal: gradient + emoji (belum ada asset foto) |
| Slot Breakfast/Lunch/Dinner 1 kolom | **Grid 3 kolom** (`lg:grid-cols-3`) |
| "No breakfast added" empty | Sama, mengikuti state Empty; state Filled menampilkan resep |

- Data: `src/data/mealPlanner.js` (`weekDays`, `suggestions`, `getMeals(state)`).

## 4. Refactor

- Widget dashboard diubah jadi **prop-driven** (presentational) — data diambil sekali di
  `DashboardPage` via `getDashboard(state)` lalu diteruskan sebagai props. Lebih bersih & testable.
- `src/data/dashboard.js` kini mengekspor varian `filled` & `empty` + `getDashboard(state)`.

## 5. Verifikasi

- `npm run build` ✅ (58 modul)
- Meal Planner (filled) ✅ day-pills, suggestions, today's plan terisi
- Dashboard (empty) ✅ semua section menampilkan empty state + CTA
- Switcher ✅ toggle bekerja, persist via localStorage

## 6. Catatan / Next Steps

1. ⚠️ **Switcher ini alat demo/QA**, bukan fitur produksi. Saat backend siap, ganti dengan
   data nyata & sembunyikan switcher (atau batasi ke env non-produksi).
2. Suggestions & resep memakai emoji+gradient — ganti dengan **foto asli** nanti.
3. Slot meal & tombol Add/Change belum interaktif (belum ada state simpan resep).
4. Day-pill belum mengubah data per tanggal (statis ke "today").
