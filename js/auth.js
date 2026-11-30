// =====================================================
// SnackJoy - Auth Helper (Murni JS Dasar)
// Data user disimpan di variabel global (in-memory)
// Tanpa localStorage
// =====================================================

// Data user aktif (simulasi login, disimpan di variabel)
var snackUser = {
  name: "Arya Dwimulya",
  email: "aryaardyomo02@gmail.com",
  phone: "083847944871",
  address: "Jl. Tenimbar No.22, Kasin, Kec. Klojen, Kota Malang",
  joinedDate: "November 2026",
  isLoggedIn: true
};

// Ambil data user
function getUser() {
  if (snackUser && snackUser.isLoggedIn) {
    return snackUser;
  }
  return null;
}

// Set/update data user
function setUser(userData) {
  snackUser = userData;
  snackUser.isLoggedIn = true;
  renderNavbarAuth();
}

// Logout user
function logoutUser() {
  snackUser = { isLoggedIn: false };
  alert("Kamu telah berhasil keluar.");
  window.location.href = "index-landingpage.html";
}

// Render tampilan navbar sesuai status login
function renderNavbarAuth() {
  var user = getUser();
  var guestNav = document.getElementById("guestNav");
  var userNav = document.getElementById("userNav");
  var navAvatar = document.getElementById("navAvatar");
  var navUserName = document.getElementById("navUserName");
  var dropdownFullName = document.getElementById("dropdownFullName");
  var dropdownEmail = document.getElementById("dropdownEmail");

  // Update link profil di navbar lain
  var profileLinks = document.querySelectorAll(".profile-btn, .icon-btn.user, [aria-label='Profil Akun'], [aria-label='Profil Pengguna'], [aria-label='Akun']");
  var i;
  for (i = 0; i < profileLinks.length; i++) {
    if (user && user.name) {
      profileLinks[i].href = "profil.html";
      profileLinks[i].title = "Profil: " + user.name;
    } else {
      profileLinks[i].href = "login.html";
    }
  }

  if (!guestNav || !userNav) return;

  if (user && user.name) {
    guestNav.style.display = "none";
    userNav.style.display = "block";

    var initial = user.name.trim().charAt(0).toUpperCase();
    var nameParts = user.name.trim().split(" ");
    var firstName = nameParts[0];

    if (navAvatar) navAvatar.textContent = initial;
    if (navUserName) navUserName.textContent = firstName;
    if (dropdownFullName) dropdownFullName.textContent = user.name;
    if (dropdownEmail) dropdownEmail.textContent = user.email || "member@snackjoy.id";
  } else {
    guestNav.style.display = "flex";
    userNav.style.display = "none";
  }
}

// Jalankan saat DOM siap
document.addEventListener("DOMContentLoaded", function () {
  renderNavbarAuth();

  // Toggle dropdown profil
  var menuBtn = document.getElementById("profileMenuBtn");
  var dropdown = document.getElementById("profileDropdown");

  if (menuBtn && dropdown) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (dropdown.style.display === "block") {
        dropdown.style.display = "none";
      } else {
        dropdown.style.display = "block";
      }
    });

    document.addEventListener("click", function () {
      dropdown.style.display = "none";
    });
  }

  // Tombol logout
  var logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      logoutUser();
    });
  }
});
