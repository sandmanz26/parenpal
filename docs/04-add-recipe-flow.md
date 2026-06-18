# Recap — Add Meal Plan Flow (Add a Recipe)

> **Request date:** 2026-06-18
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Bangun state/flow saat **menambah meal plan** dan **mencari resep yang ada**, dari 4 screenshot mobile:
1. Bottom sheet **"Add a recipe"** (Choose from list / Create new).
2. Layar **search** (Recent search + Search by ingredients).
3. Layar **detail resep + Schedule** (date, meal type, kids, reminder, Save).
4. Layar **Select Date** (kalender).

## 2. Adaptasi Mobile → Web (PM mindset)

- 4 layar mobile yang berurutan → **1 modal multi-step** di web (lebih natural untuk web,
  tidak perlu pindah halaman). Mobile = bottom sheet, desktop = centered dialog (responsif).
- Dibuat **benar-benar fungsional**, bukan UI statis: hasil Save langsung mengisi slot meal
  di halaman Meal Planner (state lokal). Ini membuktikan flow end-to-end.
- Kalender dibuat **custom** (komponen sendiri) sesuai desain "Select Date", bukan native input —
  menampilkan 2 bulan dari bulan berjalan, tanggal lampau dinonaktifkan.

## 3. Steps di dalam modal

| Step | Isi |
|------|-----|
| `choose` | "Add a recipe" → 2 tombol (Choose from list / Create new) |
| `search` | Search bar + filter, Recent search, Search by ingredients (chips). Mengetik / pilih ingredient → daftar hasil terfilter |
| `create` | Form sederhana buat resep baru (nama) → lanjut ke schedule |
| `schedule` | Header resep (emoji, tags, prep/cook/servings) + Schedule (date, meal type), Choose kids, Remind me. **Save** disabled sampai resep + tanggal + meal type lengkap |
| `date` | Kalender custom, **Select** disabled sampai tanggal dipilih |

## 4. File Baru

```
src/
├── data/recipes.js                              # library, recent, ingredients, meal types, kids, reminders
└── components/app/
    ├── Modal.jsx                                # shell modal reusable (bottom-sheet/centered, Esc, scroll-lock)
    └── mealplanner/
        ├── AddRecipeModal.jsx                   # modal multi-step
        └── Calendar.jsx                         # kalender 2 bulan + formatDateKey()
```

`MealPlannerPage.jsx` di-update: trigger modal dari tombol **Add** (slot kosong), **Change**
(slot terisi), dan **+** di header. Hasil Save disimpan ke state lokal (`overrides`) dan
di-reset saat demo-state di-toggle.

## 5. Detail Teknis

- **Search**: filter `recipeLibrary` berdasarkan judul (query) DAN tag (ingredient) — kombinasi.
- **Meal type prefill**: membuka modal dari slot Breakfast otomatis memilih "Breakfast".
- **Validasi**: Save aktif jika `recipe && date && mealType`; Select aktif jika tanggal dipilih.
- **Kids & Reminder**: `SelectField` collapsible multi-select (chips) — meniru dropdown mobile.
- **Modal**: tutup via overlay click / tombol ✕ / tombol **Escape**, body scroll dikunci saat terbuka.

## 6. Verifikasi (end-to-end di browser)

Add (breakfast) → Choose from list → search "soup" → pilih *Chicken asian ramen noodle soup*
→ Schedule → Choose date → pilih **20 Jun 2026** → Select → **Save** → slot Breakfast terisi
"Chicken asia… · 25 mins · 2 servings" dengan tombol **Change**. ✅
`npm run build` ✅ (62 modul).

## 7. Catatan / Next Steps

1. **Recent search belum dinamis** (statis) — idealnya tersimpan dari pencarian nyata.
2. Tombol **filter** (sliders) di search belum berfungsi.
3. **Snack** belum punya slot di Meal Planner (hanya Breakfast/Lunch/Dinner) — kalau dipilih, save tidak menampilkan slot. Perlu keputusan: tambah slot Snack atau pisahkan.
4. Jadwal **belum date-aware** — semua tersimpan ke "Today's plan", belum per tanggal yang dipilih.
5. Foto resep masih emoji+gradient.
