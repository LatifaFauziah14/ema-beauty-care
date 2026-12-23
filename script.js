"use strict";

const PRODUCTS = [
  {
    id: "lotion",
    name: "Body Lotion",
    brand: "Lora Naturals",
    category: "bodycare",
    price: 65000,
    salePrice: 48750,
    image: "assets/img/lotion.jpg",
  },
  {
    id: "sunscreen",
    name: "Sunscreen",
    brand: "Wardah",
    category: "skincare",
    price: 55000,
    salePrice: null,
    image: "assets/img/sunscreen.jpg",
  },
  {
    id: "serum",
    name: "Serum Wajah",
    brand: "Skintific",
    category: "skincare",
    price: 120000,
    salePrice: 84000,
    image: "assets/img/serum.jpg",
  },
  {
    id: "moisturizer",
    name: "Moisturizer",
    brand: "Skintific",
    category: "skincare",
    price: 95000,
    salePrice: null,
    image: "assets/img/moisturizer.jpg",
  },
  {
    id: "body-serum",
    name: "Body Serum",
    brand: "Scarlett",
    category: "bodycare",
    price: 85000,
    salePrice: 68000,
    image: "assets/img/body-serum.jpg",
  },
  {
    id: "liptint",
    name: "Liptint",
    brand: "Azarine",
    category: "makeup",
    price: 68000,
    salePrice: null,
    image: "assets/img/liptint.jpg",
  },
  {
    id: "cushion",
    name: "Cushion",
    brand: "Glad2Glow",
    category: "makeup",
    price: 89000,
    salePrice: null,
    image: "assets/img/cushion.jpg",
  },
  {
    id: "cleansing-oil",
    name: "Cleansing Oil",
    brand: "Shin 1004",
    category: "skincare",
    price: 98000,
    salePrice: 70560,
    image: "assets/img/cleansing-oil.jpg",
  },
];

const $ = (selector) => document.querySelector(selector);
const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const formatPrice = (value) => rupiah.format(value).replace(/\s/g, "");
const finalPrice = (product) => product.salePrice ?? product.price;
const discountPercent = (product) =>
  product.salePrice ? Math.round((1 - product.salePrice / product.price) * 100) : 0;
const fullName = (product) => `${product.name} - ${product.brand}`;

const productGrid = $("#product-grid");
const promoGrid = $("#promo-grid");
const posProducts = $("#pos-products");
const cartItems = $("#cart-items");
const cartCount = $("#cart-count");
const cartTotal = $("#cart-total");
const receiptLines = $("#receipt-lines");
const receiptTotal = $("#receipt-total");
const receiptDate = $("#receipt-date");
const categoryFilter = $("#category-filter");
const productSearch = $("#product-search");
const resultCount = $("#result-count");
const catalogEmpty = $("#catalog-empty");
const clearCartButton = $("#clear-cart");
const printReceiptButton = $("#print-receipt");
const checkoutButton = $("#checkout-order");
const toast = $("#toast");

const cart = new Map();
let printedReceipt = false;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

/* Navigation: dropdown & mobile menu */
const nav = $("#primary-nav");
const menuToggle = $("#menu-toggle");
const dropdownItems = [...document.querySelectorAll(".has-dropdown")];

function setDropdown(item, open) {
  const trigger = item.querySelector(".dropdown-trigger");
  item.classList.toggle("is-open", open);
  trigger?.setAttribute("aria-expanded", String(open));
}

function closeDropdowns(except = null) {
  dropdownItems.forEach((item) => {
    if (item !== except) {
      setDropdown(item, false);
    }
  });
}

function closeMobileMenu() {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu");
  closeDropdowns();
}

menuToggle.addEventListener("click", () => {
  const open = !nav.classList.contains("is-open");
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  if (!open) {
    closeDropdowns();
  }
});

