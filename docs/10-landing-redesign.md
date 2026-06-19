# Recap — Landing Page Redesign (full) + Rebrand → Parenthink

> **Request date:** 2026-06-20
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan

Update landing page yang ada ke **desain full** yang baru (1 gambar utuh).

## 2. Perubahan Utama

### Rebrand: "Nura" → **"Parenthink"**
Diterapkan di Navbar, Footer, Sidebar app, `<title>`, dan meta description (satu identitas produk).

### Struktur landing baru
| Section | Komponen | Catatan |
|---------|----------|---------|
| Navbar | `Navbar` | Brand Parenthink; nav: Key feature, How it works?, Download; "Log in" + **Start Free Trial** |
| Hero | `Hero` | Headline + subcopy + Get Started + phone mockup (disederhanakan, badge/trust dihapus) |
| Companion | `CompanionSection` | "The ultimate parenting companion" + 4 ikon-fitur + Explore Features |
| Key features | `KeyFeatures` | 3 section selang-seling (Dashboard, Meal Planner +checklist, Tracker) dgn **mini phone mockup** |
| FAQ | `FAQ` | Accordion 5 pertanyaan + ilustrasi (kid 🏆) |
| Newsletter | `Newsletter` | "Sign up for expert tips…" + email + Subscribe (interaktif) |
| Footer | `Footer` | Parenthink + Support / Connect / Download |

### Mockup baru
`components/landing/mockups.jsx` — `PhoneFrame` + `DashboardMockup`, `MealPlannerMockup`,
`TrackerMockup` (versi ringkas dari layar app, emoji+gradient).

### Dihapus (tak terpakai)
`Features.jsx`, `HowItWorks.jsx`, `CTA.jsx` lama.

## 3. Verifikasi
- `npm run build` ✅ (75 modul)
- Hero (desktop) ✅ sesuai desain
- Key features (Dashboard + Meal Planner mockup) ✅
- Companion (4 kartu), Tracker feature, FAQ, Newsletter, Footer ✅ (DOM-verified;
  screenshot mid-page tool flaky karena sticky nav + smooth-scroll, konten dipastikan via DOM)

## 4. Catatan
- Mockup landing memakai emoji+gradient (placeholder, seperti seluruh app) — ganti aset asli nanti.
- Section "How it works?" mengarah ke area Key features (anchor `#how-it-works`).
- `index.html` masih memuat Google Fonts (Plus Jakarta Sans) via CDN.
