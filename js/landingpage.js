// =====================================================
// SnackJoy - Landing Page (Murni JS Dasar)
// Fungsi: render produk berdasarkan kategori (pills),
//         pencarian, keranjang, like, counter statistik,
//         scroll reveal, navbar scroll & burger menu
// =====================================================

// === STATE ===
var activeCat = "Cookies";
var searchKey = "";
var likedSet  = [];

// Cek apakah ID sudah di-like
function sudahLiked(id) {
  var i;
  for (i = 0; i < likedSet.length; i++) {
    if (likedSet[i] === id) return true;
  }
  return false;
}

// Toggle like
function toggleLiked(id) {
  var i;
  for (i = 0; i < likedSet.length; i++) {
    if (likedSet[i] === id) {
      likedSet.splice(i, 1);
      return;
    }
  }
  likedSet.push(id);
}

// Format Rupiah
function formatRp(n) {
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
function renderProducts() {
  var gridEl  = document.getElementById("productGrid");
  var emptyEl = document.getElementById("emptyMsg");
  if (!gridEl) return;

  var i, p;
  var result = [];

  if (searchKey.trim() !== "") {
    for (i = 0; i < SNACKJOY_PRODUCTS.length; i++) {
      p = SNACKJOY_PRODUCTS[i];
      if (p.name.toLowerCase().indexOf(searchKey.toLowerCase()) !== -1) {
        result.push(p);
      }
    }
  } else {
    for (i = 0; i < SNACKJOY_PRODUCTS.length; i++) {
      p = SNACKJOY_PRODUCTS[i];
      if (p.category === activeCat) {
        result.push(p);
      }
    }
  }

  if (emptyEl) {
    emptyEl.hidden = result.length > 0;
  }

  var html = "";
  for (i = 0; i < result.length; i++) {
    p = result[i];
    var likedClass = sudahLiked(p.id) ? " liked" : "";
    var imgHtml = p.image
      ? '<img src="' + p.image + '" alt="' + p.name + '">'
      : '<span class="emoji">' + (p.emoji || "🍪") + '</span>';

    html += '<article class="kartu-produk card">' +
      '<div class="gambar-produk card-img" onclick="window.location.href=\'detail-produk.html?id=' + p.id + '\'" style="cursor:pointer;">' +
        '<button class="tombol-suka heart' + likedClass + '" data-id="' + p.id + '" aria-label="Suka" onclick="event.stopPropagation()">♥</button>' +
        imgHtml +
      '</div>' +
      '<div class="detail-produk card-body">' +
        '<div class="kategori-produk card-cat">' + p.category + '</div>' +
        '<h3 class="nama-produk card-name"><a href="detail-produk.html?id=' + p.id + '" style="color:inherit;text-decoration:none;">' + p.name + '</a></h3>' +
        '<div class="rating-produk card-rate"><span class="bintang star">★</span> ' + p.rating + ' · ' + p.reviewsCount + ' ulasan</div>' +
        '<div class="harga-produk card-price">' + formatRp(p.price) + ' <s>' + formatRp(p.oldPrice) + '</s></div>' +
        '<button class="tombol-beli add-btn" data-id="' + p.id + '">+ Keranjang</button>' +
      '</div>' +
    '</article>';
  }

  gridEl.innerHTML = html;

  var cards = gridEl.querySelectorAll(".card");
  for (i = 0; i < cards.length; i++) {
    (function (card, idx) {
      setTimeout(function () {
        card.classList.add("show");
      }, 80 * idx + 30);
    })(cards[i], i);
  }
}

// === COUNTER STATISTIK ===
function jalankanCounter() {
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

// === SCROLL REVEAL ===
function initReveal() {
  var revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  function periksaVisible() {
    var i;
    for (i = 0; i < revealEls.length; i++) {
      var rect = revealEls[i].getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        revealEls[i].classList.add("show");
      }
    }
  }

  window.addEventListener("scroll", periksaVisible);
  periksaVisible();
}

// === TOAST ===
var toastTimerLP;
function tampilToast(msg) {
  var toastDiv = document.getElementById("toast");
  if (!toastDiv) return;
  toastDiv.textContent = msg;
  toastDiv.classList.add("show");
  if (toastTimerLP) clearTimeout(toastTimerLP);
  toastTimerLP = setTimeout(function () {
    toastDiv.classList.remove("show");
  }, 2200);
}

// === INIT SAAT DOM SIAP ===
document.addEventListener("DOMContentLoaded", function () {
  var pillsCont = document.getElementById("pills");
  var searchInp = document.getElementById("searchInput");
  var navBar    = document.getElementById("navbar");
  var burgerBtn = document.getElementById("burger");
  var navLinks  = document.getElementById("navLinks");
  var gridEl    = document.getElementById("productGrid");

  // Render awal
  renderProducts();
  setTimeout(jalankanCounter, 700);
  initReveal();

  // === KATEGORI (PILLS) ===
  if (pillsCont) {
    pillsCont.addEventListener("click", function (e) {
      var pill = e.target;
      while (pill && !pill.classList.contains("pill")) {
        if (pill === pillsCont) { pill = null; break; }
        pill = pill.parentElement;
      }
      if (!pill) return;

      var allPills = pillsCont.querySelectorAll(".pill, .tombol-kategori");
      var i;
      for (i = 0; i < allPills.length; i++) {
        allPills[i].classList.remove("active");
        allPills[i].classList.remove("aktif");
      }
      pill.classList.add("active");
      pill.classList.add("aktif");
      activeCat = pill.getAttribute("data-cat") || "Cookies";
      if (searchInp) {
        searchInp.value = "";
        searchKey = "";
      }
      renderProducts();
    });
  }

  // === PENCARIAN ===
  if (searchInp) {
    searchInp.addEventListener("input", function (e) {
      searchKey = e.target.value.trim();
      renderProducts();
    });
  }

  // === KLIK DI GRID (Keranjang & Like) ===
  if (gridEl) {
    gridEl.addEventListener("click", function (e) {
      // Tambah keranjang
      var addBtn = e.target;
      while (addBtn && !addBtn.classList.contains("add-btn")) {
        if (addBtn === gridEl) { addBtn = null; break; }
        addBtn = addBtn.parentElement;
      }
      if (addBtn) {
        var id = Number(addBtn.getAttribute("data-id"));
        var i, prod = null;
        for (i = 0; i < SNACKJOY_PRODUCTS.length; i++) {
          if (SNACKJOY_PRODUCTS[i].id === id) {
            prod = SNACKJOY_PRODUCTS[i];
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
          tampilToast((prod ? prod.name : "Produk") + " ditambahkan ke keranjang 🛒");
        }
        return;
      }

      // Like/Unlike
      var heartBtn = e.target;
      while (heartBtn && !heartBtn.classList.contains("heart")) {
        if (heartBtn === gridEl) { heartBtn = null; break; }
        heartBtn = heartBtn.parentElement;
      }
      if (heartBtn) {
        var heartId = Number(heartBtn.getAttribute("data-id"));
        toggleLiked(heartId);
        heartBtn.classList.toggle("liked");
      }
    });
  }

  // === NAVBAR SCROLL ===
  if (navBar) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 10) {
        navBar.classList.add("scrolled");
      } else {
        navBar.classList.remove("scrolled");
      }
    });
  }

  // === BURGER MENU ===
  if (burgerBtn && navLinks) {
    burgerBtn.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });

    var navLinkItems = navLinks.querySelectorAll("a");
    var i;
    for (i = 0; i < navLinkItems.length; i++) {
      navLinkItems[i].addEventListener("click", function () {
        var allLinks = navLinks.querySelectorAll("a");
        var j;
        for (j = 0; j < allLinks.length; j++) {
          allLinks[j].classList.remove("active");
        }
        this.classList.add("active");
        navLinks.classList.remove("open");
      });
    }
  }
});
