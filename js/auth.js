// =====================================================
// SnackJoy - Auth Helper (Murni JS Dasar)
// Data user disimpan di variabel global (in-memory)
// Tanpa localStorage
// =====================================================

// Data user aktif (simulasi data default)
var snackUser = {
  name: "Arya Dwimulya",
  email: "aryaardyomo02@gmail.com",
  phone: "083847944871",
  address: "Jl. Tenimbar No.22, Kasin, Kec. Klojen, Kota Malang",
  joinedDate: "November 2026",
  isLoggedIn: false
};

// Ambil data user sesuai status login (berdasarkan URL / session / in-memory, tanpa localStorage)
function getUser() {
  var isDetailPage = window.location.pathname.indexOf("detail-produk") !== -1;
  var urlParams = new URLSearchParams(window.location.search);
  var loggedIn = isDetailPage;

  if (urlParams.get("login") === "1" || urlParams.get("login") === "true") {
    loggedIn = true;
  }

  var nameFromSession = null;
  var emailFromSession = null;
  try {
    if (sessionStorage.getItem("snack_is_logged_in") === "true") {
      loggedIn = true;
    }
    nameFromSession = sessionStorage.getItem("snack_user_name");
    emailFromSession = sessionStorage.getItem("snack_user_email");
  } catch (e) {}

  if (snackUser && snackUser.isLoggedIn) {
    loggedIn = true;
  }

  if (loggedIn) {
    var name = urlParams.get("name") || nameFromSession || (snackUser && snackUser.name) || "Arya Dwimulya";
    var email = emailFromSession || (snackUser && snackUser.email) || "aryaardyomo02@gmail.com";
    return {
      name: name,
      email: email,
      phone: (snackUser && snackUser.phone) || "083847944871",
      address: (snackUser && snackUser.address) || "Jl. Tenimbar No.22, Kasin, Kec. Klojen, Kota Malang",
      joinedDate: (snackUser && snackUser.joinedDate) || "November 2026",
      isLoggedIn: true
    };
  }

  return null;
}

// Set/update data user
function setUser(userData) {
  snackUser = userData || {};
  snackUser.isLoggedIn = true;
  try {
    sessionStorage.setItem("snack_is_logged_in", "true");
    if (snackUser.name) sessionStorage.setItem("snack_user_name", snackUser.name);
    if (snackUser.email) sessionStorage.setItem("snack_user_email", snackUser.email);
  } catch (e) {}
  renderNavbarAuth();
}

// Logout user
function logoutUser() {
  snackUser = { isLoggedIn: false };
  try {
    sessionStorage.removeItem("snack_is_logged_in");
    sessionStorage.removeItem("snack_user_name");
    sessionStorage.removeItem("snack_user_email");
  } catch (e) {}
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

  if (guestNav && userNav) {
    if (user && user.name) {
      guestNav.style.display = "none";
      userNav.style.display = "block";
    } else {
      guestNav.style.display = "flex";
      userNav.style.display = "none";
    }
  } else {
    if (guestNav) guestNav.style.display = "flex";
    if (userNav) userNav.style.display = (user && user.name) ? "block" : "none";
  }

  if (user && user.name) {
    var initial = user.name.trim().charAt(0).toUpperCase();
    var nameParts = user.name.trim().split(" ");
    var firstName = nameParts[0];

    if (navAvatar) navAvatar.textContent = initial;
    if (navUserName) navUserName.textContent = firstName;
    if (dropdownFullName) dropdownFullName.textContent = user.name;
    if (dropdownEmail) dropdownEmail.textContent = user.email || "member@snackjoy.id";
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
