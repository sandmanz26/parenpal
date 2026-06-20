# Nura — Parenting Web App

Versi web dari aplikasi parenting (track growth, milestones, & aktivitas harian anak).
Frontend-only: **React + Vite + Tailwind CSS v4**.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build produksi ke /dist
npm run preview  # preview hasil build
```

## Struktur

```
src/
├── App.jsx              # Komposisi halaman
├── main.jsx             # Entry point
├── index.css           # Tailwind + design tokens (@theme)
└── components/          # Komponen UI (Navbar, Hero, dst)
docs/                    # Recap setiap request/fitur (lihat di bawah)
```

## Dokumentasi / Recap

Setiap permintaan & fitur direkap dalam folder [`docs/`](./docs):

- [`01-landing-page.md`](./docs/01-landing-page.md) — Landing page / homepage
- [`02-app-dashboard-and-onboarding.md`](./docs/02-app-dashboard-and-onboarding.md) — Dashboard & Add kid profile
- [`03-demo-switcher-and-meal-planner.md`](./docs/03-demo-switcher-and-meal-planner.md) — Demo state switcher, empty states & Meal Planner
- [`04-add-recipe-flow.md`](./docs/04-add-recipe-flow.md) — Add meal plan flow (search recipe, schedule, calendar)
- [`05-meal-flow-kids-time-success.md`](./docs/05-meal-flow-kids-time-success.md) — Choose kids, time wheel reminder & success screen
- [`06-tracker-meal.md`](./docs/06-tracker-meal.md) — Tracker hub & Meal tracker (add meal into tracker)
- [`07-breast-form-and-repo-setup.md`](./docs/07-breast-form-and-repo-setup.md) — Breast feeding form (live total) & git repo setup
- [`08-tracker-homework.md`](./docs/08-tracker-homework.md) — Tracker: Homework (overview, task list, filters)
- [`09-homework-add-assignment.md`](./docs/09-homework-add-assignment.md) — Homework add-assignment flow (subject sheet, success)
- [`10-landing-redesign.md`](./docs/10-landing-redesign.md) — Landing page redesign + rebrand to Parenthink
- [`11-landing-animations-store-buttons.md`](./docs/11-landing-animations-store-buttons.md) — Scroll-reveal transitions + App Store/Play Store buttons

## Routing

| Path | Halaman |
|------|---------|
| `/` | Landing page |
| `/app` | Dashboard (Home) |
| `/app/add-kid` | Add kid profile |
| `/app/meal-planner` | Meal Planner |
| `/app/tracker` | Tracker hub |
| `/app/tracker/meal` | Meal tracker |
| `/app/tracker/homework` | Homework tracker (overview/empty) |
| `/app/tracker/homework/tasks` | Homework task list + filters |
| `/app/{parenting,premium}` | Placeholder |

> **Demo tip:** gunakan floating switcher (kanan-bawah, dalam app) untuk berganti
> antara state **Filled** dan **Empty**.

## Roadmap singkat

- [x] Landing page (homepage)
- [x] App / Dashboard (Home)
- [x] Onboarding "Add kid profile"
- [x] Empty states + demo switcher
- [x] Meal Planner
- [x] Add recipe flow (search, schedule, calendar)
- [x] Tracker hub + Meal tracker (add meal entries)
- [x] Tracker: Homework (overview, task list, filters)
- [ ] State global anak + multi-anak switcher
- [ ] Growth charts (percentile)
- [ ] Tracker page
- [ ] Modal "Add" untuk log Sleep/Meal/Milestones
