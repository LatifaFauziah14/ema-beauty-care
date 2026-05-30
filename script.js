const searchForms = document.querySelectorAll(".search-form");
const navLinks = document.querySelectorAll(".nav-menu a");
const posProducts = document.querySelectorAll(".pos-product");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const receiptLines = document.querySelector("#receipt-lines");
const receiptTotal = document.querySelector("#receipt-total");
const receiptDate = document.querySelector("#receipt-date");
const clearCartButton = document.querySelector("#clear-cart");
const printReceiptButton = document.querySelector("#print-receipt");
const checkoutButton = document.querySelector("#checkout-order");
const cart = new Map();
let hasPrintedReceipt = false;

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

searchForms.forEach((form) => {
  const searchInput = form.querySelector("input[type='search']");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const keyword = searchInput.value.trim();
    if (!keyword) {
      searchInput.focus();
      return;
    }

    alert(`Mencari produk: ${keyword}`);
  });
});

const setActiveNav = () => {
  const hash = window.location.hash || "#beranda";

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === hash);
  });
};

window.addEventListener("hashchange", setActiveNav);
setActiveNav();

const formatRupiah = (value) => rupiah.format(value).replace(/\s/g, "");

const getCartTotal = () =>
  [...cart.values()].reduce((total, item) => total + item.price * item.quantity, 0);

const renderCart = () => {
  if (!cartItems || !receiptLines) {
    return;
  }

  const items = [...cart.values()];
  const total = getCartTotal();

  cartItems.innerHTML = items.length
    ? items
        .map(
          (item) => `
            <div class="cart-row">
              <div>
                <strong>${item.name}</strong>
                <span>${formatRupiah(item.price)} x ${item.quantity}</span>
              </div>
              <div class="cart-qty">
                <button class="qty-button" type="button" data-action="decrease" data-name="${item.name}">-</button>
                <strong>${item.quantity}</strong>
                <button class="qty-button" type="button" data-action="increase" data-name="${item.name}">+</button>
              </div>
            </div>
          `
        )
        .join("")
    : '<p class="empty-cart">Keranjang masih kosong.</p>';

  receiptLines.innerHTML = items.length
    ? items
        .map(
          (item) => `
            <div class="receipt-row">
              <span>${item.name}<br />${item.quantity} x ${formatRupiah(item.price)}</span>
              <strong>${formatRupiah(item.price * item.quantity)}</strong>
            </div>
          `
        )
        .join("")
    : "<p>Belum ada produk.</p>";

  cartTotal.textContent = formatRupiah(total);
  receiptTotal.textContent = formatRupiah(total);
  receiptDate.textContent = `Tanggal: ${new Date().toLocaleString("id-ID")}`;

  if (checkoutButton) {
    checkoutButton.disabled = !items.length || !hasPrintedReceipt;
  }
};

posProducts.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.get(name);

    cart.set(name, {
      name,
      price,
      quantity: existing ? existing.quantity + 1 : 1,
    });

    hasPrintedReceipt = false;
    renderCart();
  });
});

cartItems?.addEventListener("click", (event) => {
  const button = event.target.closest(".qty-button");
  if (!button) {
    return;
  }

  const item = cart.get(button.dataset.name);
  if (!item) {
    return;
  }

  item.quantity += button.dataset.action === "increase" ? 1 : -1;

  if (item.quantity <= 0) {
    cart.delete(item.name);
  } else {
    cart.set(item.name, item);
  }

  hasPrintedReceipt = false;
  renderCart();
});

clearCartButton?.addEventListener("click", () => {
  cart.clear();
  hasPrintedReceipt = false;
  renderCart();
});

printReceiptButton?.addEventListener("click", () => {
  if (!cart.size) {
    alert("Tambahkan produk ke keranjang dulu sebelum print struk.");
    return;
  }

  hasPrintedReceipt = true;
  renderCart();
  window.print();
});

checkoutButton?.addEventListener("click", () => {
  if (!cart.size) {
    alert("Keranjang masih kosong.");
    return;
  }

  if (!hasPrintedReceipt) {
    alert("Print struk terlebih dahulu sebelum checkout.");
    return;
  }

  alert("Checkout berhasil. Terima kasih sudah berbelanja di EMA Beauty Care.");
  cart.clear();
  hasPrintedReceipt = false;
  renderCart();
});

renderCart();
