# Recap — Tracker Hub & Meal Tracker (Add Meal into Tracker)

> **Request date:** 2026-06-18
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Fitur **Tracker**: hub kategori → **Meal** tracker (empty state) → **Add Meal** →
pilih tipe (Bottle/Breast/Meal) → form (contoh: Bottle) → Save masuk ke tracker.

## 2. Yang Dibangun

### a. Tracker hub (`/app/tracker`)
Grid 9 kategori (Meal, Homework, Pumping, Activities, Sleep, Growth, Medication,
Vaccine, Custom). Web: grid **2 → 4 kolom**. Hanya **Meal** yang aktif; lainnya →
placeholder "coming soon" (`/app/tracker/:slug`).

### b. Meal tracker (`/app/tracker/meal`)
- Header: back, "Meal", tombol **+**, avatar anak.
- Date strip Sun–Sat (bisa dipilih; entri di-keyed per hari).
- **Empty state**: ilustrasi piring+hati (SVG custom) + teks + tombol **Add Meal**.
- **Filled**: daftar entry + tombol "Add another meal".

### c. Add Meal modal
- Step **type**: "Select type of meal" → Bottle / Breast / Meal.
- Step **form**: digerakkan **deklaratif** dari config tiap tipe (`mealEntryTypes`):
  - **Time of feeding**: field date (→ kalender) + Add time (→ TimeWheel).
  - **Field spesifik tipe** (mis. Bottle: Type* = Breast milk/Formula, How much* = ml).
  - **Notes** (optional).
  - **Save** disabled sampai semua field `required` terisi.
- Reuse `Modal`, `Calendar`, `TimeWheel` dari fitur Meal Planner.

> Hanya **Bottle** yang ada di desain. **Breast** & **Meal** memakai field inferred
> (Breast: side + durasi; Meal: makanan + porsi) dengan struktur sama — gampang diubah.

## 3. File Baru / Diubah

```
src/
├── data/tracker.js                                  # kategori + mealEntryTypes (config form)
├── pages/TrackerPage.jsx                            # hub
├── pages/MealTrackerPage.jsx                        # meal tracker + plate SVG + list
└── components/app/tracker/AddMealTrackerModal.jsx   # type→form→date→time
```
`App.jsx`: route `tracker` (hub), `tracker/meal`, `tracker/:slug` (placeholder).

## 4. Detail Teknis

- **Form deklaratif**: `mealEntryTypes[].fields` = array spec `{name,label,required,kind,options,unit}`.
  Renderer satu loop → select / number / text. Validasi `required` otomatis.
- **Entry tersimpan** di state lokal `entriesByDay[hari]`; detail dirangkai dari nilai field
  (mis. "Formula · 120 ml"). Empty state otomatis tampil saat hari terpilih kosong.
- Dropdown custom kecil untuk field select.

## 5. Verifikasi (end-to-end di browser)

Tracker hub → Meal → empty state → **Add Meal** → **Bottle** → Type *Formula*,
amount **120** → **Save** → entry "Bottle · Formula · 120 ml" muncul di list. ✅
`npm run build` ✅ (67 modul).

## 6. Catatan / Next Steps

1. Entri tracker masih **state lokal per halaman** (hilang saat pindah) — perlu store global + persist.
2. **Demo switcher belum mempengaruhi tracker** (entri selalu mulai kosong). Bisa ditambah varian filled.
3. Form **Breast/Meal** masih inferred — konfirmasi field yang diinginkan.
4. Kategori lain (Homework, Sleep, dst) masih placeholder.
5. Time picker default 8:00 AM; jika tak diisi, entry menampilkan "—".
