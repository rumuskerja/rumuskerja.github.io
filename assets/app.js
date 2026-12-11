// Mengisi semua tombol dari config.js. Tidak perlu diedit.
(function () {
  var toko = window.TOKO || {};
  var produk = window.PRODUK || {};

  // ---- Pixel iklan (Meta & TikTok). Hanya dipasang kalau ID-nya diisi di config.js ----
  if (toko.metaPixel) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', String(toko.metaPixel));
    fbq('track', 'PageView');
  }
  if (toko.tiktokPixel) {
    !function (w, d, t) {
      w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
      ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
      for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
      ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};
      var o=d.createElement("script");o.type="text/javascript",o.async=!0,o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
      ttq.load(String(toko.tiktokPixel));ttq.page();
    }(window, document, 'ttq');
  }
  // Catat event klik: LihatProduk, KlikShopee, KlikLynk, KlikWA (dengan nama produk)
  function lacak(nama, k) {
    var p = produk[k] || {};
    var data = { content_name: p.nama || k || "toko", content_ids: [k || "toko"] };
    try { if (window.fbq) fbq("trackCustom", nama, data); } catch (e) {}
    try { if (window.ttq) ttq.track(nama === "LihatProduk" ? "ViewContent" : "ClickButton", data); } catch (e) {}
  }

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
        '<span class="produk-harga"></span><span class="produk-cta"></span></div>';
      if (siap) el.addEventListener("click", function () { lacak("LihatProduk", k); });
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
      var hg = el.querySelector(".produk-harga");
      if (p.harga) hg.textContent = p.harga; else hg.remove();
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
      var ev = { shopee: "KlikShopee", lynk: "KlikLynk", wa: "KlikWA" }[jenis];
      if (ev) el.addEventListener("click", function () { lacak(ev, el.dataset.produk); });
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

  // Harga di halaman produk (elemen data-harga="kunci")
  document.querySelectorAll("[data-harga]").forEach(function (el) {
    var h = (produk[el.dataset.harga] || {}).harga;
    if (h) { el.querySelector("b").textContent = h; el.hidden = false; }
  });

  // Identitas usaha di footer (elemen data-usaha="pemilik|alamat|nib")
  document.querySelectorAll("[data-usaha]").forEach(function (el) {
    var v = toko[el.dataset.usaha];
    if (v) { el.querySelector("b").textContent = v; el.hidden = false; }
  });

  // Link media sosial di footer (elemen data-sosmed="instagram|tiktok")
  document.querySelectorAll("[data-sosmed]").forEach(function (el) {
    var u = toko[el.dataset.sosmed];
    if (u) { el.href = u; el.target = "_blank"; el.rel = "noopener"; el.hidden = false; }
  });

  var th = document.getElementById("tahun");
  if (th) th.textContent = new Date().getFullYear();
})();
