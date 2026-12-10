# Warung Warga

Frontend (React + Vite) dan backend (Node + Express). Data penjual dan produk disimpan di backend, jadi etalase baru ditambah lewat halaman admin tanpa build atau deploy ulang.

    warung-warga/
      frontend/   tampilan (React + Vite)
      backend/    API (Express, data di backend/data/db.json)

## Cara tercepat (langsung jalan)

Frontend sudah di-build (`frontend/dist`) dan file `backend/.env` sudah ada. Cukup:

    cd backend
    npm install
    npm start

Buka `http://localhost:4000` untuk website dan `http://localhost:4000/admin` untuk admin. Kunci admin awal: `admin123` (ganti di `backend/.env` sebelum dipakai sungguhan).

## Mengubah tampilan (frontend)

    npm run setup
    cd frontend
    npm run dev

Jalankan juga backend (`npm start` di folder `backend`) di terminal lain, lalu buka `http://localhost:5173`. Setelah selesai mengubah, jalankan `npm run build` di folder utama agar `npm start` memakai tampilan terbaru.

## Menambah etalase

1. Buka `/admin`, masuk dengan `ADMIN_KEY`.
2. Tab Penjual, tekan Tambah penjual, isi form, Simpan.
3. Tab Produk, tekan Tambah produk, pilih penjual, Simpan.
4. Tab Pendaftar menampilkan kiriman dari halaman `/daftar`. Tekan Jadikan penjual untuk mengisi form otomatis.

Foto diisi dengan tautan gambar (http/https) atau path. Kosongkan jika belum ada.

## Deploy ke Vercel (frontend dan backend)

Vercel tidak menyimpan file permanen, jadi di sana data disimpan di Upstash Redis (gratis, dipasang lewat Vercel). Kode sudah mendukungnya: kalau variabel Redis ada, data ke Redis, kalau tidak, ke file.

1. Unggah folder `warung-warga` ke GitHub. File `.env` tidak ikut karena sudah di `.gitignore`.
2. Backend: di Vercel pilih Add New, Project, impor repo itu. Isi **Root Directory** dengan `backend`. Tambah Environment Variables:
   - `ADMIN_KEY` = kunci rahasia kamu
   - `TRUST_PROXY` = `1`
3. Setelah project backend jadi, buka tab Storage, pasang **Upstash for Redis** dari Marketplace, hubungkan ke project backend, lalu Redeploy. Variabel koneksi diisi otomatis.
4. Cek `https://NAMA-BACKEND.vercel.app/api/health`. Harus muncul `{"ok":true}`.
5. Frontend: buat project baru dari repo yang sama. **Root Directory** diisi `frontend`. Tambah Environment Variable `VITE_API_URL` = `https://NAMA-BACKEND.vercel.app/api`. Deploy.
6. Kembali ke project backend, tambah `CORS_ORIGIN` = `https://NAMA-FRONTEND.vercel.app` (tanpa garis miring di akhir), lalu Redeploy.
7. Buka `https://NAMA-FRONTEND.vercel.app/admin`.

Setiap ubah Environment Variables, project harus di-Redeploy agar berlaku.

## Deploy ke server sendiri

    npm run setup
    npm run build
    ADMIN_KEY=kunci-rahasia npm start

Backend ikut menyajikan hasil build frontend, jadi semua ada di satu alamat. Variabel backend: `PORT`, `ADMIN_KEY`, `CORS_ORIGIN`, `TRUST_PROXY` (isi `1` jika di belakang proxy), `DB_FILE` (lokasi file data).

## Catatan penting

- Di komputer atau server sendiri, data ada di satu file JSON (`backend/data/db.json`). Simpan di disk permanen dan cadangkan berkala. Di Vercel, data ada di Upstash Redis sebagai satu entri.
- Pembatas pendaftaran (10 per jam) dihitung per instance, jadi di Vercel hanya pelindung ringan.
- Daftar kategori ada di dua tempat: `frontend/src/data.js` dan `backend/validate.js`. Ubah keduanya sekaligus.
- Endpoint tulis (tambah, ubah, hapus) dan daftar pendaftar butuh header `x-admin-key`.

## API

| Method | Alamat | Akses |
| --- | --- | --- |
| GET | `/api/sellers`, `/api/sellers/:id` | publik |
| GET | `/api/products`, `/api/products/:id` | publik |
| GET | `/api/featured` | publik |
| POST | `/api/registrations` | publik, dibatasi 10 kali per jam per IP |
| POST, PUT, DELETE | `/api/sellers`, `/api/sellers/:id` | admin |
| POST, PUT, DELETE | `/api/products`, `/api/products/:id` | admin |
| GET, DELETE | `/api/registrations`, `/api/registrations/:id` | admin |
