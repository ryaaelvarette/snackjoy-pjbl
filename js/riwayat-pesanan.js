// =====================================================
// SnackJoy - Riwayat Pesanan (Murni JS Dasar)
// Fungsi: tampil daftar pesanan, filter berdasarkan
//         status (semua / diproses / dikirim / selesai)
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var ordersContainer = document.getElementById("ordersContainer");
  var emptyOrdersEl   = document.getElementById("emptyOrders");
  var statusTabs      = document.querySelectorAll(".status-tab");
  var i;

  // Format Rupiah
  function formatRupiah(num) {
    var angka = num || 0;
    var str = angka.toString();
    var result = "";
    var count = 0;
    var i;
    for (i = str.length - 1; i >= 0; i--) {
      result = str[i] + result;
      count++;
      if (count % 3 === 0 && i !== 0) {
        result = "." + result;
      }
    }
    return "Rp " + result;
  }

  // Dapatkan class CSS untuk badge status
  function getStatusClass(status) {
    var s = status.toLowerCase();
    if (s.indexOf("selesai") !== -1) return "selesai";
    if (s.indexOf("kirim") !== -1 || s.indexOf("dikirim") !== -1) return "dikirim";
    return "diproses";
  }

  // Render daftar pesanan sesuai filter
  function renderOrders(filter) {
    if (!filter) filter = "semua";

    var orders = getOrders();

    // Filter pesanan
    var filtered = [];
    var i, o;
    for (i = 0; i < orders.length; i++) {
      o = orders[i];
      var st = o.status.toLowerCase();
      if (filter === "semua") {
        filtered.push(o);
      } else if (filter === "diproses" && (st.indexOf("proses") !== -1 || st.indexOf("tunggu") !== -1)) {
        filtered.push(o);
      } else if (filter === "dikirim" && st.indexOf("kirim") !== -1) {
        filtered.push(o);
      } else if (filter === "selesai" && st.indexOf("selesai") !== -1) {
        filtered.push(o);
      }
    }

    if (filtered.length === 0) {
      if (ordersContainer) ordersContainer.innerHTML = "";
      if (emptyOrdersEl)   emptyOrdersEl.style.display = "block";
      return;
    }

    if (emptyOrdersEl) emptyOrdersEl.style.display = "none";

    // Build HTML
    var html = "";
    for (i = 0; i < filtered.length; i++) {
      var order = filtered[i];
      var itemsHtml = "";
      var j;
      for (j = 0; j < order.items.length; j++) {
        var item = order.items[j];
        // Coba ambil gambar dari data produk jika ada
        var itemImg = item.image || "../assets/images/choco-chip-cookies.png";
        if (!item.image && typeof getProductByName === "function") {
          var prodFound = getProductByName(item.name);
          if (prodFound) itemImg = prodFound.image;
        }
        itemsHtml += '<div class="baris-barang preview-item">' +
          '<div class="gambar-barang preview-thumb"><img src="' + itemImg + '" alt="' + item.name + '"></div>' +
          '<div class="detail-barang preview-info">' +
            '<div class="nama-barang preview-name">' + item.name + '</div>' +
            '<div class="jumlah-barang preview-qty">' + item.qty + ' pcs</div>' +
          '</div>' +
          '<div class="harga-barang preview-price">' + formatRupiah(item.price * item.qty) + '</div>' +
        '</div>';
      }

      html += '<article class="kartu-pesanan order-card">' +
        '<div class="kepala-pesanan order-card-header">' +
          '<div class="info-pesanan order-meta-info">' +
            '<span class="id-pesanan order-id">#' + order.id + '</span>' +
            '<span class="tanggal-pesanan order-date">• ' + order.date + '</span>' +
          '</div>' +
          '<span class="lencana-status order-status ' + getStatusClass(order.status) + '">' + order.status + '</span>' +
        '</div>' +
        '<div class="isi-pesanan order-items-preview">' + itemsHtml + '</div>' +
        '<div class="kaki-pesanan order-card-footer">' +
          '<div>' +
            '<div class="label-total total-label">Total Pesanan:</div>' +
            '<div class="nilai-total total-amount">' + formatRupiah(order.total) + '</div>' +
          '</div>' +
          '<div class="aksi-pesanan order-card-actions">' +
            '<a href="detail-pesanan.html?id="' + order.id + '" class="tombol-detail btn-detail" style="display:inline-block;text-align:center;">Lihat Detail</a>' +
            '<a href="katalog.html" class="tombol-beli-lagi btn-reorder">Beli Lagi</a>' +
          '</div>' +
        '</div>' +
      '</article>';
    }

    if (ordersContainer) ordersContainer.innerHTML = html;
  }

  // Event tab filter
  for (i = 0; i < statusTabs.length; i++) {
    statusTabs[i].addEventListener("click", function () {
      var j;
      for (j = 0; j < statusTabs.length; j++) {
        statusTabs[j].classList.remove("active");
      }
      this.classList.add("active");
      var filter = this.getAttribute("data-filter");
      renderOrders(filter);
    });
  }

  // Render awal
  renderOrders("semua");
});
