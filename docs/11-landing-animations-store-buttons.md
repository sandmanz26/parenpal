# Recap — Landing Transitions + App Store / Play Store Buttons

> **Request date:** 2026-06-21
> **Requested by:** roy.technubi@gmail.com
> **Status:** ✅ Done

## 1. Permintaan
1. Tambahkan **transisi/animasi** pada landing page.
2. Tambahkan tombol **Get on Play Store / App Store**.

## 2. Yang Dibangun

### Animasi scroll-reveal — `components/landing/Reveal.jsx`
- Wrapper berbasis **IntersectionObserver**: konten fade + slide-up saat masuk viewport (sekali).
- **Menghormati `prefers-reduced-motion`** → render instan tanpa animasi.
- Prop `delay` untuk **stagger** (kartu companion, kolom mockup/teks).
- Dipasang di Hero, CompanionSection (4 kartu stagger), KeyFeatures (mockup & teks), FAQ, Newsletter.
- Tambahan micro-interaction: hover `-translate-y` pada tombol & kartu.

### Tombol store — `components/landing/StoreButtons.jsx`
- Dua badge: **App Store** (logo Apple, inline SVG) & **Google Play** (logo segitiga berwarna, inline SVG).
- Varian `dark` (untuk background terang) & layout fleksибel (`flex-col` di footer).
- Ditempatkan di: **Hero** ("Get the app"), **Newsletter/Download** ("Or download the app"), **Footer** (kolom Download).

## 3. Verifikasi (browser, port 3100)
- Hero ✅ — store buttons tampil; animasi fade-in terlihat (screenshot pertama ke-capture mid-animation, kedua sudah penuh).
- `npm run build` ✅.

## 4. Catatan
- Badge store `href="#"` (belum ada URL store asli) — ganti saat app rilis.
- Logo dibuat inline SVG (tanpa aset eksternal), sesuai pendekatan no-dependency.
