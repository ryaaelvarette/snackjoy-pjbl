// =====================================================
// SnackJoy - Admin Login (Murni JS Dasar)
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("adminLoginForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var userEl = document.getElementById("adminUser");
      var passEl = document.getElementById("adminPass");

      var user = userEl ? userEl.value.trim() : "";
      var pass = passEl ? passEl.value : "";

      if (!user || !pass) {
        alert("Harap masukkan username dan kata sandi admin!");
        return;
      }

      alert("Login Admin Berhasil! Mengarahkan ke Dashboard Pesanan...");
      window.location.href = "admin-pesanan.html";
    });
  }
});