dropdownItems.forEach((item) => {
  const trigger = item.querySelector(".dropdown-trigger");

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = trigger.getAttribute("aria-expanded") === "true";
    closeDropdowns();
    setDropdown(item, !open);
  });

  const desktopHover = window.matchMedia("(hover: hover) and (min-width: 861px)");
  item.addEventListener("mouseenter", () => {
    if (desktopHover.matches) {
      closeDropdowns();
      setDropdown(item, true);
    }
  });
  item.addEventListener("mouseleave", () => {
    if (desktopHover.matches) {
      setDropdown(item, false);
    }
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".has-dropdown")) {
    closeDropdowns();
  }
  if (nav.classList.contains("is-open") && !event.target.closest(".site-header")) {
    closeMobileMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const openItem = dropdownItems.find((item) => item.classList.contains("is-open"));
    closeDropdowns();
    closeMobileMenu();
    if (openItem) {
      openItem.querySelector(".dropdown-trigger")?.focus();
    }
  }
});

document.querySelectorAll(".dropdown-menu a[data-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    categoryFilter.value = link.dataset.filter;
    renderCatalog();
    closeMobileMenu();
  });
});

document.querySelectorAll(".primary-nav a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

const navLinks = [...document.querySelectorAll(".nav-link[href^='#']")];
const watchedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveNav(hash) {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === hash);
  });
  $("#produk-dropdown-trigger")?.classList.toggle("active", hash === "#produk");
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveNav(`#${entry.target.id}`);
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

watchedSections.forEach((section) => sectionObserver.observe(section));
window.addEventListener("hashchange", () => setActiveNav(window.location.hash || "#beranda"));
setActiveNav(window.location.hash || "#beranda");

