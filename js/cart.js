// =====================================================
// SnackJoy - Keranjang & Pesanan (Murni JS Dasar)
// Tanpa localStorage - pakai variabel global di memori
// =====================================================

// === DATA KERANJANG (diisi saat user memilih produk) ===
var snackCart = [];

// === DATA PESANAN (diisi setelah checkout) ===
var snackOrders = [];

// === FUNGSI KERANJANG ===

function getCart() {
  try {
    var stored = sessionStorage.getItem("snackjoy_cart");
    if (stored !== null) {
      return JSON.parse(stored);
    }
  } catch (e) {}
  return snackCart;
}

function saveCart(cart) {
  snackCart = cart;
  try {
    sessionStorage.setItem("snackjoy_cart", JSON.stringify(cart));
  } catch (e) {}
  updateCartBadges();
}

function addToCart(product) {
  var cart = getCart();
  var i, existing = null;
  for (i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id && cart[i].name === product.name) {
      existing = cart[i];
      break;
    }
  }
  if (existing) {
    existing.qty += (product.qty || 1);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice || product.price,
      qty: product.qty || 1,
      category: product.category || "Camilan",
      image: product.image || "../assets/images/choco-chip-cookies.png"
    });
  }
  saveCart(cart);
  showToastNotification('"' + product.name + '" ditambahkan ke keranjang! 🛒');
}

function updateCartQty(id, delta) {
  var cart = getCart();
  var i;
  for (i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty += delta;
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart(cart);
}

function removeCartItem(id) {
  var cart = getCart();
  var i;
  for (i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function getCartCount() {
  var cart = getCart();
  var total = 0;
  var i;
  for (i = 0; i < cart.length; i++) {
    total += cart[i].qty;
  }
  return total;
}

function getCartSubtotal() {
  var cart = getCart();
  var total = 0;
  var i;
  for (i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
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
  try {
    var stored = sessionStorage.getItem("snackjoy_orders");
    if (stored !== null) {
      return JSON.parse(stored);
    }
  } catch (e) {}
  return snackOrders;
}

function saveOrder(order) {
  var orders = getOrders();
  orders.unshift(order);
  try {
    sessionStorage.setItem("snackjoy_orders", JSON.stringify(orders));
  } catch (e) {}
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
