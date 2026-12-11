// Mengisi semua tombol dari config.js. Tidak perlu diedit.
(function () {
  var toko = window.TOKO || {};
  var produk = window.PRODUK || {};

  // Katalog produk di beranda (elemen #katalog)
  var kat = document.getElementById("katalog");
  if (kat) {
    Object.keys(produk).forEach(function (k) {
      var p = produk[k];
      if (p.tampil === false) return;
      // Tanpa halaman sendiri: kartu langsung ke Shopee/Lynk produk itu
      var luar = !p.halaman && (p.shopee || p.lynk);
      var siap = p.status === "tersedia" && (p.halaman || luar);
      var el = document.createElement(siap ? "a" : "div");
      el.className = "produk" + (siap ? "" : " segera");
      if (siap) {
        el.href = p.halaman || luar;
        if (!p.halaman) { el.target = "_blank"; el.rel = "noopener"; }
      }
      el.innerHTML =
        '<div class="produk-cover" aria-hidden="true"></div>' +
        '<div class="produk-body"><span class="produk-kat"></span><h3></h3><p></p>' +
        '<span class="produk-cta"></span></div>';
      var cv = el.querySelector(".produk-cover");
      if (p.gambar) {
        var im = document.createElement("img");
        im.src = p.gambar; im.alt = ""; im.loading = "lazy";
        cv.classList.add("has-img"); cv.appendChild(im);
      } else {
        cv.textContent = p.ikon || "📦";
      }
      el.querySelector(".produk-kat").textContent = p.kategori || "";
      el.querySelector("h3").textContent = p.nama || k;
      el.querySelector("p").textContent = p.ringkas || "";
      el.querySelector(".produk-cta").textContent = !siap ? "Segera hadir"
        : p.halaman ? "Lihat produk →"
        : (p.shopee ? "Lihat di Shopee →" : "Lihat di Lynk →");
      kat.appendChild(el);
    });
  }

  function matikan(el) {
    el.removeAttribute("href");
    el.classList.add("is-off");
    el.setAttribute("aria-disabled", "true");
    var lbl = el.querySelector(".btn-label");
    if (lbl) lbl.textContent = lbl.textContent.replace(/^(Beli di|Chat) /, "") + " · segera hadir";
  }

  // FAQ per produk (elemen data-faq="kunci")
  document.querySelectorAll("[data-faq]").forEach(function (box) {
    var list = (produk[box.dataset.faq] || {}).faq || [];
    list.forEach(function (qa) {
      var d = document.createElement("details");
      var s = document.createElement("summary");
      var p = document.createElement("p");
      s.textContent = qa[0]; p.textContent = qa[1];
      d.appendChild(s); d.appendChild(p); box.appendChild(d);
    });
  });

  document.querySelectorAll("[data-link]").forEach(function (el) {
    var jenis = el.dataset.link; // shopee | lynk | wa
    var p = produk[el.dataset.produk] || {};
    var url = "";

    if (jenis === "wa") {
      if (toko.whatsapp) {
        var teks = el.dataset.pesan || p.pesanWA || toko.pesanWA || "Halo, saya mau tanya produk Anda";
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
