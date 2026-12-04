/* =====================================================================
   KONFIGURASI TOKO — CUKUP EDIT FILE INI
   ---------------------------------------------------------------------
   Isi nilai di antara tanda kutip "...". Kalau dikosongkan (""),
   tombolnya otomatis tampil "segera hadir" dan tidak bisa diklik.
   ===================================================================== */

window.TOKO = {
  nama: "Rumus Kerja Bertumbuh",

  // Nomor WhatsApp Business, format internasional TANPA + dan TANPA spasi.
  // Contoh: 6281234567890
  whatsapp: "6287775569965",

  // Email untuk pengiriman file / bantuan (opsional, tampil di footer)
  email: "",

  // Pesan otomatis untuk tombol WhatsApp di beranda
  pesanWA: "Halo Rumus Kerja Bertumbuh, saya mau tanya produknya",
};

/* =====================================================================
   DAFTAR PRODUK — urutan di sini = urutan di beranda.
   status: "tersedia" (kartu bisa diklik) atau "segera" (abu-abu).
   halaman: folder halaman produk, misal "kasirku/".
   gambar: foto cover untuk kartu di beranda (opsional).
   faq: daftar tanya-jawab di halaman produk. Ubah teksnya di sini.
   Untuk produk baru: salin satu blok, lalu buat folder halamannya.
   ===================================================================== */
window.PRODUK = {
  kasirku: {
    nama: "Kasirku",
    kategori: "Aplikasi Android",
    ringkas: "Aplikasi kasir offline untuk warung, toko, dan cafe. Sekali bayar.",
    ikon: "🧾",
    status: "tersedia",
    halaman: "kasirku/",
    gambar: "kasirku/img/01-cover.jpg",
    shopee: "https://id.shp.ee/3qYVaEs8",
    lynk: "https://lynk.id/rumuskerja/p80j38drnjw4",
    pesanWA: "Halo, saya mau beli KasirKu",

    // FAQ di halaman produk. Format: ["Pertanyaan", "Jawaban"],
    faq: [
      ["Perlu internet?", "Tidak. Semua data tersimpan di HP. Internet hanya dipakai untuk download pertama dan saat mengirim struk atau backup lewat WhatsApp."],
      ["Ada biaya bulanan?", "Tidak ada. Cukup sekali bayar dan semua fitur langsung terbuka. Tidak ada versi Pro."],
      ["Bisa dipakai di iPhone?", "Belum. Saat ini KasirKu hanya untuk HP Android 6.0 ke atas."],
      ["Printer apa yang cocok?", "Printer thermal Bluetooth 58mm atau 80mm. Printer bersifat opsional, struk juga bisa dikirim lewat WhatsApp atau disimpan sebagai PDF."],
      ["Bagaimana cara install?", "Setelah pesanan diproses, file APK dan panduan bergambar kami kirim. Kami bantu lewat chat sampai aplikasi jalan."],
      ["Kalau ganti HP bagaimana?", "Buat file backup di HP lama (Pengaturan > Backup & sinkron), kirim ke tempat aman, lalu pilih Pulihkan dari file backup di HP baru. Data pindah utuh."],
      ["Bisa dipakai di 2 HP sekaligus?", "Bisa, misalnya untuk 2 kasir. Data tidak sinkron otomatis, tapi bisa digabung lewat file backup tanpa transaksi dobel."],
      ["Kalau ada versi baru bagaimana?", "Kamu akan menerima link APK baru. Cukup install di atas aplikasi lama tanpa uninstall, data tetap aman. Buat backup dulu sebelum update."],
    ],
  },

  labaseller: {
    nama: "Template Excel Hitung Laba Bersih Seller",
    kategori: "Template Excel · Shopee & TikTok",
    ringkas: "Hitung laba bersih otomatis: admin, gratis ongkir, dan voucher.",
    ikon: "📈",
    status: "tersedia",
    halaman: "template-laba-seller/",
    shopee: "https://id.shp.ee/BiABTSkf",
    lynk: "",
    pesanWA: "Halo, saya mau beli Template Excel Hitung Laba Bersih Seller",
  },

  masterclassai: {
    nama: "Kursus Masterclass AI",
    kategori: "Kursus video",
    ringkas: "Video tutorial AI step by step: teks, gambar, video, audio, sampai konten affiliate.",
    ikon: "🤖",
    status: "tersedia",
    halaman: "masterclass-ai/",
    gambar: "masterclass-ai/img/cover.jpg",
    shopee: "https://id.shp.ee/39Xvibfy",
    lynk: "",
    pesanWA: "Halo, saya mau tanya Kursus Masterclass AI",
  },

  dashboard: {
    nama: "Dashboard Bisnis",
    kategori: "Excel · Looker Studio · Power BI",
    ringkas: "Template dashboard siap pakai untuk memantau usaha.",
    ikon: "📊",
    status: "segera",
    halaman: "",
    shopee: "",
    lynk: "",
    pesanWA: "Halo, saya mau tanya Dashboard Bisnis",
  },
};
