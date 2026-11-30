// =====================================================
// SnackJoy - Admin Pesanan (Murni JS Dasar)
// Fungsi: filter tab status, klik tombol aksi baris
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var tabBtns   = document.querySelectorAll(".tombol-tab, .tab-btn");
  var orderRows = document.querySelectorAll(".tabel-admin tbody tr, .admin-table tbody tr");
  var i;

  // Filter tab status pesanan
  for (i = 0; i < tabBtns.length; i++) {
    tabBtns[i].addEventListener("click", function () {
      var j;
      for (j = 0; j < tabBtns.length; j++) {
        tabBtns[j].classList.remove("aktif");
        tabBtns[j].classList.remove("active");
      }
      this.classList.add("aktif");
      this.classList.add("active");

      var status = this.getAttribute("data-status");

      for (j = 0; j < orderRows.length; j++) {
        var rowStatus = orderRows[j].getAttribute("data-status");
        if (status === "semua" || rowStatus === status) {
          orderRows[j].style.display = "";
        } else {
          orderRows[j].style.display = "none";
        }
      }
    });
  }

  // Cari elemen ancestor <tr> dari tombol
  function findParentTr(el) {
    while (el && el.tagName) {
      if (el.tagName.toLowerCase() === "tr") return el;
      el = el.parentElement;
    }
    return null;
  }

  // Tombol aksi baris: redirect ke detail pesanan
  var actionBtns = document.querySelectorAll(".tombol-aksi, .btn-action");
  for (i = 0; i < actionBtns.length; i++) {
    actionBtns[i].addEventListener("click", function () {
      var row = findParentTr(this);
      if (!row) return;
      var strongEl = row.querySelector("td strong");
      if (!strongEl) return;
      var orderId = strongEl.textContent.replace("#", "").trim();
      window.location.href = "detail-pesanan.html?id=" + orderId;
    });
  }
});
