document.addEventListener("DOMContentLoaded", function () {

  // Pilih Kategori (tombol aktif)
  var cats = document.querySelectorAll(".tombol-kategori, .cat");
  var i;
  for (i = 0; i < cats.length; i++) {
    cats[i].addEventListener("click", function () {
      var j;
      for (j = 0; j < cats.length; j++) {
        cats[j].classList.remove("aktif");
        cats[j].classList.remove("active");
      }
      this.classList.add("aktif");
      this.classList.add("active");
    });
  }

  // Tombol Suka / Wishlist
  var wishBtns = document.querySelectorAll(".tombol-suka, .wish");
  for (i = 0; i < wishBtns.length; i++) {
    wishBtns[i].addEventListener("click", function (e) {
      e.preventDefault();
      this.classList.toggle("on");
      if (this.classList.contains("on")) {
        this.textContent = "♥";
      } else {
        this.textContent = "♡";
      }
    });
  }

  // Cari elemen ancestor dengan class tertentu
  function findAncestor(el, cls1, cls2) {
    while (el && el.parentElement) {
      el = el.parentElement;
      if (el.classList && (el.classList.contains(cls1) || el.classList.contains(cls2))) return el;
    }
    return null;
  }

  // Tambah ke Keranjang
  var addBtns = document.querySelectorAll(".tombol-beli, .add");
  for (i = 0; i < addBtns.length; i++) {
    addBtns[i].addEventListener("click", function () {
      var id   = Number(this.getAttribute("data-id")) || 1;
      var card = findAncestor(this, "kartu-produk", "card");
      var prod = null;

      if (typeof getProductById === "function") {
        prod = getProductById(id);
      }

      if (typeof addToCart === "function") {
        addToCart({
          id:       prod ? prod.id       : id,
          name:     prod ? prod.name     : (card && card.querySelector("h3") ? card.querySelector("h3").textContent.trim() : "Camilan SnackJoy"),
          price:    prod ? prod.price    : 24500,
          oldPrice: prod ? prod.oldPrice : 35000,
          category: prod ? prod.category : "Camilan",
          image:    prod ? prod.image    : "../assets/images/choco-chip-cookies.png"
        });
      }
    });
  }

});
