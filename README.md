# Toko Digital: landing page

Situs statis (HTML/CSS/JS), tanpa build. Di-host gratis lewat GitHub Pages.

## Yang perlu diisi
Semua link ada di **`config.js`**: nomor WhatsApp, email, link Shopee, link Lynk.
Tombol yang link-nya masih kosong otomatis tampil "Segera hadir".

Teks bertanda kuning (`ISI FITUR`, `ISI JAWABAN`) ada di `index.html`, cari kata `TODO`.

## Menambah produk baru
1. Tambah blok baru di `window.PRODUK` dalam `config.js` (contoh `dashboard` sudah ada, tinggal buka komentarnya).
2. Salin `index.html` ke folder baru, misal `dashboard/index.html`, ganti isinya,
   ubah `data-produk="kasirku"` jadi `data-produk="dashboard"`,
   dan path aset jadi `../assets/...` serta `../config.js`.
3. Halamannya akan ada di `https://<user>.github.io/dashboard/`.
