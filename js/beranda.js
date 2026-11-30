document.addEventListener("DOMContentLoaded", function () {

  // === Pilih Kategori (tombol aktif) ===
  var cats = document.querySelectorAll(".cat");
  var i;
  for (i = 0; i < cats.length; i++) {
    cats[i].addEventListener("click", function () {
      var j;
      for (j = 0; j < cats.length; j++) {
        cats[j].classList.remove("active");
      }
      this.classList.add("active");
    });
  }

  var wishBtns = document.querySelectorAll(".wish");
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

  // Cari elemen ancestor dengan class tertentu (pengganti closest)
  function findAncestor(el, cls) {
    while (el && el.parentElement) {
      el = el.parentElement;
      if (el.classList && el.classList.contains(cls)) return el;
    }
    return null;
  }

  // === Tambah ke Keranjang ===
  var addBtns = document.querySelectorAll(".add");
  for (i = 0; i < addBtns.length; i++) {
    addBtns[i].addEventListener("click", function () {
      var id   = Number(this.getAttribute("data-id")) || 1;
      var card = findAncestor(this, "card");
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
