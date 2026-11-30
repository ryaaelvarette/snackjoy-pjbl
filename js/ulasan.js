// =====================================================
// SnackJoy - Ulasan Pelanggan (Murni JS Dasar)
// Fungsi: tampil ulasan, filter, tambah ulasan via modal,
//         star rating picker, tombol "Membantu"
// Tanpa localStorage - data disimpan di variabel array
// =====================================================

// === DATA ULASAN DEFAULT (in-memory) ===
var reviews = [
  {
    id: 1,
    name: "Siti Rahmawati",
    rating: 5,
    date: "24 Nov 2026",
    variant: "Original (350g)",
    text: "Cookies-nya renyah banget dan cokelatnya kerasa lumer di mulut! Manisnya pas nggak bikin enek. Pengemasan sangat rapi dengan bubble wrap tebal.",
    helpful: 18,
    verified: true,
    hasPhoto: true,
    photo: "../assets/images/choco-chip-cookies.png"
  },
  {
    id: 2,
    name: "Budi Santoso",
    rating: 5,
    date: "23 Nov 2026",
    variant: "Double Choco (350g)",
    text: "Pengiriman cepat sampai ke Malang cuma 1 hari. Anak-anak di rumah langsung habiskan satu toples. Pasti repeat order lagi camilan ini!",
    helpful: 12,
    verified: true,
    hasPhoto: true,
    photo: "../assets/images/Ultra Fudgy Double Chocolate Cookies _ Gooey Lava Center Recipe.jpg"
  },
  {
    id: 3,
    name: "Amanda Lestari",
    rating: 4,
    date: "21 Nov 2026",
    variant: "Original (350g)",
    text: "Rasa enak banget, packaging lucu dan aman. Sedikit ada remahan di bawah toples tapi wajar untuk cookies renyah. Sukses terus SnackJoy!",
    helpful: 7,
    verified: true,
    hasPhoto: false,
    photo: ""
  },
  {
    id: 4,
    name: "Rian Hidayat",
    rating: 5,
    date: "19 Nov 2026",
    variant: "Matcha Choco (350g)",
    text: "Varian matcha choco the best! Aroma matcha wangi dan rasa cokelatnya berasa premium. Rekomendasi buat teman ngopi santai sore.",
    helpful: 9,
    verified: true,
    hasPhoto: true,
    photo: "../assets/images/download (6).jpg"
  },
  {
    id: 5,
    name: "Dewi Anggraini",
    rating: 5,
    date: "18 Nov 2026",
    variant: "Original (350g)",
    text: "Beli 3 toples langsung dapat promo voucher hemat. Produk fresh dan wangi baru dipanggang. Pelayanan admin juga ramah dan responsif.",
    helpful: 5,
    verified: true,
    hasPhoto: false,
    photo: ""
  }
];

// === STATE ===
var currentFilter  = "semua";
var selectedRating = 5;

