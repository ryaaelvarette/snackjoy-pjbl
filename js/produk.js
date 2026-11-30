// =====================================================
// SnackJoy - Halaman Produk (Murni JS Dasar)
// Fungsi: filter kategori (chip/pill), pencarian,
//         sort, wishlist toggle, tambah keranjang
// =====================================================

// === STATE GLOBAL ===
var currentCategory = "Cookies";
var searchQuery     = "";
var likedIds        = [];

// Cek apakah ID sudah di-like
function isLiked(id) {
  var i;
  for (i = 0; i < likedIds.length; i++) {
    if (likedIds[i] === id) return true;
  }
  return false;
}

// Toggle like
function toggleLike(id) {
  var i;
  for (i = 0; i < likedIds.length; i++) {
    if (likedIds[i] === id) {
      likedIds.splice(i, 1);
      return;
    }
  }
  likedIds.push(id);
}

// Format Rupiah
function rupiahProduk(n) {
  var angka = n || 0;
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

// === RENDER PRODUK ===
function renderProdukList() {
  var productGrid = document.getElementById("productGrid");
  var emptyMsg    = document.getElementById("emptyMsg");
  var sortSelect  = document.getElementById("sortSelect");
  if (!productGrid) return;

  var list = [];
  var i, p;
  for (i = 0; i < SNACKJOY_PRODUCTS.length; i++) {
    p = SNACKJOY_PRODUCTS[i];
    list.push({
      id:     p.id,
      cat:    p.category,
      name:   p.name,
      emoji:  p.emoji || "🍪",
      price:  p.price,
      old:    p.oldPrice,
      rate:   p.rating,
      review: p.reviewsCount,
      image:  p.image
    });
  }

  // Filter kategori atau pencarian
  var result = [];
  for (i = 0; i < list.length; i++) {
    p = list[i];
    if (searchQuery.trim() !== "") {
      if (p.name.toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1) {
        result.push(p);
      }
    } else {
      if (p.cat === currentCategory) {
        result.push(p);
      }
    }
  }

  // Sort
  var sortVal = sortSelect ? sortSelect.value : "terlaris";
  if (sortVal === "termurah") {
    result.sort(function (a, b) { return a.price - b.price; });
  } else if (sortVal === "termahal") {
    result.sort(function (a, b) { return b.price - a.price; });
  } else if (sortVal === "rating") {
    result.sort(function (a, b) { return b.rate - a.rate; });
  }

  if (emptyMsg) {
    emptyMsg.hidden = result.length > 0;
  }

  var html = "";
  for (i = 0; i < result.length; i++) {
    p = result[i];
    var likedClass = isLiked(p.id) ? " liked" : "";
    var imgHtml = p.image
      ? '<img src="' + p.image + '" alt="' + p.name + '">'
      : '<span class="emoji">' + p.emoji + '</span>';

    html += '<article class="kartu-produk card">' +
      '<div class="gambar-produk card-img" onclick="window.location.href=\'detail-produk.html?id=' + p.id + '\'" style="cursor:pointer;">' +
        '<button class="tombol-suka heart' + likedClass + '" data-id="' + p.id + '" aria-label="Suka" onclick="event.stopPropagation()">♥</button>' +
        imgHtml +
      '</div>' +
      '<div class="detail-produk card-body">' +
        '<div class="kategori-produk card-cat">' + p.cat + '</div>' +
        '<h3 class="nama-produk card-name"><a href="detail-produk.html?id=' + p.id + '" style="color:inherit;text-decoration:none;">' + p.name + '</a></h3>' +
        '<div class="rating-produk card-rate"><span class="bintang star">★</span> ' + p.rate + ' · ' + p.review + ' ulasan</div>' +
        '<div class="harga-produk card-price">' + rupiahProduk(p.price) + ' <s>' + rupiahProduk(p.old) + '</s></div>' +
        '<button class="tombol-beli add-btn" data-id="' + p.id + '">+ Keranjang</button>' +
      '</div>' +
    '</article>';
  }
  productGrid.innerHTML = html;

  // Stagger animasi muncul
  var cards = productGrid.querySelectorAll(".card");
  for (i = 0; i < cards.length; i++) {
    (function (card, idx) {
      setTimeout(function () {
        card.classList.add("show");
      }, 80 * idx + 30);
    })(cards[i], i);
  }
}

// === COUNTER STATISTIK ===
function runCounters() {
  var counters = document.querySelectorAll(".count");
  var i;
  for (i = 0; i < counters.length; i++) {
    (function (el) {
      var target   = parseFloat(el.getAttribute("data-target")) || 0;
      var decimal  = Number(el.getAttribute("data-decimal")) || 0;
      var duration = 1400;
      var startTime = null;

      function tick(now) {
        if (!startTime) startTime = now;
        var elapsed  = now - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimal);
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    })(counters[i]);
  }
}

// === ANIMASI SCROLL REVEAL ===
function initScrollReveal() {
  var revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  function checkVisible() {
    var i;
    for (i = 0; i < revealEls.length; i++) {
      var rect = revealEls[i].getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        revealEls[i].classList.add("show");
      }
    }
  }

  window.addEventListener("scroll", checkVisible);
  checkVisible();
}

