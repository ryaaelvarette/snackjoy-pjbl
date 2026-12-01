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

      // Ambil nama dari session jika ada, atau buat dari email
      var userName = "Pengguna";
      try {
        var savedName = sessionStorage.getItem("snack_user_name");
        if (savedName) {
          userName = savedName;
        } else if (email.indexOf("@") !== -1) {
          var prefix = email.split("@")[0];
          userName = prefix.charAt(0).toUpperCase() + prefix.slice(1);
        }
      } catch (e) {}

      // Set data user ke variabel global (auth.js)
      if (typeof setUser === "function") {
        setUser({
          name: userName,
          email: email,
          phone: "083847944871",
          address: "Jl. Tenimbar No.22, Kasin, Kec. Klojen, Kota Malang",
          joinedDate: "November 2026",
          isLoggedIn: true
        });
      }

      alert("Login berhasil! Selamat datang kembali di SnackJoy, " + userName + "!");
      window.location.href = "index-landingpage.html?login=1&name=" + encodeURIComponent(userName);
    });
  }
});
