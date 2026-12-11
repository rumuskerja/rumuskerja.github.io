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

  // Media sosial (tampil di footer semua halaman). Kosong = tidak tampil.
  instagram: "https://www.instagram.com/rumuskerja/",
  tiktok: "https://www.tiktok.com/@rumuskerja.bertumbuh",

  // Identitas usaha, tampil di footer semua halaman (wajib untuk iklan TikTok/Meta).
  // Kosongkan kalau belum ada; barisnya otomatis disembunyikan.
  pemilik: "", // opsional: nama pemilik / nama usaha
  alamat: "Jakarta Utara, DKI Jakarta",
  nib: "",     // isi nomor NIB kalau sudah terbit

  // Pelacakan iklan. Isi ID dari Events Manager; kosong = pixel tidak dipasang.
  metaPixel: "",   // TODO: Meta Pixel ID (angka), dari business.facebook.com > Events Manager
  tiktokPixel: "", // opsional: TikTok Pixel ID
};

/* =====================================================================
   DAFTAR PRODUK — urutan di sini = urutan di beranda.
   status: "tersedia" (kartu bisa diklik) atau "segera" (abu-abu).
   tampil: false = produk disembunyikan dari beranda (untuk yang belum siap jual).
   halaman: folder halaman produk, misal "kasirku/".
     Tanpa halaman: kartu langsung membuka link Shopee (atau Lynk) produk itu.
   gambar: foto cover untuk kartu di beranda (opsional).
   harga: harga jual yang tampil di kartu & halaman produk, misal "Rp99.000".
     Kosong = harga tidak tampil. Samakan dengan harga di Shopee/Lynk.
   faq: daftar tanya-jawab di halaman produk. Ubah teksnya di sini.
   Untuk produk baru: salin satu blok, lalu buat folder halamannya.
   ===================================================================== */