// === TOAST ===
var toastTimerProduk;
function showToast(msg) {
  var toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  if (toastTimerProduk) clearTimeout(toastTimerProduk);
  toastTimerProduk = setTimeout(function () {
    toastEl.classList.remove("show");
  }, 2200);
}

// === INIT SAAT DOM SIAP ===
document.addEventListener("DOMContentLoaded", function () {
  var pillsEl    = document.getElementById("pills");
  var searchEl   = document.getElementById("searchInput");
  var sortSelect = document.getElementById("sortSelect");
  var productGrid = document.getElementById("productGrid");
  var navbarEl   = document.getElementById("navbar");
  var burgerEl   = document.getElementById("burger");
  var navLinksEl = document.getElementById("navLinks");
  var i;

  // Render awal
  renderProdukList();
  setTimeout(runCounters, 700);
  initScrollReveal();

  // === KATEGORI (PILLS) ===
  if (pillsEl) {
    pillsEl.addEventListener("click", function (e) {
      var pill = e.target;
      while (pill && !pill.classList.contains("pill")) {
        if (pill === pillsEl) { pill = null; break; }
        pill = pill.parentElement;
      }
      if (!pill) return;

      var allPills = pillsEl.querySelectorAll(".pill");
      var j;
      for (j = 0; j < allPills.length; j++) {
        allPills[j].classList.remove("active");
      }
      pill.classList.add("active");
      currentCategory = pill.getAttribute("data-cat") || "Cookies";
      if (searchEl) {
        searchEl.value = "";
        searchQuery = "";
      }
      renderProdukList();
    });
  }

  // === PENCARIAN ===
  if (searchEl) {
    searchEl.addEventListener("input", function (e) {
      searchQuery = e.target.value.trim();
      renderProdukList();
    });
  }

  // === SORT ===
  if (sortSelect) {
    sortSelect.addEventListener("change", renderProdukList);
  }

  // === KLIK KERANJANG & LIKE (Event Delegation) ===
  if (productGrid) {
    productGrid.addEventListener("click", function (e) {
      // Tambah keranjang
      var addBtn = e.target;
      while (addBtn && !addBtn.classList.contains("add-btn")) {
        if (addBtn === productGrid) { addBtn = null; break; }
        addBtn = addBtn.parentElement;
      }
      if (addBtn) {
        var id = Number(addBtn.getAttribute("data-id"));
        var k, prod = null;
        for (k = 0; k < SNACKJOY_PRODUCTS.length; k++) {
          if (SNACKJOY_PRODUCTS[k].id === id) {
            prod = SNACKJOY_PRODUCTS[k];
            break;
          }
        }
        if (typeof addToCart === "function" && prod) {
          addToCart({
            id:       prod.id,
            name:     prod.name,
            price:    prod.price,
            oldPrice: prod.oldPrice,
            category: prod.category,
            image:    prod.image
          });
        } else {
          showToast((prod ? prod.name : "Produk") + " ditambahkan ke keranjang 🛒");
        }
        return;
      }

      // Like/Unlike
      var heartBtn = e.target;
      while (heartBtn && !heartBtn.classList.contains("heart")) {
        if (heartBtn === productGrid) { heartBtn = null; break; }
        heartBtn = heartBtn.parentElement;
      }
      if (heartBtn) {
        var heartId = Number(heartBtn.getAttribute("data-id"));
        toggleLike(heartId);
        heartBtn.classList.toggle("liked");
      }
    });
  }

  // === NAVBAR SCROLL ===
  if (navbarEl) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 10) {
        navbarEl.classList.add("scrolled");
      } else {
        navbarEl.classList.remove("scrolled");
      }
    });
  }

  // === BURGER MENU ===
  if (burgerEl && navLinksEl) {
    burgerEl.addEventListener("click", function () {
      navLinksEl.classList.toggle("open");
    });

    var navLinkItems = navLinksEl.querySelectorAll("a");
    for (i = 0; i < navLinkItems.length; i++) {
      navLinkItems[i].addEventListener("click", function () {
        var allLinks = navLinksEl.querySelectorAll("a");
        var j;
        for (j = 0; j < allLinks.length; j++) {
          allLinks[j].classList.remove("active");
        }
        this.classList.add("active");
        navLinksEl.classList.remove("open");
      });
    }
  }
});
