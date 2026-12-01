// =====================================================
// SnackJoy - Pembaca Data Produk
// Data produk TIDAK disimpan di file JS ini.
// Data produk ada di: data/produk.html
// File ini hanya membaca data tersebut lalu mengubahnya
// menjadi SNACKJOY_PRODUCTS agar bisa dipakai semua halaman.
// =====================================================

var SNACKJOY_PRODUCTS = [];

// Ubah teks "A|B|C" menjadi array ["A", "B", "C"]
function pecahDaftarProduk(teks) {
  var hasil = [];
  if (!teks) return hasil;
  var bagian = teks.split("|");
  var i;
  for (i = 0; i < bagian.length; i++) {
    var nilai = bagian[i].trim();
    if (nilai !== "") hasil.push(nilai);
  }
  return hasil;
}

// Baca file data/produk.html
function bacaDataProduk() {
  var isi = "";
  try {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "../data/produk.html", false);
    if (xhr.overrideMimeType) {
      xhr.overrideMimeType("text/html; charset=utf-8");
    }
    xhr.send(null);
    if (xhr.status === 200 || xhr.status === 0) {
      isi = xhr.responseText || "";
    }
  } catch (e) {
    isi = "";
  }

  if (!isi) {
    console.error("Data produk gagal dibaca dari ../data/produk.html");
    return [];
  }

  var dokumen = new DOMParser().parseFromString(isi, "text/html");
  var daftar = dokumen.querySelectorAll("article.produk");
  var hasil = [];
  var i;

  for (i = 0; i < daftar.length; i++) {
    var el = daftar[i];
    var descEl = el.querySelector(".deskripsi");

    hasil.push({
      id:           Number(el.getAttribute("data-id")) || (i + 1),
      name:         el.getAttribute("data-nama") || "",
      category:     el.getAttribute("data-kategori") || "",
      price:        Number(el.getAttribute("data-harga")) || 0,
      oldPrice:     Number(el.getAttribute("data-harga-lama")) || 0,
      rating:       Number(el.getAttribute("data-rating")) || 0,
      reviewsCount: Number(el.getAttribute("data-ulasan")) || 0,
      weight:       el.getAttribute("data-berat") || "",
      shelfLife:    el.getAttribute("data-kedaluwarsa") || "",
      emoji:        el.getAttribute("data-emoji") || "🍪",
      badge:        el.getAttribute("data-badge") || "",
      image:        el.getAttribute("data-gambar") || "",
      gallery:      pecahDaftarProduk(el.getAttribute("data-galeri")),
      variants:     pecahDaftarProduk(el.getAttribute("data-varian")),
      sizes:        pecahDaftarProduk(el.getAttribute("data-ukuran")),
      desc:         descEl ? descEl.textContent.trim() : ""
    });
  }

  return hasil;
}

function getProductById(id) {
  var numId = Number(id);
  var i;
  for (i = 0; i < SNACKJOY_PRODUCTS.length; i++) {
    if (SNACKJOY_PRODUCTS[i].id === numId) {
      return SNACKJOY_PRODUCTS[i];
    }
  }
  return SNACKJOY_PRODUCTS[0];
}

function getProductByName(name) {
  if (!name) return null;
  var clean = name.toLowerCase().trim();
  var i, p;
  for (i = 0; i < SNACKJOY_PRODUCTS.length; i++) {
    p = SNACKJOY_PRODUCTS[i];
    if (p.name.toLowerCase().trim() === clean) return p;
    if (clean.indexOf(p.name.toLowerCase().trim()) !== -1) return p;
    if (p.name.toLowerCase().trim().indexOf(clean) !== -1) return p;
  }
  return null;
}

// Jalankan saat file ini dimuat
SNACKJOY_PRODUCTS = bacaDataProduk();
