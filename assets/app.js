// Mengisi semua tombol dari config.js. Tidak perlu diedit.
(function () {
  var toko = window.TOKO || {};
  var produk = window.PRODUK || {};

  function matikan(el) {
    el.removeAttribute("href");
    el.classList.add("is-off");
    el.setAttribute("aria-disabled", "true");
    var lbl = el.querySelector(".btn-label");
    if (lbl) lbl.textContent = lbl.textContent.replace(/^(Beli di|Chat) /, "") + " · segera hadir";
  }

  document.querySelectorAll("[data-link]").forEach(function (el) {
    var jenis = el.dataset.link; // shopee | lynk | wa
    var p = produk[el.dataset.produk] || {};
    var url = "";

    if (jenis === "wa") {
      if (toko.whatsapp) {
        var teks = el.dataset.pesan || p.pesanWA || "Halo, saya mau tanya produk Anda";
        url = "https://wa.me/" + String(toko.whatsapp).replace(/\D/g, "") +
              "?text=" + encodeURIComponent(teks);
      }
    } else {
      url = p[jenis] || "";
    }

    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener";
    } else {
      matikan(el);
    }
  });

  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (toko.email) {
      el.textContent = toko.email;
      el.href = "mailto:" + toko.email;
    } else {
      el.closest("[data-email-wrap]") && (el.closest("[data-email-wrap]").hidden = true);
    }
  });

  var th = document.getElementById("tahun");
  if (th) th.textContent = new Date().getFullYear();
})();
