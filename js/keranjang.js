// =====================================================
// SnackJoy - Keranjang Belanja (Murni JS Dasar)
// Fungsi: tampil item keranjang, ubah qty, hapus item,
//         voucher diskon, hitung total
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var cartListEl    = document.getElementById("cartList");
  var subtotalEl    = document.getElementById("cartSubtotal");
  var discountEl    = document.getElementById("cartDiscount");
  var totalEl       = document.getElementById("cartTotal");
  var itemCountEl   = document.getElementById("itemCount");
  var emptyStateEl  = document.getElementById("emptyState");
  var cartContentEl = document.getElementById("cartContent");
  var clearBtn      = document.getElementById("clearCartBtn");
  var voucherInput  = document.getElementById("voucherInput");
  var applyVoucherBtn = document.getElementById("applyVoucherBtn");
  var voucherMsg    = document.getElementById("voucherMsg");

  var diskon = 5000;

  // Format Rupiah
  function formatRupiah(num) {
    var angka = num || 0;
    var str   = angka.toString();
    var result = "";
    var count  = 0;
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

  // Render seluruh keranjang
  function renderCart() {
    var cart = getCart();

    if (cart.length === 0) {
      if (cartContentEl) cartContentEl.style.display = "none";
      if (emptyStateEl)  emptyStateEl.style.display  = "block";
      updateCartBadges();
      return;
    }

    if (cartContentEl) cartContentEl.style.display = "grid";
    if (emptyStateEl)  emptyStateEl.style.display  = "none";

    var totalCount = 0;
    var subtotal   = 0;
    var i, item;
    for (i = 0; i < cart.length; i++) {
      totalCount += cart[i].qty;
      subtotal   += cart[i].price * cart[i].qty;
    }
    var grandTotal = Math.max(0, subtotal - diskon);

    if (itemCountEl) itemCountEl.textContent = totalCount + " Produk";
    if (subtotalEl)  subtotalEl.textContent  = formatRupiah(subtotal);
    if (discountEl)  discountEl.textContent  = "- " + formatRupiah(diskon);
    if (totalEl)     totalEl.textContent     = formatRupiah(grandTotal);

    var html = "";
    for (i = 0; i < cart.length; i++) {
      item = cart[i];
      var oldPriceHtml = (item.oldPrice && item.oldPrice > item.price)
        ? ' <s>' + formatRupiah(item.oldPrice) + '</s>'
        : "";

      html += '<div class="baris-barang cart-item" data-id="' + item.id + '">' +
        '<div class="gambar-barang item-thumb">' +
          '<a href="detail-produk.html?id=' + item.id + '"><img src="' + item.image + '" alt="' + item.name + '"></a>' +
        '</div>' +
        '<div class="detail-barang item-details">' +
          '<span class="kategori-barang item-cat">' + item.category + '</span>' +
          '<h3 class="nama-barang item-name"><a href="detail-produk.html?id=' + item.id + '">' + item.name + '</a></h3>' +
          '<div class="harga-barang item-price">' + formatRupiah(item.price) + oldPriceHtml + '</div>' +
        '</div>' +
        '<div class="aksi-barang item-actions">' +
          '<div class="pengatur-jumlah qty-control">' +
            '<button class="tombol-jumlah qty-btn btn-minus" data-id="' + item.id + '">−</button>' +
            '<span class="angka-jumlah qty-number">' + item.qty + '</span>' +
            '<button class="tombol-jumlah qty-btn btn-plus" data-id="' + item.id + '">+</button>' +
          '</div>' +
          '<button class="tombol-hapus-item btn-delete" data-id="' + item.id + '" title="Hapus camilan">🗑️</button>' +
        '</div>' +
      '</div>';
    }
    if (cartListEl) cartListEl.innerHTML = html;

    updateCartBadges();
  }

  // Event Delegation: minus, plus, hapus item
  if (cartListEl) {
    cartListEl.addEventListener("click", function (e) {
      var target = e.target;
      var itemId;

      if (target.classList.contains("btn-minus")) {
        itemId = Number(target.getAttribute("data-id"));
        updateCartQty(itemId, -1);
        renderCart();
        return;
      }

      if (target.classList.contains("btn-plus")) {
        itemId = Number(target.getAttribute("data-id"));
        updateCartQty(itemId, 1);
        renderCart();
        return;
      }

      if (target.classList.contains("btn-delete")) {
        itemId = Number(target.getAttribute("data-id"));
        removeCartItem(itemId);
        renderCart();
        if (typeof showToastNotification === "function") {
          showToastNotification("Item dihapus dari keranjang");
        }
        return;
      }
    });
  }

  // Kosongkan seluruh keranjang
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      if (confirm("Apakah kamu yakin ingin mengosongkan keranjang belanja?")) {
        clearCart();
        renderCart();
        if (typeof showToastNotification === "function") {
          showToastNotification("Keranjang telah dikosongkan");
        }
      }
    });
  }

  // Terapkan Voucher
  if (applyVoucherBtn && voucherInput) {
    applyVoucherBtn.addEventListener("click", function () {
      var code = voucherInput.value.trim().toUpperCase();
      if (code === "SNACKHEMAT" || code === "SNACKJOY") {
        diskon = 10000;
        if (voucherMsg) {
          voucherMsg.textContent = "Kupon berhasil diterapkan! Diskon Rp 10.000";
          voucherMsg.style.display = "block";
        }
        renderCart();
      } else if (code) {
        alert("Kode kupon tidak valid atau sudah kedaluwarsa.");
      } else {
        alert("Harap masukkan kode kupon terlebih dahulu.");
      }
    });
  }

  // Render awal
  renderCart();
});
