// Mobile menu
const menuBtn = document.getElementById("btn-menu");
const sideMenu = document.getElementById("side-menu");

if (menuBtn && sideMenu) {
    menuBtn.addEventListener("click", () => {
        sideMenu.classList.toggle("open");
    });

    sideMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => sideMenu.classList.remove("open"));
    });
}

// Category filter (collection cards + shop filter pills share the same data-filter values)
const filterPills = document.querySelectorAll(".filter-pill");
const collectionCards = document.querySelectorAll(".collection-card");
const productCards = document.querySelectorAll(".product-card");

function applyFilter(category) {
    filterPills.forEach((pill) => pill.classList.toggle("active", pill.dataset.filter === category));
    collectionCards.forEach((card) => card.classList.toggle("active", card.dataset.filter === category));
    productCards.forEach((card) => {
        const matches = category === "All" || card.dataset.category === category;
        card.classList.toggle("is-hidden", !matches);
    });
}

filterPills.forEach((pill) => {
    pill.addEventListener("click", () => applyFilter(pill.dataset.filter));
});

collectionCards.forEach((card) => {
    card.addEventListener("click", () => {
        applyFilter(card.dataset.filter);
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
});

// Cart (in-memory only — resets on refresh, this is a demo)
let cart = [];

const cartBtn = document.getElementById("cart-btn");
const cartBadge = document.getElementById("cart-badge");
const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const cartClose = document.getElementById("cart-close");
const cartBody = document.getElementById("cart-drawer-body");
const cartSubtotal = document.getElementById("cart-subtotal");
const checkoutBtn = document.getElementById("checkout-btn");

function openCart() {
    cartOverlay.classList.add("open");
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
    cartOverlay.classList.remove("open");
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
}

function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.hidden = count === 0;
    cartBadge.textContent = count;

    if (cart.length === 0) {
        cartBody.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        cartSubtotal.textContent = "$0";
        checkoutBtn.disabled = true;
        return;
    }

    cartBody.innerHTML = cart
        .map(
            (item) => `
            <div class="cart-item" data-id="${item.id}">
                <div>
                    <div class="cart-item-name">${item.name} ${item.qty > 1 ? `× ${item.qty}` : ""}</div>
                    <div class="cart-item-price">$${item.price * item.qty}</div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove ${item.name}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>`
        )
        .join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartSubtotal.textContent = `$${subtotal}`;
    checkoutBtn.disabled = false;

    cartBody.querySelectorAll(".cart-item-remove").forEach((btn) => {
        btn.addEventListener("click", () => {
            cart = cart.filter((item) => item.id !== btn.dataset.id);
            renderCart();
        });
    });
}

document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
        const { id, name, price } = btn.dataset;
        const existing = cart.find((item) => item.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id, name, price: Number(price), qty: 1 });
        }
        renderCart();
        openCart();
    });
});

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Checkout modal
const checkoutOverlay = document.getElementById("checkout-overlay");
const checkoutClose = document.getElementById("checkout-close");
const checkoutContinue = document.getElementById("checkout-continue");

function openCheckout() {
    closeCart();
    checkoutOverlay.classList.add("open");
}

function closeCheckout() {
    checkoutOverlay.classList.remove("open");
}

checkoutBtn.addEventListener("click", () => {
    if (!checkoutBtn.disabled) openCheckout();
});
checkoutClose.addEventListener("click", closeCheckout);
checkoutContinue.addEventListener("click", closeCheckout);
checkoutOverlay.addEventListener("click", (e) => {
    if (e.target === checkoutOverlay) closeCheckout();
});

// Newsletter (static demo, no real submission)
const newsletterForm = document.getElementById("newsletter-form");
const newsletterNote = document.getElementById("newsletter-note");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        newsletterNote.hidden = false;
        newsletterForm.reset();
    });
}

renderCart();
