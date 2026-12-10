# Warung Warga (Frontend)

React + Vite. Responsif: tampilan HP (390 px) sesuai mockup, dan melebar rapi di tablet dan desktop.

    npm install
    npm run dev
    npm run build

## Halaman

| Alamat | Isi |
| --- | --- |
| `/` | Landing page: penjelasan program, alur, video, pembeda, prinsip, FAQ |
| `/etalase` | Layar 1, Beranda etalase |
| `/penjual/:id` | Layar 2, Profil Penjual |
| `/produk/:id` | Layar 3, Detail Produk |
| `/tentang` | Layar 4, Tentang Program |
| `/video` | Layar 5, Video Edukasi |
| `/daftar` | Layar 6, Daftar Jadi Penjual |
| `/admin` | Kelola penjual, produk, dan pendaftar (butuh kunci admin) |

## Struktur

- `src/pages/` halaman, `src/landing/` section landing page
- `src/ui.jsx` komponen bersama (header, footer, kartu penjual), `src/icons.jsx` ikon
- `src/content.js` teks landing page, `src/data.js` nama komplek, kategori, dan video, `src/api.js` pemanggilan API
- `src/styles.css` gaya dasar dan halaman aplikasi, `src/landing.css` gaya landing page

## Mengisi data

- Penjual dan produk diambil dari backend lewat API (`src/api.js`). Tambah lewat halaman `/admin`, tanpa build ulang.
- Alamat API: isi `VITE_API_URL` di `.env` saat build. Kosong berarti `/api` di alamat yang sama (saat dev diteruskan oleh Vite ke `http://localhost:4000`)
- Nama komplek dan kategori: `src/data.js`
- ID video YouTube: field `yt` pada `videos` di `src/data.js`
