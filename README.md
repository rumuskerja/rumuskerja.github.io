# Rumus Kerja Bertumbuh: website toko

Situs statis (HTML/CSS/JS), tanpa build. Di-host gratis lewat GitHub Pages.

## Mengubah FAQ produk
Buka `config.js`, cari produknya (misal `kasirku`), lalu ubah baris di bagian `faq`:
`["Pertanyaan", "Jawaban"],`. Tambah baris baru untuk pertanyaan baru, hapus baris untuk menghilangkannya.
Setelah disimpan, naikkan angka `?v=` (lihat Catatan cache) atau tunggu ±10 menit.

## Yang perlu diisi
Semua link ada di **`config.js`**: nomor WhatsApp, email, link Shopee, link Lynk.
Tombol yang link-nya masih kosong otomatis tampil "Segera hadir".

Teks bertanda kuning (`ISI FITUR`, `ISI JAWABAN`) ada di `index.html`, cari kata `TODO`.

## Struktur
- `index.html`: beranda toko, katalog produk otomatis dari `config.js`.
- `kasirku/index.html`: halaman produk Kasirku.
- `kasirku-laundry/`, `kasirku-resto/`: halaman edisi KasirKu Laundry dan Resto.
- Produk tanpa folder halaman : kartu di beranda langsung membuka link Shopee/Lynk di `config.js`.
- Produk yang belum siap jual bisa disimpan di `config.js` dengan `tampil: false` (tidak muncul di beranda).
- `dashboard/`: dashboard tim (kalender konten & jualan, analisa TikTok/IG/e-commerce, plan produk). Status di `dashboard/status.js`. Tidak diindeks Google, tapi bisa dibuka siapa saja yang tahu alamatnya.
- `link/`: halaman "semua link" untuk bio IG/TikTok (produk, Shopee, Lynk, WA, sosmed), isi otomatis dari `config.js`.
- `assets/`: CSS dan JS bersama semua halaman.

## Menambah produk baru
1. Tambah/ubah blok di `window.PRODUK` dalam `config.js`.
2. Salin folder `kasirku/` jadi folder baru, misal `dashboard/`, ganti isinya,
   lalu ubah semua `data-produk="kasirku"` jadi `data-produk="dashboard"`.
3. Di `config.js` set `status: "tersedia"` dan `halaman: "dashboard/"`. Kartunya di beranda jadi bisa diklik.

## Catatan cache
GitHub Pages menyimpan cache file ±10 menit. Setiap mengubah `config.js`, CSS, atau JS,
naikkan angka `?v=` di tag `<script>`/`<link>` semua halaman supaya pengunjung langsung dapat versi baru.

## Aplikasi KasirKu Online
Folder `online/` adalah hasil build dari repo `kasirku` (`VITE_EDISI=online`), jangan diedit langsung. Alamatnya `rumuskerja.github.io/online/` dan belum ditautkan dari beranda.