document.addEventListener("DOMContentLoaded", function () {
  var reviewsListEl   = document.getElementById("reviewsList");
  var filterPills     = document.querySelectorAll(".pill-filter");
  var totalCountEl    = document.getElementById("totalReviewsCount");
  var modalOverlay    = document.getElementById("reviewModal");
  var openModalBtn    = document.getElementById("btnOpenReviewModal");
  var closeModalBtn   = document.getElementById("closeModal");
  var reviewForm      = document.getElementById("reviewForm");
  var starsPicker     = document.querySelectorAll(".star-rating-select span");
  var i;

  // === Render Ringkasan Rating ===
  function renderRatingSummary() {
    var total = reviews.length;
    if (totalCountEl) totalCountEl.textContent = total + " ulasan";

    var counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    var i;
    for (i = 0; i < reviews.length; i++) {
      var r = reviews[i].rating;
      if (counts[r] !== undefined) counts[r]++;
    }

    for (i = 1; i <= 5; i++) {
      var countEl = document.getElementById("count" + i);
      var barEl   = document.getElementById("bar"   + i);
      if (countEl) countEl.textContent = counts[i];
      if (barEl) {
        var pct = total > 0 ? (counts[i] / total * 100) : 0;
        barEl.style.width = pct + "%";
      }
    }
  }

  // === Render Daftar Ulasan ===
  function renderReviews() {
    var filtered = [];
    var i, r;
    for (i = 0; i < reviews.length; i++) {
      r = reviews[i];
      if (currentFilter === "5" && r.rating !== 5) continue;
      if (currentFilter === "4" && r.rating !== 4) continue;
      if (currentFilter === "foto" && !r.hasPhoto) continue;
      filtered.push(r);
    }

    // Jika filter "terbaru", balik urutan
    if (currentFilter === "terbaru") {
      var reversed = [];
      for (i = filtered.length - 1; i >= 0; i--) {
        reversed.push(filtered[i]);
      }
      filtered = reversed;
    }

    if (!reviewsListEl) return;

    if (filtered.length === 0) {
      reviewsListEl.innerHTML = '<div style="background:#fff;padding:40px;border-radius:16px;text-align:center;border:1px solid #e5dfd8;">' +
        '<div style="font-size:40px;margin-bottom:8px;">💬</div>' +
        '<h3 style="color:#3D1F0D;font-size:16px;font-weight:800;margin-bottom:4px;">Belum Ada Ulasan</h3>' +
        '<p style="color:#8A6F5C;font-size:13px;">Jadilah orang pertama yang mengulas pada kategori ini!</p>' +
      '</div>';
      return;
    }

    var html = "";
    for (i = 0; i < filtered.length; i++) {
      r = filtered[i];
      var initial = r.name.trim().charAt(0).toUpperCase();
      var stars = "";
      var j;
      for (j = 0; j < r.rating; j++) stars += "★";
      for (j = r.rating; j < 5; j++) stars += "☆";

      var verifiedHtml = r.verified
        ? '<span class="tanda-terverifikasi verified-tag">✓ Pembeli Terverifikasi</span>'
        : "";

      var photoHtml = "";
      if (r.hasPhoto && r.photo) {
        photoHtml = '<div class="foto-lampiran review-photos">' +
          '<div class="kotak-foto-lampiran review-photo-item">' +
            '<img src="' + r.photo + '" alt="Foto Ulasan">' +
          '</div>' +
        '</div>';
      }

      html += '<article class="kartu-ulasan review-card" data-id="' + r.id + '">' +
        '<div class="kepala-kartu-ulasan review-card-header">' +
          '<div class="profil-pengulas reviewer-profile">' +
            '<div class="foto-pengulas reviewer-avatar">' + initial + '</div>' +
            '<div class="info-pengulas reviewer-info">' +
              '<strong>' + r.name + ' ' + verifiedHtml + '</strong>' +
              '<span class="tanggal-ulasan review-date">' + r.date + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="baris-bintang-ulasan review-stars-row">' +
          '<div class="bintang-kuning stars">' + stars + '</div>' +
          '<span class="varian-diulas review-variant">Varian: ' + (r.variant || "Original (350g)") + '</span>' +
        '</div>' +
        '<p class="teks-ulasan review-body">' + r.text + '</p>' +
        photoHtml +
        '<div class="kaki-kartu-ulasan review-card-footer">' +
          '<button class="tombol-membantu btn-helpful" data-id="' + r.id + '">👍 Membantu (' + (r.helpful || 0) + ')</button>' +
          '<span>Apakah ulasan ini bermanfaat untukmu?</span>' +
        '</div>' +
      '</article>';
    }

    reviewsListEl.innerHTML = html;

    // Pasang event "Membantu"
    var helpBtns = document.querySelectorAll(".btn-helpful");
    for (i = 0; i < helpBtns.length; i++) {
      helpBtns[i].addEventListener("click", function () {
        var id = Number(this.getAttribute("data-id"));
        var k;
        for (k = 0; k < reviews.length; k++) {
          if (reviews[k].id === id) {
            reviews[k].helpful = (reviews[k].helpful || 0) + 1;
            this.innerHTML = "👍 Membantu (" + reviews[k].helpful + ")";
            this.classList.add("active");
            break;
          }
        }
      });
    }
  }

  // === Filter Pills ===
  for (i = 0; i < filterPills.length; i++) {
    filterPills[i].addEventListener("click", function () {
      var j;
      for (j = 0; j < filterPills.length; j++) {
        filterPills[j].classList.remove("active");
      }
      this.classList.add("active");
      currentFilter = this.getAttribute("data-filter");
      renderReviews();
    });
  }

  // === Buka / Tutup Modal ===
  if (openModalBtn && modalOverlay) {
    openModalBtn.addEventListener("click", function () {
      modalOverlay.style.display = "flex";
    });
  }
  if (closeModalBtn && modalOverlay) {
    closeModalBtn.addEventListener("click", function () {
      modalOverlay.style.display = "none";
    });
  }
  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) modalOverlay.style.display = "none";
    });
  }

  // === Star Picker di Modal ===
  for (i = 0; i < starsPicker.length; i++) {
    starsPicker[i].addEventListener("click", function () {
      selectedRating = Number(this.getAttribute("data-value"));
      var j;
      for (j = 0; j < starsPicker.length; j++) {
        var val = Number(starsPicker[j].getAttribute("data-value"));
        if (val <= selectedRating) {
          starsPicker[j].classList.add("selected");
        } else {
          starsPicker[j].classList.remove("selected");
        }
      }
    });
  }

  // === Submit Ulasan ===
  if (reviewForm) {
    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Ambil nama dari user login atau dari input manual
      var user = (typeof getUser === "function") ? getUser() : null;
      var authorEl  = document.getElementById("reviewAuthor");
      var contentEl = document.getElementById("reviewContent");
      var variantEl = document.getElementById("reviewVariantSelect");
      var photoEl   = document.getElementById("reviewPhotoCheck");

      var name    = user ? user.name : (authorEl ? authorEl.value.trim() : "Pelanggan SnackJoy");
      var text    = contentEl ? contentEl.value.trim() : "";
      var variant = variantEl ? variantEl.value : "Original (350g)";
      var withPhoto = photoEl ? photoEl.checked : false;

      if (!name) name = "Pelanggan SnackJoy";

      if (!text) {
        alert("Harap tulis isi ulasan Anda.");
        return;
      }

      // Buat ID unik berdasarkan panjang array + 1
      var newId = reviews.length + 1;

      // Tentukan foto jika dipilih
      var photoUrl = "";
      if (withPhoto) {
        if (variant && variant.toLowerCase().indexOf("double choco") !== -1) {
          photoUrl = "../assets/images/Ultra Fudgy Double Chocolate Cookies _ Gooey Lava Center Recipe.jpg";
        } else if (variant && variant.toLowerCase().indexOf("matcha") !== -1) {
          photoUrl = "../assets/images/download (6).jpg";
        } else {
          photoUrl = "../assets/images/choco-chip-cookies.png";
        }
      }

      var newReview = {
        id:       newId,
        name:     name,
        rating:   selectedRating,
        date:     "Hari ini",
        variant:  variant,
        text:     text,
        helpful:  0,
        verified: true,
        hasPhoto: withPhoto,
        photo:    photoUrl
      };

      // Tambahkan ke awal array
      reviews.unshift(newReview);

      // Update tampilan
      renderRatingSummary();
      renderReviews();

      // Tutup modal & reset form
      if (modalOverlay) modalOverlay.style.display = "none";
      reviewForm.reset();

      // Reset star picker ke default 5
      selectedRating = 5;
      for (var k = 0; k < starsPicker.length; k++) {
        starsPicker[k].classList.add("selected");
      }

      alert("Terima kasih! Ulasan kamu berhasil dikirim dan dipublikasikan.");
    });
  }

  // === Render Awal ===
  renderRatingSummary();
  renderReviews();
});
