// =====================================================
// SnackJoy - Daftar / Register (Murni JS Dasar)
// Tanpa localStorage - data disimpan di variabel global
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  var registerForm = document.getElementById("registerForm");
  var toggleButtons = document.querySelectorAll(".tombol-intip-sandi, .toggle-password");
  var i;

  // Toggle visibilitas password
  for (i = 0; i < toggleButtons.length; i++) {
    toggleButtons[i].addEventListener("click", function () {
      var targetId = this.getAttribute("data-target");
      var targetInput = document.getElementById(targetId);
      if (!targetInput) return;

      if (targetInput.type === "password") {
        targetInput.type = "text";
        this.textContent = "🙈";
      } else {
        targetInput.type = "password";
        this.textContent = "👁️";
      }
    });
  }

  // Handle submit form registrasi
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var fullNameEl = document.getElementById("fullName");
      var emailEl = document.getElementById("email");
      var whatsappEl = document.getElementById("whatsapp");
      var passwordEl = document.getElementById("password");
      var confirmPasswordEl = document.getElementById("confirmPassword");
      var termsEl = document.getElementById("terms");

      var fullName = fullNameEl ? fullNameEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";
      var whatsapp = whatsappEl ? whatsappEl.value.trim() : "";
      var password = passwordEl ? passwordEl.value : "";
      var confirmPassword = confirmPasswordEl ? confirmPasswordEl.value : "";
      var terms = termsEl ? termsEl.checked : false;

      if (!fullName || !email || !whatsapp || !password || !confirmPassword) {
        alert("Harap lengkapi semua data formulir pendaftaran.");
        return;
      }

      if (password.length < 6) {
        alert("Kata sandi minimal harus 6 karakter.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Konfirmasi kata sandi tidak cocok dengan kata sandi!");
        return;
      }

      if (!terms) {
        alert("Anda harus menyetujui Syarat & Ketentuan untuk mendaftar.");
        return;
      }

      // Simpan ke variabel global user (auth.js)
      var today = new Date();
      var bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
      var joinedDate = bulan[today.getMonth()] + " " + today.getFullYear();

      if (typeof setUser === "function") {
        setUser({
          name: fullName,
          email: email,
          phone: whatsapp,
          address: "Jl. Tenimbar No.22, Kasin, Kec. Klojen, Kota Malang",
          joinedDate: joinedDate,
          isLoggedIn: true
        });
      }

      alert("Pendaftaran berhasil!\nSelamat datang di SnackJoy, " + fullName + "!\nKamu sudah otomatis masuk.");
      window.location.href = "index-landingpage.html?login=1&name=" + encodeURIComponent(fullName);
    });
  }
});
