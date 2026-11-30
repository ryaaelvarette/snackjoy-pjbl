// =====================================================
// SnackJoy - Login (Murni JS Dasar)
// Tanpa localStorage - pakai variabel global (auth.js)
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var emailEl = document.getElementById("email");
      var passwordEl = document.getElementById("password");

      var email = emailEl ? emailEl.value.trim() : "";
      var password = passwordEl ? passwordEl.value : "";

      if (!email || !password) {
        alert("Harap masukkan email dan kata sandi.");
        return;
      }

      // Set data user ke variabel global (auth.js)
      setUser({
        name: "Arya Dwimulya",
        email: email,
        phone: "083847944871",
        address: "Jl. Tenimbar No.22, Kasin, Kec. Klojen, Kota Malang",
        joinedDate: "November 2026",
        isLoggedIn: true
      });

      alert("Login berhasil! Selamat datang kembali di SnackJoy, Arya!");
      window.location.href = "index-landingpage.html";
    });
  }
});
