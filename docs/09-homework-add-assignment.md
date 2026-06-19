# Recap — Homework: Add Assignment Flow

> **Request date:** 2026-06-19
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Screen tambahan untuk Homework: flow **Add assignment** sebenarnya (menggantikan form
inferred di [[08]]). Termasuk: Choose kids (radio), Add assignment form, Select subject
sheet (+ Create new subject), Success screen.

## 2. Analisa & Penyesuaian (PM mindset)

- "Choose kids to track" di sini **single-select (radio)** — beda dari Meal Planner yang **multi (checkbox)**. Dihormati sesuai konteks masing-masing.
- 🐞 Typo "Hight" → **High** lagi.
- Subject sheet desain menulis "Physical Education", filter menulis "Physical" → dipakai **satu sumber** (`subjects` di `data/homework.js`) agar konsisten.
- "Create new subject" diimplementasikan: input inline → menambah subject ke daftar & langsung terpilih.

## 3. Yang Dibangun (`AddHomeworkModal` di-rewrite)

Multi-step dalam satu modal:

| Step | Isi |
|------|-----|
| `form` | Assignment details (Title*, Description), Subject (→ sheet), Due date (→ kalender), Remind me (→ TimeWheel), Priority (Low/Medium/High), Choose kid (→ sheet). Save disabled sampai Title terisi |
| `subject` | Radio list subject + icon, **Create new subject** (inline), Apply |
| `date` | Kalender (reuse) |
| `time` | TimeWheel (reuse) |
| `kids` | Radio single-select (Jonathan/Kathy/Emily), Apply |
| `success` | ✓ "Success! The homework assignment has been added…" + "Go to homework" / "Add another assignment" |

Tersimpan ke list lokal di Homework Tasks page (muncul paling atas).

## 4. Verifikasi
`npm run build` ✅. Flow type→form→subject/date/time/kids→Save→success berjalan
(diuji bersama fitur Homework [[08]]).

## 5. Next
- Field tetap selaras dgn desain; "Go to homework" menutup modal (task tampil di list).
- Masih perlu store global agar data lintas halaman konsisten.
