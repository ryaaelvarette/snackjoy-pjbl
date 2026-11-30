// =====================================================
// SnackJoy - Keranjang & Pesanan (Murni JS Dasar)
// Tanpa localStorage - pakai variabel global di memori
// =====================================================

// === DATA KERANJANG (in-memory) ===
var snackCart = [
  {
    id: 1,
    name: "Choco Chip Cookies Premium",
    price: 24500,
    oldPrice: 35000,
    qty: 2,
    category: "Cookies",
    image: "../assets/images/choco-chip-cookies.png"
  },
  {
    id: 5,
    name: "Keripik Singkong Pedas",
    price: 18000,
    oldPrice: 25000,
    qty: 1,
    category: "Keripik",
    image: "../assets/images/download (3).jpg"
  }
];

// === DATA PESANAN (in-memory) ===
var snackOrders = [
  {
    id: "SJ-94819",
    date: "23 Nov 2026, 14:30",
    items: [
      { name: "Wafer Coklat Double Melt", qty: 2, price: 14000, image: "../assets/images/download (8).jpg" },
      { name: "Keripik Singkong Pedas", qty: 1, price: 18000, image: "../assets/images/download (3).jpg" }
    ],
    subtotal: 46000,
    shipping: 10000,
    discount: 5000,
    total: 51000,
    status: "Selesai",
    courier: "Reguler (J&T Express)",
    paymentMethod: "QRIS",
    recipient: "Arya Dwimulya",
    address: "Jl. Tenimbar No.22, Kasin, Klojen, Kota Malang"
  },
  {
    id: "SJ-94820",
    date: "24 Nov 2026, 09:15",
    items: [
      { name: "Butter Cookies Klasik", qty: 3, price: 22000, image: "../assets/images/Lemon Crackle Cookies.jpg" }
    ],
    subtotal: 66000,
    shipping: 10000,
    discount: 0,
    total: 76000,
    status: "Sedang Dikirim",
    courier: "Express (SiCepat)",
    paymentMethod: "Virtual Account BCA",
    recipient: "Arya Dwimulya",
    address: "Jl. Tenimbar No.22, Kasin, Klojen, Kota Malang"
  }
];

// === FUNGSI KERANJANG ===

function getCart() {
  return snackCart;
}

function saveCart(cart) {
  snackCart = cart;
  updateCartBadges();
}

function addToCart(product) {
  var i, existing = null;
  for (i = 0; i < snackCart.length; i++) {
    if (snackCart[i].id === product.id) {
      existing = snackCart[i];
      break;
    }
  }
  if (existing) {
    existing.qty += (product.qty || 1);
  } else {
    snackCart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice || product.price,
      qty: product.qty || 1,
      category: product.category || "Camilan",
      image: product.image || "../assets/images/choco-chip-cookies.png"
    });
  }
  updateCartBadges();
  showToastNotification('"' + product.name + '" ditambahkan ke keranjang! 🛒');
}

function updateCartQty(id, delta) {
  var i;
  for (i = 0; i < snackCart.length; i++) {
    if (snackCart[i].id === id) {
      snackCart[i].qty += delta;
      if (snackCart[i].qty <= 0) {
        snackCart.splice(i, 1);
      }
      break;
    }
  }
  updateCartBadges();
}

function removeCartItem(id) {
  var i;
  for (i = 0; i < snackCart.length; i++) {
    if (snackCart[i].id === id) {
      snackCart.splice(i, 1);
      break;
    }
  }
  updateCartBadges();
}

function clearCart() {
  snackCart = [];
  updateCartBadges();
}

function getCartCount() {
  var total = 0;
  var i;
  for (i = 0; i < snackCart.length; i++) {
    total += snackCart[i].qty;
  }
  return total;
}

function getCartSubtotal() {
  var total = 0;
  var i;
  for (i = 0; i < snackCart.length; i++) {
    total += snackCart[i].price * snackCart[i].qty;
  }
  return total;
}

function updateCartBadges() {
  var count = getCartCount();
  var badges = document.querySelectorAll(".cart-badge, .badge, #cartBadge");
  var i;
  for (i = 0; i < badges.length; i++) {
    badges[i].textContent = count;
  }
}

// === FUNGSI PESANAN ===

function getOrders() {
  return snackOrders;
}

function saveOrder(order) {
  snackOrders.unshift(order);
}

// === TOAST NOTIFIKASI ===

var toastTimeout = null;

function showToastNotification(msg) {
  var toast = document.getElementById("snackToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "snackToast";
    toast.style.cssText = "position:fixed;bottom:28px;right:28px;background:#2b1d14;color:#fff;padding:14px 22px;border-radius:9999px;font-size:14px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.2);z-index:9999;opacity:0;transition:opacity 0.3s;";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function () {
    toast.style.opacity = "0";
  }, 2400);
}

// === UPDATE BADGE SAAT DOM SIAP ===
document.addEventListener("DOMContentLoaded", function () {
  updateCartBadges();
});
