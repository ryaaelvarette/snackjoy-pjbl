// =====================================================
// SnackJoy - Checkout (Murni JS Dasar)
// Fungsi: tampil ringkasan pesanan, pilih kurir,
//         pilih metode bayar, submit form checkout
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var checkoutItemsEl = document.getElementById("checkoutItems");
  var subtotalEl      = document.getElementById("checkoutSubtotal");
  var shippingEl      = document.getElementById("checkoutShipping");
  var discountEl      = document.getElementById("checkoutDiscount");
  var grandTotalEl    = document.getElementById("checkoutGrandTotal");
  var courierSelect   = document.getElementById("courier");
  var checkoutForm    = document.getElementById("checkoutForm");

  var cart       = getCart();
  var biayaKurir = 10000;
  var diskon     = 5000;

  // Format Rupiah (manual, tanpa padStart)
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

  // Pad angka jadi 2 digit tanpa padStart
  function pad2(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  // Jika keranjang kosong, kembalikan ke katalog
  if (cart.length === 0) {
    alert("Keranjang kamu kosong! Silakan pilih produk terlebih dahulu.");
    window.location.href = "katalog.html";
    return;
  }

  // Render ringkasan pesanan
  function renderSummary() {
    var subtotal = 0;
    var i;
    for (i = 0; i < cart.length; i++) {
      subtotal += cart[i].price * cart[i].qty;
    }
    var total = Math.max(0, subtotal + biayaKurir - diskon);

    if (checkoutItemsEl) {
      var html = "";
      for (i = 0; i < cart.length; i++) {
        var item = cart[i];
        html += '<div class="baris-barang item-row">' +
          '<div class="gambar-barang item-thumb">' +
            '<img src="' + (item.image || "../assets/images/choco-chip-cookies.png") + '" alt="' + item.name + '">' +
          '</div>' +
          '<div class="info-barang item-meta">' +
            '<div class="nama-barang item-name">' + item.name + '</div>' +
            '<div class="jumlah-barang item-qty">' + item.qty + ' x ' + formatRupiah(item.price) + '</div>' +
          '</div>' +
          '<div class="harga-barang item-price">' + formatRupiah(item.price * item.qty) + '</div>' +
        '</div>';
      }
      checkoutItemsEl.innerHTML = html;
    }

    if (subtotalEl)   subtotalEl.textContent   = formatRupiah(subtotal);
    if (shippingEl)   shippingEl.textContent   = formatRupiah(biayaKurir);
    if (discountEl)   discountEl.textContent   = "- " + formatRupiah(diskon);
    if (grandTotalEl) grandTotalEl.textContent = formatRupiah(total);
  }

  // Pilih Kurir & update ongkir
  if (courierSelect) {
    courierSelect.addEventListener("change", function () {
      var val = courierSelect.value;
      if (val === "instant")       biayaKurir = 25000;
      else if (val === "express")  biayaKurir = 18000;
      else                         biayaKurir = 10000;
      renderSummary();
    });
  }

  // Pilih metode pembayaran (payment cards)
  var paymentCards = document.querySelectorAll(".payment-card");
  var i;
  for (i = 0; i < paymentCards.length; i++) {
    paymentCards[i].addEventListener("click", function () {
      var j;
      for (j = 0; j < paymentCards.length; j++) {
        paymentCards[j].classList.remove("selected");
      }
      this.classList.add("selected");
      var radio = this.querySelector(".payment-radio");
      if (radio) radio.checked = true;
    });
  }

  // Submit form checkout
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var recipientEl = document.getElementById("recipientName");
      var phoneEl     = document.getElementById("phone");
      var addressEl   = document.getElementById("address");
      var cityEl      = document.getElementById("city");

      var recipientName = recipientEl ? recipientEl.value.trim() : "";
      var phone         = phoneEl     ? phoneEl.value.trim()     : "";
      var address       = addressEl   ? addressEl.value.trim()   : "";
      var city          = cityEl      ? cityEl.value.trim()      : "";

      // Cari metode pembayaran terpilih
      var selectedPayment = "QRIS";
      var paymentInputs = document.querySelectorAll('input[name="payment"]');
      var j;
      for (j = 0; j < paymentInputs.length; j++) {
        if (paymentInputs[j].checked) {
          selectedPayment = paymentInputs[j].value;
          break;
        }
      }

      // Ambil teks kurir terpilih
      var courierText = "Reguler";
      if (courierSelect && courierSelect.options && courierSelect.selectedIndex >= 0) {
        courierText = courierSelect.options[courierSelect.selectedIndex].text;
      }

      if (!recipientName || !phone || !address || !city) {
        alert("Harap lengkapi seluruh formulir pengiriman!");
        return;
      }

      // Buat nomor pesanan acak
      var orderNumber = "SJ-" + Math.floor(10000 + Math.random() * 90000);

      var subtotal = 0;
      for (j = 0; j < cart.length; j++) {
        subtotal += cart[j].price * cart[j].qty;
      }
      var total = Math.max(0, subtotal + biayaKurir - diskon);

      // Buat tanggal
      var today  = new Date();
      var bulan  = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
      var tgl    = today.getDate() + " " + bulan[today.getMonth()] + " " + today.getFullYear();
      var jam    = pad2(today.getHours()) + ":" + pad2(today.getMinutes());
      var tanggal = tgl + ", " + jam;

      var orderItems = [];
      for (j = 0; j < cart.length; j++) {
        orderItems.push({
          name:  cart[j].name,
          qty:   cart[j].qty,
          price: cart[j].price,
          image: cart[j].image || "../assets/images/choco-chip-cookies.png"
        });
      }

      var newOrder = {
        id:            orderNumber,
        date:          tanggal,
        items:         orderItems,
        subtotal:      subtotal,
        shipping:      biayaKurir,
        discount:      diskon,
        total:         total,
        status:        "Diproses",
        courier:       courierText,
        paymentMethod: selectedPayment,
        recipient:     recipientName,
        phone:         phone,
        address:       address + ", " + city
      };

      if (typeof saveOrder === "function") {
        saveOrder(newOrder);
      }

      if (typeof clearCart === "function") {
        clearCart();
      }

      window.location.href = "pembayaran-selesai.html?id=" + orderNumber;
    });
  }

  // Render awal
  renderSummary();
});
