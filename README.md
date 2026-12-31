# PKM Center UAD (React + Vite + Tailwind)

## Menjalankan
    npm install
    npm run dev

## Struktur `src/`
- `sections/`   : satu file per section landing page (Hero, About, Departments, Competitions, News, Feedback)
- `components/` : layout (Navbar, Footer), modals, common
- `pages/`      : tampilan detail departemen dan artikel
- `admin/`      : login, dashboard, dan form admin (buka lewat `#admin`)
- `data/`       : data awal
- `config/`, `utils/` : konstanta dan fungsi bantu
- `App.jsx`     : state, navigasi, dan penyusunan section
- `index.css`   : Tailwind dan gaya Soft UI

## Supabase

1. Buka SQL Editor pada project Supabase.
2. Jalankan file `supabase/migration.sql`.
3. Konfigurasi project tersimpan pada `.env.local`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Restart server Vite setelah mengubah variabel lingkungan.

Konten situs, termasuk teks dan gambar hero, disimpan pada tabel `site_content`.
Gambar yang diunggah dari dashboard disimpan pada bucket publik `site-images`.