/* Product rendering */
function productCard(product) {
  const promo = product.salePrice && product.salePrice < product.price;
  const badge = promo ? `<span class="card-badge">-${discountPercent(product)}%</span>` : "";
  const priceMarkup = promo
    ? `<s>${formatPrice(product.price)}</s> <strong>${formatPrice(product.salePrice)}</strong>`
    : `<strong>${formatPrice(product.price)}</strong>`;

  return `
    <article class="product-card">
      <div class="card-media">
        <img src="${product.image}" alt="${fullName(product)}" loading="lazy" />
        ${badge}
      </div>
      <div class="card-body">
        <p class="card-brand">${product.brand}</p>
        <h3>${product.name}</h3>
        <div class="card-price">${priceMarkup}</div>
        <button class="card-add" type="button" data-add="${product.id}">
          + Tambah ke keranjang
        </button>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const keyword = productSearch.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = PRODUCTS.filter((product) => {
    const matchCategory = category === "all" || product.category === category;
    const matchKeyword = fullName(product).toLowerCase().includes(keyword);
    return matchCategory && matchKeyword;
  });

  productGrid.innerHTML = filtered.map(productCard).join("");
  resultCount.textContent = `Menampilkan ${filtered.length} dari ${PRODUCTS.length} produk`;
  catalogEmpty.hidden = filtered.length > 0;
}

function renderPromo() {
  promoGrid.innerHTML = PRODUCTS.filter((product) => product.salePrice)
    .map(productCard)
    .join("");
}

function renderPosProducts() {
  posProducts.innerHTML = PRODUCTS.map((product) => {
    const priceMarkup = product.salePrice
      ? `<s>${formatPrice(product.price)}</s>${formatPrice(product.salePrice)}`
      : formatPrice(product.price);

    return `
      <button class="pos-product" type="button" data-add="${product.id}">
        <span>
          <strong>${fullName(product)}</strong>
          <small>${product.category === "bodycare" ? "Body care" : product.category === "skincare" ? "Skincare" : "Makeup"}</small>
        </span>
        <span class="pos-price">${priceMarkup}</span>
      </button>
    `;
  }).join("");
}

/* Cart & receipt */
function addToCart(id) {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    return;
  }

  const existing = cart.get(id);
  cart.set(id, { product, quantity: (existing?.quantity ?? 0) + 1 });
  printedReceipt = false;
  renderCart();
  showToast(`${fullName(product)} ditambahkan ke keranjang`);
}

function updateQuantity(id, delta) {
  const item = cart.get(id);
  if (!item) {
    return;
  }

  const nextQuantity = item.quantity + delta;
  if (nextQuantity <= 0) {
    cart.delete(id);
  } else {
    item.quantity = nextQuantity;
  }

  printedReceipt = false;
  renderCart();
}

function getCartTotals() {
  return [...cart.values()].reduce(
    (totals, item) => {
      totals.count += item.quantity;
      totals.total += finalPrice(item.product) * item.quantity;
      return totals;
    },
    { count: 0, total: 0 }
  );
}

function renderCart() {
  const items = [...cart.values()];
  const { count, total } = getCartTotals();

  cartItems.innerHTML = items.length
    ? items
        .map(
          ({ product, quantity }) => `
            <div class="cart-row">
              <div class="cart-row-info">
                <strong>${fullName(product)}</strong>
                <span>${formatPrice(finalPrice(product))} x ${quantity} = ${formatPrice(finalPrice(product) * quantity)}</span>
              </div>
              <div class="cart-qty">
                <button class="qty-button" type="button" data-action="decrease" data-id="${product.id}" aria-label="Kurangi ${fullName(product)}">-</button>
                <output>${quantity}</output>
                <button class="qty-button" type="button" data-action="increase" data-id="${product.id}" aria-label="Tambah ${fullName(product)}">+</button>
                <button class="remove-button" type="button" data-action="remove" data-id="${product.id}" aria-label="Hapus ${fullName(product)}">&times;</button>
              </div>
            </div>
          `
        )
        .join("")
    : '<p class="empty-cart">Keranjang masih kosong.</p>';

  receiptLines.innerHTML = items.length
    ? items
        .map(
          ({ product, quantity }) => `
            <div class="receipt-row">
              <span><strong>${fullName(product)}</strong>${quantity} x ${formatPrice(finalPrice(product))}</span>
              <strong>${formatPrice(finalPrice(product) * quantity)}</strong>
            </div>
          `
        )
        .join("")
    : "<p>Belum ada produk.</p>";

  cartCount.textContent = String(count);
  cartTotal.textContent = formatPrice(total);
  receiptTotal.textContent = formatPrice(total);
  receiptDate.textContent = `Tanggal: ${new Date().toLocaleString("id-ID")}`;
  printReceiptButton.disabled = items.length === 0;
  checkoutButton.disabled = items.length === 0 || !printedReceipt;
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
    return;
  }

  const qtyButton = event.target.closest(".cart-items [data-action]");
  if (qtyButton) {
    const { action, id } = qtyButton.dataset;
    if (action === "increase") {
      updateQuantity(id, 1);
    } else if (action === "decrease") {
      updateQuantity(id, -1);
    } else if (action === "remove") {
      cart.delete(id);
      printedReceipt = false;
      renderCart();
    }
  }
});

clearCartButton.addEventListener("click", () => {
  cart.clear();
  printedReceipt = false;
  renderCart();
  showToast("Keranjang dikosongkan");
});

printReceiptButton.addEventListener("click", () => {
  if (!cart.size) {
    showToast("Tambahkan produk dulu sebelum mencetak struk.");
    return;
  }

  printedReceipt = true;
  renderCart();
  window.print();
});

checkoutButton.addEventListener("click", () => {
  if (!cart.size) {
    showToast("Keranjang masih kosong.");
    return;
  }

  if (!printedReceipt) {
    showToast("Cetak struk terlebih dahulu sebelum checkout.");
    return;
  }

  cart.clear();
  printedReceipt = false;
  renderCart();
  showToast("Checkout berhasil. Terima kasih berbelanja di EMA Beauty Care.");
});

categoryFilter.addEventListener("change", renderCatalog);
productSearch.addEventListener("input", renderCatalog);

renderCatalog();
renderPromo();
renderPosProducts();
renderCart();
