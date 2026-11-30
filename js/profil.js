// =====================================================
// SnackJoy - Profil (Murni JS Dasar)
// Gunakan data dari variabel global snackUser (auth.js)
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  // Ambil user dari variabel global (auth.js)
  var user = getUser();

  // Jika tidak ada user, gunakan data default
  if (!user) {
    user = {
      name: "Arya Dwimulya",
      email: "aryaardyomo02@gmail.com",
      phone: "083847944871",
      address: "Jl. Tenimbar No.22, Kasin, Kec. Klojen, Kota Malang",
      joinedDate: "November 2026",
      isLoggedIn: true
    };
  }

  // Elemen form
  var nameInput    = document.getElementById("profileName");
  var emailInput   = document.getElementById("profileEmail");
  var phoneInput   = document.getElementById("profilePhone");
  var addressInput = document.getElementById("profileAddress");

  // Elemen tampilan
  var displayName        = document.getElementById("displayName");
  var displayEmail       = document.getElementById("displayEmail");
  var displayAvatar      = document.getElementById("displayAvatar");
  var displayMemberSince = document.getElementById("displayMemberSince");

  // Isi input form
  if (nameInput)    nameInput.value    = user.name    || "";
  if (emailInput)   emailInput.value   = user.email   || "";
  if (phoneInput)   phoneInput.value   = user.phone   || "";
  if (addressInput) addressInput.value = user.address || "";

  // Tampilkan info profil
  if (displayName)        displayName.textContent        = user.name || "Pengguna";
  if (displayEmail)       displayEmail.textContent       = user.email || "";
  if (displayMemberSince) displayMemberSince.textContent = "Member SnackJoy sejak " + (user.joinedDate || "2026");
  if (displayAvatar && user.name) {
    displayAvatar.textContent = user.name.trim().charAt(0).toUpperCase();
  }

  // Simpan perubahan profil
  var profileForm = document.getElementById("profileForm");
  if (profileForm) {
    profileForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var updatedUser = {
        name:       nameInput    ? nameInput.value.trim()    : user.name,
        email:      emailInput   ? emailInput.value.trim()   : user.email,
        phone:      phoneInput   ? phoneInput.value.trim()   : user.phone,
        address:    addressInput ? addressInput.value.trim() : user.address,
        joinedDate: user.joinedDate,
        isLoggedIn: true
      };

      setUser(updatedUser);
      alert("Profil berhasil diperbarui!");

      // Update tampilan tanpa reload (karena data di memori)
      if (displayName)   displayName.textContent   = updatedUser.name;
      if (displayEmail)  displayEmail.textContent  = updatedUser.email;
      if (displayAvatar) displayAvatar.textContent = updatedUser.name.trim().charAt(0).toUpperCase();
    });
  }

  // Tombol logout di halaman profil
  var logoutBtn = document.getElementById("pageLogoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      if (confirm("Apakah kamu yakin ingin keluar dari akun?")) {
        logoutUser();
      }
    });
  }
});