window.PRODUK = {
  kasirku: {
    nama: "KasirKu",
    kategori: "Aplikasi Android",
    ringkas: "Aplikasi kasir offline untuk warung, toko, dan cafe. Sekali bayar.",
    ikon: "🧾",
    status: "tersedia",
    harga: "Rp55.000",
    halaman: "kasirku/",
    gambar: "kasirku/img/01-cover.jpg",
    shopee: "https://id.shp.ee/3qYVaEs8",
    lynk: "https://lynk.id/rumuskerja/p80j38drnjw4",
    pesanWA: "Halo, saya mau beli KasirKu",

    // FAQ di halaman produk. Format: ["Pertanyaan", "Jawaban"],
    faq: [
      ["Perlu internet?", "Tidak. Semua data tersimpan di HP. Internet hanya dipakai untuk download pertama dan saat mengirim struk atau backup lewat WhatsApp."],
      ["Ada biaya bulanan?", "Tidak ada. Cukup sekali bayar dan semua fitur langsung terbuka. Tidak ada versi Pro."],
      ["Bisa beli di mana?", "Di Shopee, Lynk, atau langsung lewat WhatsApp. Klik tombol Chat WhatsApp, sebutkan produknya, nanti kami kirim cara bayarnya. File dan panduan dikirim setelah pembayaran diterima."],
      ["Bisa dipakai di berapa HP?", "Satu pembelian bisa dipasang di HP Android mana saja, tanpa batas jumlah. Tapi aplikasi aktif dipakai di 1 HP dalam satu waktu dan data tidak tersambung otomatis antar HP. Kalau ganti HP atau mau menggabungkan data, pakai file backup."],
      ["Bisa dipakai di iPhone?", "Belum. Saat ini KasirKu hanya untuk HP Android 6.0 ke atas."],
      ["Printer apa yang cocok?", "Printer thermal Bluetooth 58mm atau 80mm. Printer bersifat opsional, struk juga bisa dikirim lewat WhatsApp atau disimpan sebagai PDF."],
      ["Bagaimana cara install?", "Setelah pesanan diproses, file APK dan panduan bergambar kami kirim. Kami bantu lewat chat sampai aplikasi jalan."],
      ["Kalau ganti HP bagaimana?", "Buat file backup di HP lama (Pengaturan > Backup & sinkron), kirim ke tempat aman, lalu pilih Pulihkan dari file backup di HP baru. Data pindah utuh."],
      ["Kalau ada versi baru bagaimana?", "Kamu akan menerima link APK baru. Cukup install di atas aplikasi lama tanpa uninstall, data tetap aman. Buat backup dulu sebelum update."],
    ],
  },

  kasirkulaundry: {
    nama: "KasirKu Laundry",
    kategori: "Aplikasi Android · Laundry",
    ringkas: "Kasir laundry offline: nota kiloan & satuan, DP, status cucian, kabari pelanggan via WA. Sekali bayar.",
    ikon: "🧺",
    status: "tersedia",
    harga: "Rp42.000",
    halaman: "kasirku-laundry/",
    gambar: "kasirku-laundry/img/01-cover.jpg",
    shopee: "https://id.shp.ee/TXABzEsC",
    lynk: "https://lynk.id/rumuskerja/pk0x5jgn2lmx",
    pesanWA: "Halo, saya mau beli KasirKu Laundry",
    faq: [
      ["Perlu internet?", "Tidak. Semua data tersimpan di HP. Internet hanya dipakai saat mengirim nota atau kabar ke pelanggan lewat WhatsApp."],
      ["Ada biaya bulanan?", "Tidak ada. Cukup sekali bayar dan semua fitur langsung terbuka."],
      ["Bisa beli di mana?", "Di Shopee, Lynk, atau langsung lewat WhatsApp. Klik tombol Chat WhatsApp, sebutkan produknya, nanti kami kirim cara bayarnya. File dan panduan dikirim setelah pembayaran diterima."],
      ["Bisa dipakai di berapa HP?", "Satu pembelian bisa dipasang di HP Android mana saja, tanpa batas jumlah. Tapi aplikasi aktif dipakai di 1 HP dalam satu waktu dan data tidak tersambung otomatis antar HP. Kalau ganti HP atau mau menggabungkan data, pakai file backup."],
      ["Bisa dipakai di iPhone?", "Belum. KasirKu Laundry hanya untuk HP Android 6.0 ke atas."],
      ["Bisa terima DP?", "Bisa. Pilih Bayar DP saat simpan order. Sisanya tercatat dan ditagih saat cucian diambil."],
      ["Bisa kabari pelanggan lewat WhatsApp?", "Bisa. Ada tombol \"Kabari: cucian siap\" yang membuka WhatsApp dengan pesan siap kirim."],
      ["Bisa bayar QRIS?", "Bisa. Pasang gambar QRIS toko sekali di Pengaturan. Saat pilih QRIS, kodenya tampil di layar kasir dan pelanggan tinggal scan. Kasir cek dana masuk, lalu konfirmasi pembayaran."],
      ["Bisa cetak nota?", "Bisa kirim lewat WhatsApp atau PDF, dan mendukung printer thermal Bluetooth 58/80mm. Sebaiknya coba printernya dulu setelah pasang."],
    ],
  },

  kasirkuresto: {
    nama: "KasirKu Resto",
    kategori: "Aplikasi Android · Resto & Kafe",
    ringkas: "Kasir resto & kafe offline: tagihan per meja, antrean dapur, add-on & catatan item. Sekali bayar.",
    ikon: "🍽️",
    status: "tersedia",
    harga: "Rp49.700",
    halaman: "kasirku-resto/",
    gambar: "kasirku-resto/img/01-cover.jpg",
    shopee: "https://id.shp.ee/UiHrDTiM",
    lynk: "https://lynk.id/rumuskerja/1wq94vl3g9zl",
    pesanWA: "Halo, saya mau beli KasirKu Resto",
    faq: [
      ["Perlu internet?", "Tidak. Semua data tersimpan di HP."],
      ["Ada biaya bulanan?", "Tidak ada. Cukup sekali bayar dan semua fitur langsung terbuka."],
      ["Bisa beli di mana?", "Di Shopee, Lynk, atau langsung lewat WhatsApp. Klik tombol Chat WhatsApp, sebutkan produknya, nanti kami kirim cara bayarnya. File dan panduan dikirim setelah pembayaran diterima."],
      ["Bisa dipakai di berapa HP?", "Satu pembelian bisa dipasang di HP Android mana saja, tanpa batas jumlah. Tapi aplikasi aktif dipakai di 1 HP dalam satu waktu dan data tidak tersambung otomatis antar HP. Kalau ganti HP atau mau menggabungkan data, pakai file backup."],
      ["Bisa dipakai di iPhone?", "Belum. KasirKu Resto hanya untuk HP Android 6.0 ke atas."],
      ["Dapur bisa pakai HP atau tablet lain?", "Belum. Aplikasi dipakai di 1 HP dalam satu waktu, jadi antrean dapur dilihat dari HP kasir. Data antar HP tidak tersambung otomatis."],
      ["Bisa topping atau add-on?", "Bisa. Add-on bisa diberi harga, dan tiap item bisa diberi catatan untuk dapur."],
      ["Bisa pesanan bawa pulang?", "Bisa. Buat pesanan baru atas nama pembeli."],
      ["Bisa bayar QRIS?", "Bisa. Pasang gambar QRIS toko sekali di Pengaturan. Saat pilih QRIS, kodenya tampil di layar kasir dan pelanggan tinggal scan. Kasir cek dana masuk, lalu konfirmasi pembayaran."],
      ["Bisa cetak struk?", "Bisa kirim lewat WhatsApp atau PDF, dan mendukung printer thermal Bluetooth 58/80mm. Sebaiknya coba printernya dulu setelah pasang."],
    ],
  },

  labaseller: {
    nama: "Template Excel Hitung Laba Bersih Seller",
    kategori: "Template Excel · Shopee & TikTok",
    ringkas: "Hitung laba bersih otomatis: admin, gratis ongkir, dan voucher.",
    ikon: "📈",
    status: "tersedia",
    harga: "", // TODO: harga jual, misal "Rp99.000"
    halaman: "template-laba-seller/",
    gambar: "template-laba-seller/img/cover.jpg",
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
    harga: "", // TODO: harga jual, misal "Rp99.000"
    halaman: "masterclass-ai/",
    gambar: "masterclass-ai/img/cover.jpg",
    shopee: "https://id.shp.ee/3PJzofY4",
    lynk: "",
    pesanWA: "Halo, saya mau tanya Kursus Masterclass AI",
  },

  promptpack: {
    nama: "Prompt Pack AI",
    kategori: "Produk digital · AI",
    ringkas: "Kumpulan prompt AI siap pakai. Detail isi paket ada di halaman Shopee.",
    ikon: "✨",
    status: "tersedia",
    harga: "", // TODO: harga jual, misal "Rp99.000"
    halaman: "", // belum ada halaman sendiri: kartu langsung membuka Shopee
    shopee: "", // TODO: link Shopee Prompt Pack AI
    lynk: "",
    pesanWA: "Halo, saya mau tanya Prompt Pack AI",
  },

  // ---- Belum siap jual: disembunyikan (tampil: false). Ubah ke true kalau sudah tayang. ----
  kalkulatorhpp: {
    nama: "Kalkulator HPP & Margin Marketplace",
    kategori: "Template Excel · Seller",
    ringkas: "Hitung HPP, potongan marketplace, dan margin per produk sebelum pasang harga.",
    ikon: "🧮",
    status: "segera",
    harga: "", // TODO: harga jual, misal "Rp99.000"
    tampil: false,
    halaman: "",
    shopee: "",
    lynk: "",
  },
};
