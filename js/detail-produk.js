// =====================================================
// SnackJoy - Detail Produk (Murni JS Dasar)
// Fungsi: tampil data produk dari URL ?id=,
//         galeri thumbnail, pilih varian/ukuran,
//         qty stepper, tambah keranjang, beli sekarang
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

  // Ambil ID produk dari URL (?id=...)
  var urlSearch = window.location.search;
  var productId = 1;
  var i;
  if (urlSearch) {
    var parts = urlSearch.substring(1).split("&");
    for (i = 0; i < parts.length; i++) {
      var pair = parts[i].split("=");
      if (pair[0] === "id") {
        productId = pair[1];
        break;
      }
    }
  }

  // Dapatkan data produk
  var currentProduct = (typeof getProductById === "function")
    ? getProductById(productId)
    : {
        id: 1,
        name: "Choco Chip Cookies Premium",
        category: "Cookies",
        price: 24500,
        oldPrice: 35000,
        rating: 4.9,
        reviewsCount: 128,
        weight: "350g",
        image: "../assets/images/choco-chip-cookies.png",
        gallery: ["../assets/images/choco-chip-cookies.png"],
        desc: "Cookies premium dengan potongan cokelat Belgia melimpah.",
        variants: ["Original", "Double Choco"],
        sizes: ["250g", "350g"]
      };

  // Format Rupiah
  function formatRupiah(n) {
    var angka = n || 0;
    var str   = angka.toString();
    var result = "";
    var count  = 0;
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

  // === Isi Elemen Halaman ===
  var titleEl        = document.getElementById("productTitle");
  var catTagEl       = document.getElementById("productCategoryTag");
  var bcCatEl        = document.getElementById("bcCategory");
  var bcNameEl       = document.getElementById("bcProductName");
  var priceEl        = document.getElementById("productPrice");
  var oldPriceEl     = document.getElementById("productOldPrice");
  var discountEl     = document.getElementById("productDiscount");
  var ratingEl       = document.getElementById("productRating");
  var reviewCountEl  = document.getElementById("productReviewCount");
  var descEl         = document.getElementById("productDescription");
  var mainImgEl      = document.getElementById("mainImg");

  if (titleEl)      titleEl.textContent      = currentProduct.name;
  if (catTagEl)     catTagEl.textContent     = currentProduct.category;
  if (bcCatEl) {
    bcCatEl.textContent = currentProduct.category;
    bcCatEl.href = "katalog.html";
  }
  if (bcNameEl)     bcNameEl.textContent     = currentProduct.name;
  if (priceEl)      priceEl.textContent      = formatRupiah(currentProduct.price);
  if (oldPriceEl)   oldPriceEl.textContent   = formatRupiah(currentProduct.oldPrice);
  if (discountEl && currentProduct.oldPrice) {
    var discPct = Math.round(((currentProduct.oldPrice - currentProduct.price) / currentProduct.oldPrice) * 100);
    discountEl.textContent = "-" + discPct + "%";
  }
  if (ratingEl)      ratingEl.textContent      = currentProduct.rating || "4.9";
  if (reviewCountEl) reviewCountEl.textContent = (currentProduct.reviewsCount || 100) + " ulasan";
  if (descEl && currentProduct.desc) descEl.textContent = currentProduct.desc;
  if (mainImgEl && currentProduct.image) mainImgEl.src = currentProduct.image;

  // === Render Varian Rasa ===
  var variantsContainer = document.getElementById("variantsContainer");
  if (variantsContainer && currentProduct.variants) {
    var htmlV = "";
    for (i = 0; i < currentProduct.variants.length; i++) {
      htmlV += '<button class="tombol-pilihan chip' + (i === 0 ? " selected" : "") + '">' + currentProduct.variants[i] + '</button>';
    }
    variantsContainer.innerHTML = htmlV;
  }

  // === Render Ukuran Kemasan ===
  var sizesContainer = document.getElementById("sizesContainer");
  if (sizesContainer && currentProduct.sizes) {
    var htmlS = "";
    for (i = 0; i < currentProduct.sizes.length; i++) {
      htmlS += '<button class="tombol-pilihan chip' + (i === 0 ? " selected" : "") + '">' + currentProduct.sizes[i] + '</button>';
    }
    sizesContainer.innerHTML = htmlS;
  }

  // === Handle Chip Selection (Varian & Ukuran) ===
  var chipGroups = document.querySelectorAll(".chips");
  for (i = 0; i < chipGroups.length; i++) {
    chipGroups[i].addEventListener("click", function (e) {
      var chip = e.target;
      if (!chip.classList.contains("chip")) return;
      var allChips = this.querySelectorAll(".chip");
      var j;
      for (j = 0; j < allChips.length; j++) {
        allChips[j].classList.remove("selected");
      }
      chip.classList.add("selected");
    });
  }

  // === Galeri Thumbnail ===
  var thumbsCont = document.querySelector(".thumbs");
  if (thumbsCont) {
    var gallery = (currentProduct.gallery && currentProduct.gallery.length > 0)
      ? currentProduct.gallery
      : [currentProduct.image];

    var fullGallery = [];
    var j;
    for (j = 0; j < gallery.length; j++) {
      fullGallery.push(gallery[j]);
    }
    while (fullGallery.length < 3) {
      fullGallery.push(currentProduct.image);
    }

    var thumbHtml = "";
    for (j = 0; j < fullGallery.length; j++) {
      thumbHtml += '<button class="kotak-gambar-kecil thumb' + (j === 0 ? " active aktif" : "") + '" type="button">' +
        '<img src="' + fullGallery[j] + '" alt="' + currentProduct.name + ' ' + (j + 1) + '">' +
      '</button>';
    }
    thumbsCont.innerHTML = thumbHtml;

    // Klik thumbnail → ganti gambar utama
    var thumbImgs = thumbsCont.querySelectorAll(".kotak-gambar-kecil img, .thumb img");
    for (j = 0; j < thumbImgs.length; j++) {
      thumbImgs[j].addEventListener("click", function () {
        if (mainImgEl) mainImgEl.src = this.src;
        var allThumbs = thumbsCont.querySelectorAll(".kotak-gambar-kecil, .thumb");
        var k;
        for (k = 0; k < allThumbs.length; k++) {
          allThumbs[k].classList.remove("active");
          allThumbs[k].classList.remove("aktif");
        }
        var parentThumb = this.parentElement;
        if (parentThumb) {
          parentThumb.classList.add("active");
          parentThumb.classList.add("aktif");
        }
      });
    }
  }

  // === Wishlist Toggle ===
  var wishBtn = document.querySelector(".tombol-suka, .wish");
  if (wishBtn) {
    wishBtn.addEventListener("click", function (e) {
      e.preventDefault();
      this.classList.toggle("active");
      this.textContent = this.classList.contains("active") ? "♥" : "♡";
    });
  }

  // === Tabs Deskripsi & Ulasan ===
  var tabs = document.querySelectorAll(".tombol-tab, .tab");
  for (i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
      var allTabs = document.querySelectorAll(".tombol-tab, .tab");
      var j;
      for (j = 0; j < allTabs.length; j++) {
        allTabs[j].classList.remove("active");
        allTabs[j].classList.remove("aktif");
      }
      this.classList.add("active");
      this.classList.add("aktif");
      if (this.textContent.indexOf("Ulasan") !== -1) {
        window.location.href = "ulasan.html";
      }
    });
  }

  // === Quantity Stepper ===
  var qty      = 1;
  var qtyEl    = document.getElementById("qty");
  var minusBtn = document.getElementById("minus");
  var plusBtn  = document.getElementById("plus");

  if (minusBtn && plusBtn && qtyEl) {
    minusBtn.addEventListener("click", function () {
      if (qty > 1) {
        qty--;
        qtyEl.textContent = qty;
      }
    });
    plusBtn.addEventListener("click", function () {
      qty++;
      qtyEl.textContent = qty;
    });
  }

  // Dapatkan opsi yang terpilih (varian & ukuran)
  function getSelectedOptions() {
    var variantEl = variantsContainer ? variantsContainer.querySelector(".chip.selected") : null;
    var sizeEl    = sizesContainer    ? sizesContainer.querySelector(".chip.selected")    : null;
    var selectedFlavor = variantEl ? variantEl.textContent : "Original";
    var selectedSize   = sizeEl    ? sizeEl.textContent   : (currentProduct.weight || "Kemasan Standar");
    return { selectedFlavor: selectedFlavor, selectedSize: selectedSize };
  }

  // === Tombol Tambah ke Keranjang ===
  var addToCartBtn = document.getElementById("btnAddToCart");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", function () {
      var opts = getSelectedOptions();
      if (typeof addToCart === "function") {
        addToCart({
          id:       currentProduct.id,
          name:     currentProduct.name + " (" + opts.selectedFlavor + " - " + opts.selectedSize + ")",
          price:    currentProduct.price,
          oldPrice: currentProduct.oldPrice,
          qty:      qty,
          category: currentProduct.category,
          image:    currentProduct.image
        });
      }
    });
  }

  // === Tombol Beli Sekarang ===
  var buyNowBtn = document.getElementById("btnBuyNow");
  if (buyNowBtn) {
    buyNowBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var opts = getSelectedOptions();
      if (typeof saveCart === "function") {
        saveCart([
          {
            id:       currentProduct.id,
            name:     currentProduct.name + " (" + opts.selectedFlavor + " - " + opts.selectedSize + ")",
            price:    currentProduct.price,
            oldPrice: currentProduct.oldPrice,
            qty:      qty,
            category: currentProduct.category,
            image:    currentProduct.image
          }
        ]);
      }
      window.location.href = "checkout.html";
    });
  }

});
