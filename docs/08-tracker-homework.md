# Recap — Tracker: Homework

> **Request date:** 2026-06-19
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Bangun kategori **Homework** di Tracker, dari 5 screenshot: empty state, overview,
task list, dan filters (kosong + terisi). (User menyebut homepage akan menyusul.)

## 2. 🐞 Perbaikan typo (PM mindset)

| Desain | Diperbaiki |
|--------|-----------|
| Subject **"Match"** | **Math** |
| Urgency **"Hight"** | **High** |

## 3. Adaptasi & Yang Dibangun

Demo switcher dipakai untuk **empty vs filled**.

| Layar | Route / Komponen |
|-------|------------------|
| **Empty state** | `/app/tracker/homework` saat demo = Empty — ilustrasi buku (SVG) + "Add Homework" |
| **Overview** | `/app/tracker/homework` saat Filled — Today cards, **Monthly progress ring** (SVG, 69%), Status grid (4 tile dgn jumlah task) |
| **Task list** | `/app/tracker/homework/tasks` — bulan berjalan, date strip, tab (All/To-do/In progress/Completed), "{n} Tasks" + filter, kartu task (checkbox toggle, prioritas, status) |
| **Filters** | Modal `HomeworkFiltersModal` — Subject + Urgency, Reset, Show result (disabled sampai ada pilihan) |
| **Add homework** | Modal `AddHomeworkModal` (form **inferred**, tak ada di desain) — title, subject, urgency, status, due date |

## 4. File Baru

```
src/
├── data/homework.js                                  # subjects, urgency, tasks, status meta, progress
├── pages/HomeworkTrackerPage.jsx                      # overview + empty (book SVG)
├── pages/HomeworkTasksPage.jsx                        # list + tabs + filters + add
└── components/app/tracker/
    ├── ProgressRing.jsx                               # cincin progress SVG
    ├── HomeworkFiltersModal.jsx
    └── AddHomeworkModal.jsx
```
`App.jsx`: route `tracker/homework` & `tracker/homework/tasks`. `TrackerPage` kini route
by slug (meal & homework punya halaman; sisanya placeholder).

## 5. Interaksi (fungsional)

- **Tab status** + **Filter modal** (subject & urgency) saling dikombinasikan → list ter-update; badge angka di tombol filter menunjukkan jumlah filter aktif.
- **Checkbox** task toggle completed ↔ todo (judul dicoret saat selesai).
- **Add homework** menambah task ke list lokal (muncul paling atas).
- Empty/Filled mengikuti demo switcher (filled = 10 task; counts 3/3/3/1).

## 6. Verifikasi (browser)

- Overview ✅ (Today, ring 69%, status counts)
- Task list ✅ ("10 Tasks", kartu lengkap)
- Filters ✅ pilih English + High → **3 Tasks** (Colors, Number, Story reading)
- Empty state ✅ (book illustration + Add Homework)
- `npm run build` ✅ (73 modul)

## 7. Catatan / Next Steps

1. Form **Add homework** masih inferred — konfirmasi field bila perlu.
2. State homework masih lokal per-halaman (overview & list belum berbagi data). Menguatkan kebutuhan **store global**.
3. Date strip & tab belum benar-benar memfilter per tanggal (statis ke dataset).
4. Kategori tracker lain (Pumping, Sleep, Growth, dst) masih placeholder.
5. Homepage menyusul (sesuai info user).
