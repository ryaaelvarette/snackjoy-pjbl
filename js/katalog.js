// =====================================================
// SnackJoy - Katalog (Murni JS Dasar)
// Fungsi: render produk, filter kategori, pencarian,
//         wishlist toggle, tambah keranjang
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var grid = document.getElementById("productsGrid");
  var searchInput = document.getElementById("searchInput");
  var categoryCheckboxes = document.querySelectorAll('input[name="category"]');
  var applyBtn = document.getElementById("applyFilter");
  var resetBtn = document.getElementById("resetFilter");
  var i;

  // Format harga ke Rupiah
  function rupiah(n) {
    var angka = n || 0;
    var str = angka.toString();
    var result = "";
    var count = 0;
    var j;
    for (j = str.length - 1; j >= 0; j--) {
      result = str[j] + result;
      count++;
      if (count % 3 === 0 && j !== 0) {
        result = "." + result;
      }
    }
    return "Rp " + result;
  }

  // Render produk ke grid
  function renderKatalog() {
    if (!grid) return;

    // Kumpulkan kategori yang dipilih
    var checkedCategories = [];
    for (i = 0; i < categoryCheckboxes.length; i++) {
      if (categoryCheckboxes[i].checked) {
        checkedCategories.push(categoryCheckboxes[i].value.toLowerCase());
      }
    }

    var term = searchInput ? searchInput.value.trim().toLowerCase() : "";

    // Filter produk
    var filtered = [];
    var p, matchCat, matchSearch;
    for (i = 0; i < SNACKJOY_PRODUCTS.length; i++) {
      p = SNACKJOY_PRODUCTS[i];
      matchCat = checkedCategories.length === 0 || checkedCategories.indexOf(p.category.toLowerCase()) !== -1;
      matchSearch = !term || p.name.toLowerCase().indexOf(term) !== -1 || p.category.toLowerCase().indexOf(term) !== -1;
      if (matchCat && matchSearch) {
        filtered.push(p);
      }
    }

    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;padding:60px 20px;text-align:center;background:#fff;border-radius:16px;border:1px solid #e5dfd8;">' +
        '<div style="font-size:48px;margin-bottom:12px;">🔍</div>' +
        '<h3 style="font-size:18px;font-weight:800;color:#3D1F0D;margin-bottom:6px;">Camilan Tidak Ditemukan</h3>' +
        '<p style="color:#8A6F5C;font-size:14px;">Coba gunakan kata kunci lain atau centang kategori lain.</p>' +
        '</div>';
      return;
    }

    var html = "";
    for (i = 0; i < filtered.length; i++) {
      p = filtered[i];
      html += '<article class="kartu-produk product-card" data-id="' + p.id + '" data-category="' + p.category + '" data-price="' + p.price + '" data-name="' + p.name + '">' +
        '<div class="gambar-produk card-thumb">' +
          '<a href="detail-produk.html?id=' + p.id + '">' +
            '<img src="' + p.image + '" alt="' + p.name + '">' +
          '</a>' +
          '<button class="tombol-suka wishlist-btn" aria-label="Tambah favorit" title="Tambah favorit">🤍</button>' +
        '</div>' +
        '<div class="detail-produk card-body">' +
          '<span class="kategori-produk card-category">' + p.category + '</span>' +
          '<h3 class="nama-produk card-title"><a href="detail-produk.html?id=' + p.id + '">' + p.name + '</a></h3>' +
          '<div class="bintang-produk card-rating">' +
            '<span class="bintang star">★</span>' +
            '<span class="teks-ulasan rating-text">' + p.rating + ' · ' + p.reviewsCount + ' ulasan</span>' +
          '</div>' +
          '<div class="harga-produk card-price">' +
            '<span class="harga-sekarang current-price">' + rupiah(p.price) + '</span>' +
            '<span class="harga-coret discount-price">' + rupiah(p.oldPrice) + '</span>' +
          '</div>' +
          '<button class="tombol-beli btn btn-add-cart" data-id="' + p.id + '">+ Keranjang</button>' +
        '</div>' +
      '</article>';
    }
    grid.innerHTML = html;

    // Pasang event listener setelah render
    pasangEventCard();
  }

  // Pasang events pada card
  function pasangEventCard() {
    // Wishlist Toggle
    var wishBtns = document.querySelectorAll(".tombol-suka, .wishlist-btn");
    var j;
    for (j = 0; j < wishBtns.length; j++) {
      wishBtns[j].addEventListener("click", function (e) {
        e.preventDefault();
        this.classList.toggle("aktif");
        this.classList.toggle("active");
        this.textContent = (this.classList.contains("aktif") || this.classList.contains("active")) ? "❤️" : "🤍";
      });
    }

    // Tambah ke keranjang
    var addBtns = document.querySelectorAll(".tombol-beli, .btn-add-cart");
    for (j = 0; j < addBtns.length; j++) {
      addBtns[j].addEventListener("click", function (e) {
        e.preventDefault();
        var id = Number(this.getAttribute("data-id"));
        var prod = getProductById(id);
        if (prod && typeof addToCart === "function") {
          addToCart({
            id:       prod.id,
            name:     prod.name,
            price:    prod.price,
            oldPrice: prod.oldPrice,
            category: prod.category,
            image:    prod.image
          });
        }
        // Feedback visual tombol
        var btn = this;
        var oriText = btn.textContent;
        btn.textContent = "✓ Ditambahkan!";
        btn.style.backgroundColor = "#e07b0a";
        setTimeout(function () {
          btn.textContent = oriText;
          btn.style.backgroundColor = "";
        }, 1000);
      });
    }
  }

  // Tombol Terapkan Filter
  if (applyBtn) {
    applyBtn.addEventListener("click", renderKatalog);
  }

  // Tombol Reset Filter
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      var j;
      for (j = 0; j < categoryCheckboxes.length; j++) {
        categoryCheckboxes[j].checked = true;
      }
      if (searchInput) searchInput.value = "";
      renderKatalog();
    });
  }

  // Auto filter saat checkbox berubah
  for (i = 0; i < categoryCheckboxes.length; i++) {
    categoryCheckboxes[i].addEventListener("change", renderKatalog);
  }

  // Live search
  if (searchInput) {
    searchInput.addEventListener("input", renderKatalog);
  }

  // Render awal
  renderKatalog();
});
