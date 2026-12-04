/* =====================================================================
   KONFIGURASI TOKO — CUKUP EDIT FILE INI
   ---------------------------------------------------------------------
   Isi nilai di antara tanda kutip "...". Kalau dikosongkan (""),
   tombolnya otomatis tampil "Segera hadir" dan tidak bisa diklik.
   ===================================================================== */

window.TOKO = {
  nama: "Kasirku",

  // Nomor WhatsApp Business, format internasional TANPA + dan TANPA spasi.
  // Contoh: 6281234567890
  whatsapp: "",

  // Email untuk pengiriman APK / bantuan (opsional, tampil di FAQ & footer)
  email: "",
};

/* Daftar produk. Kunci (misal "kasirku") dipakai di halaman lewat
   atribut data-produk="kasirku". Untuk produk baru, salin satu blok. */
window.PRODUK = {
  kasirku: {
    nama: "Kasirku",
    shopee: "",   // link listing Shopee, contoh: https://shopee.co.id/...
    lynk: "",     // link Lynk.id, contoh: https://lynk.id/namatoko/kasirku
    pesanWA: "Halo, saya mau beli Kasirku",
  },

  // Contoh produk berikutnya (aktifkan saat dashboard sudah jadi):
  // dashboard: {
  //   nama: "Dashboard Penjualan",
  //   shopee: "",
  //   lynk: "",
  //   pesanWA: "Halo, saya mau tanya Dashboard Penjualan",
  // },
};
