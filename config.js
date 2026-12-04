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
    shopee: "",   // link listing Shopee, contoh: https://shopee.co.id/...
    lynk: "https://lynk.id/rumuskerja/p80j38drnjw4",
    pesanWA: "Halo, saya mau beli Kasirku",
  },

  labaseller: {
    nama: "Template Excel Hitung Laba Bersih Seller",
    kategori: "Template Excel · Shopee & TikTok",
    ringkas: "Hitung laba bersih otomatis: admin, gratis ongkir, dan voucher.",
    ikon: "📈",
    status: "tersedia",
    halaman: "template-laba-seller/",
    shopee: "",
    lynk: "",
    pesanWA: "Halo, saya mau beli Template Excel Hitung Laba Bersih Seller",
  },

  masterclassai: {
    nama: "Kursus Masterclass AI",
    kategori: "Kursus",
    ringkas: "Kursus digital tentang AI. Sekali bayar, tanpa langganan.",
    ikon: "🤖",
    status: "tersedia",
    halaman: "masterclass-ai/",
    shopee: "",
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
