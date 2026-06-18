# Recap — Meal Flow Lanjutan: Choose Kids, Time Reminder & Success

> **Request date:** 2026-06-18
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Lanjutan flow create meal — 4 layar:
1. Schedule meal terisi (date + meal type terpilih) — sudah ada, dilengkapi.
2. **Choose kids to track** — sheet daftar anak + checkbox + Apply.
3. **Remind me at these time** — sheet **time wheel picker** + Apply.
4. **Success** — checkmark hijau + "Go to planner" / "Discover more recipes".

## 2. Yang Dibangun

Ditambahkan sebagai **sub-step** di dalam `AddRecipeModal` (lanjutan dari step `schedule`):

| Step | Detail |
|------|--------|
| `kids` | Daftar `trackableKids` (Jonathan, Kathy, Emily) dengan avatar + umur + checkbox. **Apply** disabled sampai ≥1 anak dipilih. |
| `time` | `TimeWheel` (komponen baru) — wheel 3 kolom jam/menit/AM-PM ala iOS, default **8:00 PM**, highlight di tengah. **Apply** menyimpan waktu. |
| `success` | Checkmark hijau + sparkles, pesan sukses, **Go to planner** (tutup modal) & **Discover more recipes** (reset → kembali ke search). |

Field `Add kids` & `Add time` di step schedule sekarang **membuka sub-sheet** ini
(menggantikan dropdown chip inline sebelumnya) dan menampilkan ringkasan pilihan.

## 3. Komponen / Perubahan

| File | Perubahan |
|------|-----------|
| `components/app/mealplanner/TimeWheel.jsx` | **Baru** — wheel picker (scroll-snap, center = selected) + `formatTime()` |
| `components/app/mealplanner/AddRecipeModal.jsx` | Tambah step `kids`, `time`, `success`; field schedule jadi pembuka sub-sheet; Save → success |
| `data/recipes.js` | `trackableKids` jadi 3 anak (+ `age`); hapus `reminderTimes` statis |
| `index.css` | Utility `scrollbar-hide` untuk wheel |

## 4. Detail Teknis (TimeWheel)

- Tiap kolom = container scroll `snap-y` dengan spacer atas/bawah 2 baris agar item pertama/terakhir bisa center.
- Item tinggi 44px; baris terpilih = `round(scrollTop / 44)`. Klik item → smooth-scroll ke center.
- Highlight band putih absolut di tengah; angka non-terpilih diredupkan.

## 5. Verifikasi (end-to-end di browser)

Add → Choose from list → search "ramen" → pilih resep → **Add kids** (centang Jonathan, Apply)
→ **Add time** (8:00 PM, Apply) → Choose date (22 Jun 2026) → **Save** → **Success screen**
→ **Go to planner** → modal tutup, slot Breakfast terisi. ✅
`npm run build` ✅ (63 modul).

## 6. Catatan / Next Steps (masih open, dibahas nanti)

1. Slot **Snack** belum ada di Meal Planner.
2. Jadwal **belum date-aware** & **kids/reminder belum disimpan/ditampilkan** di planner —
   butuh model data plan yang proper (terkait state global anak).
3. "Discover more recipes" reset ke search (sengaja), bukan ke layar suggestions terpisah.
