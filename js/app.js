/* ==========================================================================
   OPTIMIST PARFUMS — js/app.js
   Interazione UI, catalogo, modale piramide olfattiva, carrello e funzioni extra
   Richiede: js/products.js caricato prima di questo file
   ========================================================================== */

// ==========================================
// 1. CATALOGO, RICERCA E FILTRI (Area Vlad)
// ==========================================
const appState = {
  activeCategory: "Tutte",
  searchQuery: "",
  sortOption: "default",

  currentModalPerfume: null,
  selectedSize: 50,
  selectedMultiplier: 1,
  selectedBottleType: "Flacone Standard",
  selectedDiscount: 0,

  cart: [],
  toastTimeoutId: null,

  mariah: {
    isOpen: false,
    mood: "giorno-fresco",
    noteFamily: "",
    intensityLevel: 3,
    preferRefill: false
  }
};

const dom = {
  // Area 1: Catalogo & Filtri
  productsGrid: document.getElementById("products-grid"),
  resultsCounter: document.getElementById("results-counter"),
  categoryFilters: document.getElementById("category-filters"),
  searchInput: document.getElementById("search-input"),
  sortSelect: document.getElementById("sort-select"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),

  // Area 2: Modale Piramide Olfattiva
  productModal: document.getElementById("product-modal"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  modalLandscapeBg: document.getElementById("modal-landscape-bg"),
  modalArtworkBox: document.getElementById("modal-artwork-box"),
  modalCategoryBadge: document.getElementById("modal-category-badge"),
  modalRefillBadge: document.getElementById("modal-refill-badge"),
  modalLandscapeLabel: document.getElementById("modal-landscape-label"),
  modalTitle: document.getElementById("modal-title"),
  modalDesc: document.getElementById("modal-desc"),
  modalIntensity: document.getElementById("modal-intensity"),
  olfactoryPyramid: document.getElementById("olfactory-pyramid"),
  modalNoteTop: document.getElementById("modal-note-top"),
  modalNoteHeart: document.getElementById("modal-note-heart"),
  modalNoteBase: document.getElementById("modal-note-base"),
  sizeSelector: document.getElementById("size-selector"),
  bottleSelector: document.getElementById("bottle-selector"),
  refillOptionBtn: document.getElementById("refill-option-btn"),
  modalPrice: document.getElementById("modal-price"),
  modalAddBtn: document.getElementById("modal-add-btn"),

  // Area 3: Carrello & Checkout
  openCartBtn: document.getElementById("open-cart-btn"),
  closeCartBtn: document.getElementById("close-cart-btn"),
  clearCartBtn: document.getElementById("clear-cart-btn"),
  cartOverlay: document.getElementById("cart-overlay"),
  cartDrawer: document.getElementById("cart-drawer"),
  perfumeSprayFx: document.getElementById("perfume-spray-fx"),
  cartBadge: document.getElementById("cart-badge"),
  shippingTracker: document.getElementById("shipping-tracker"),
  shippingMessage: document.getElementById("shipping-message"),
  shippingProgressBar: document.getElementById("shipping-progress-bar"),
  cartItemsView: document.getElementById("cart-items-view"),
  cartItemsList: document.getElementById("cart-items-list"),
  cartFooter: document.getElementById("cart-footer"),
  cartSubtotalEl: document.getElementById("cart-subtotal"),
  cartShippingEl: document.getElementById("cart-shipping"),
  cartTotalEl: document.getElementById("cart-total"),
  goToCheckoutBtn: document.getElementById("go-to-checkout-btn"),
  checkoutView: document.getElementById("checkout-view"),
  backToCartBtn: document.getElementById("back-to-cart-btn"),
  checkoutForm: document.getElementById("checkout-form"),
  orderSuccessView: document.getElementById("order-success-view"),
  orderSummaryText: document.getElementById("order-summary-text"),
  orderReceiptBox: document.getElementById("order-receipt-box"),
  continueShoppingBtn: document.getElementById("continue-shopping-btn"),

  // Area 4: Extra (Marquee, Viste Azienda, Toast)
  topPerfumesMarquee: document.getElementById("top-perfumes-marquee"),
  navCatalogBtn: document.getElementById("nav-catalog-btn"),
  navHowWeWorkBtn: document.getElementById("nav-how-we-work-btn"),
  heroExploreBtn: document.getElementById("hero-explore-btn"),
  heroProcessBtn: document.getElementById("hero-process-btn"),
  backToCatalogBtn: document.getElementById("back-to-catalog-btn"),
  processGoCatalogBtn: document.getElementById("process-go-catalog-btn"),
  brandHomeLink: document.getElementById("brand-home-link"),
  catalogSection: document.getElementById("catalogo-section"),
  howWeWorkSection: document.getElementById("how-we-work-section"),
  processStepsGrid: document.getElementById("process-steps-grid"),
  toastNotification: document.getElementById("toast-notification"),
  toastMessage: document.getElementById("toast-message")
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatPrice(value) {
  return Number(value).toFixed(2).replace(".", ",") + " €";
}

function getCatalog() {
  return typeof perfumesCatalog !== "undefined" && Array.isArray(perfumesCatalog)
    ? perfumesCatalog
    : [];
}

function renderRealisticBottleScene(perfume) {
  return `
    <img
      src="${escapeHtml(perfume.immagineFlacone)}"
      alt="Flacone ${escapeHtml(perfume.nome)} — ${escapeHtml(perfume.paesaggio)}"
      class="bottle-real-photo"
      loading="lazy"
    >
  `;
}

function getFilteredAndSortedPerfumes() {
  const catalog = getCatalog();
  const q = appState.searchQuery.trim().toLowerCase();

  const filtered = catalog.filter((perfume) => {
    const matchesCategory =
      appState.activeCategory === "Tutte" ||
      perfume.categoria === appState.activeCategory;

    const searchableText = [
      perfume.nome,
      perfume.categoria,
      perfume.paesaggio,
      perfume.descrizione,
      perfume.noteTesta,
      perfume.noteCuore,
      perfume.noteFondo
    ].join(" ").toLowerCase();

    return matchesCategory && (q === "" || searchableText.includes(q));
  });

  const sorted = [...filtered];
  if (appState.sortOption === "price-asc" || appState.sortOption === "asc") {
    sorted.sort((a, b) => a.prezzoBase - b.prezzoBase);
  } else if (appState.sortOption === "price-desc" || appState.sortOption === "desc") {
    sorted.sort((a, b) => b.prezzoBase - a.prezzoBase);
  } else if (appState.sortOption === "name-asc") {
    sorted.sort((a, b) => a.nome.localeCompare(b.nome));
  }

  return sorted;
}

function renderCatalog() {
  if (!dom.productsGrid) return;

  const catalog = getCatalog();
  const perfumesToShow = getFilteredAndSortedPerfumes();

  if (dom.resultsCounter) {
    dom.resultsCounter.textContent = `Visualizzate ${perfumesToShow.length} di ${catalog.length} fragranze botaniche`;
  }

  if (perfumesToShow.length === 0) {
    dom.productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>Nessuna fragranza trovata</h3>
        <p>Prova a cercare un'altra nota olfattiva oppure premi Reset.</p>
      </div>
    `;
    return;
  }

  dom.productsGrid.innerHTML = perfumesToShow
    .map((perfume) => {
      const refillBadge = perfume.ricaricabile
        ? `<span class="tag-chip tag-refill">♻ Refill</span>`
        : `<span class="tag-chip">Ed. Limitata</span>`;

      return `
        <article
          class="product-card"
          data-card-id="${escapeHtml(perfume.id)}"
          style="--card-accent: ${escapeHtml(perfume.coloreAccento)}; --landscape-url: url('${escapeHtml(perfume.immaginePaesaggio)}');"
        >
          <div class="card-landscape-layer" aria-hidden="true"></div>

          <div class="card-media">
            <div class="card-top-tags">
              <span class="tag-chip">${escapeHtml(perfume.categoria)}</span>
              ${refillBadge}
            </div>
            <div class="card-artwork-frame">
              ${renderRealisticBottleScene(perfume)}
            </div>
          </div>

          <div class="card-body">
            <p class="card-landscape-name">${escapeHtml(perfume.paesaggio)}</p>
            <h2 class="card-title">${escapeHtml(perfume.nome)}</h2>
            <p class="card-notes-preview">
              <strong>Note:</strong> ${escapeHtml(perfume.noteTesta)}, ${escapeHtml(perfume.noteCuore)}
            </p>
            <p class="card-base-hint">Fondo: ${escapeHtml(perfume.noteFondo)} • Clicca per piramide</p>

            <div class="card-footer">
              <div class="card-price">
                ${formatPrice(perfume.prezzoBase)} <small>/ 50 ml</small>
              </div>
              <div class="card-actions">
                <button type="button" class="btn-outline" data-action="details" data-id="${escapeHtml(perfume.id)}">
                  Scopri
                </button>
                <button type="button" class="btn-quick-add" data-action="quick-add" data-id="${escapeHtml(perfume.id)}">
                  Acquista
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function initCatalogEvents() {
  dom.categoryFilters?.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    appState.activeCategory = btn.dataset.category;
    dom.categoryFilters.querySelectorAll(".filter-btn").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    renderCatalog();
  });

  dom.searchInput?.addEventListener("input", (event) => {
    appState.searchQuery = event.target.value;
    renderCatalog();
  });

  dom.sortSelect?.addEventListener("change", (event) => {
    appState.sortOption = event.target.value;
    renderCatalog();
  });

  dom.resetFiltersBtn?.addEventListener("click", () => {
    appState.activeCategory = "Tutte";
    appState.searchQuery = "";
    appState.sortOption = "default";
    if (dom.searchInput) dom.searchInput.value = "";
    if (dom.sortSelect) dom.sortSelect.value = "default";
    dom.categoryFilters?.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === "Tutte");
    });
    renderCatalog();
  });

  dom.productsGrid?.addEventListener("click", (event) => {
    const quickAddBtn = event.target.closest("button[data-action='quick-add']");
    if (quickAddBtn) {
      event.stopPropagation();
      window.addToCart(quickAddBtn.dataset.id, 50, "Flacone Standard", null, true);
      return;
    }

    const detailsBtn = event.target.closest("button[data-action='details']");
    if (detailsBtn) {
      event.stopPropagation();
      window.openProductModal(detailsBtn.dataset.id);
      return;
    }

    const clickedCard = event.target.closest(".product-card");
    if (clickedCard?.dataset.cardId) {
      window.openProductModal(clickedCard.dataset.cardId);
    }
  });
}

// ==========================================
// 2. MODALE PIRAMIDE OLFATTIVA (Area Gabriele)
// ==========================================
function updateModalOptionButtons() {
  dom.sizeSelector?.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.size) === appState.selectedSize);
  });

  dom.bottleSelector?.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.type === appState.selectedBottleType);
  });
}

function calculateModalPrice() {
  if (!appState.currentModalPerfume) return 0;
  const rawPrice = appState.currentModalPerfume.prezzoBase * appState.selectedMultiplier;
  const discounted = rawPrice * (1 - appState.selectedDiscount);
  return Math.round(discounted * 100) / 100;
}

function updateModalDynamicPrice() {
  if (dom.modalPrice) {
    dom.modalPrice.textContent = formatPrice(calculateModalPrice());
  }
}

window.openProductModal = function (idOrPerfume) {
  const perfume =
    typeof idOrPerfume === "object" && idOrPerfume !== null
      ? idOrPerfume
      : getCatalog().find((item) => String(item.id) === String(idOrPerfume));

  if (!perfume || !dom.productModal) return;

  appState.currentModalPerfume = perfume;
  appState.selectedSize = 50;
  appState.selectedMultiplier = 1;
  appState.selectedBottleType = "Flacone Standard";
  appState.selectedDiscount = 0;

  if (dom.modalTitle) dom.modalTitle.textContent = perfume.nome;
  if (dom.modalLandscapeLabel) dom.modalLandscapeLabel.textContent = `Paesaggio: ${perfume.paesaggio}`;
  if (dom.modalDesc) dom.modalDesc.textContent = perfume.descrizione;
  if (dom.modalCategoryBadge) dom.modalCategoryBadge.textContent = perfume.categoria;
  if (dom.modalIntensity) dom.modalIntensity.textContent = perfume.intensita;

  if (dom.modalArtworkBox) dom.modalArtworkBox.innerHTML = renderRealisticBottleScene(perfume);
  if (dom.modalLandscapeBg) {
    const fallbackImg = typeof FALLBACK_LANDSCAPE_IMG !== "undefined" ? FALLBACK_LANDSCAPE_IMG : perfume.immaginePaesaggio;
    dom.modalLandscapeBg.style.backgroundImage = `url('${perfume.immaginePaesaggio}'), url('${fallbackImg}')`;
  }

  if (dom.modalRefillBadge && dom.refillOptionBtn) {
    if (perfume.ricaricabile) {
      dom.modalRefillBadge.textContent = "♻ Flacone Ricaricabile";
      dom.refillOptionBtn.disabled = false;
    } else {
      dom.modalRefillBadge.textContent = "✦ Flacone da Collezione (Non Refill)";
      dom.refillOptionBtn.disabled = true;
    }
  }

  if (dom.modalNoteTop) dom.modalNoteTop.textContent = perfume.noteTesta;
  if (dom.modalNoteHeart) dom.modalNoteHeart.textContent = perfume.noteCuore;
  if (dom.modalNoteBase) dom.modalNoteBase.textContent = perfume.noteFondo;

  if (dom.olfactoryPyramid) {
    dom.olfactoryPyramid.classList.remove("animate-pyramid");
    void dom.olfactoryPyramid.offsetWidth;
    dom.olfactoryPyramid.classList.add("animate-pyramid");
  }

  updateModalOptionButtons();
  updateModalDynamicPrice();

  dom.productModal.hidden = false;
};

// Alias di compatibilità
window.apriPiramideOlfattiva = window.openProductModal;
window.openPyramidModal = window.openProductModal;

function closeProductModal() {
  if (!dom.productModal) return;
  dom.productModal.hidden = true;
  appState.currentModalPerfume = null;
}

function initModalEvents() {
  dom.closeModalBtn?.addEventListener("click", closeProductModal);
  dom.productModal?.addEventListener("click", (event) => {
    if (event.target === dom.productModal) closeProductModal();
  });

  dom.sizeSelector?.addEventListener("click", (event) => {
    const btn = event.target.closest(".opt-btn");
    if (!btn) return;
    appState.selectedSize = Number(btn.dataset.size);
    appState.selectedMultiplier = Number(btn.dataset.mult);
    updateModalOptionButtons();
    updateModalDynamicPrice();
  });

  dom.bottleSelector?.addEventListener("click", (event) => {
    const btn = event.target.closest(".opt-btn");
    if (!btn || btn.disabled) return;
    appState.selectedBottleType = btn.dataset.type;
    appState.selectedDiscount = Number(btn.dataset.discount);
    updateModalOptionButtons();
    updateModalDynamicPrice();
  });

  dom.modalAddBtn?.addEventListener("click", () => {
    if (!appState.currentModalPerfume) return;
    const configuredPrice = calculateModalPrice();
    window.addToCart(
      appState.currentModalPerfume.id,
      appState.selectedSize,
      appState.selectedBottleType,
      configuredPrice,
      true
    );
    closeProductModal();
  });
}

// ==========================================
// 3. CARRELLO, LOCALSTORAGE E CHECKOUT (Area Ludovico)
// ==========================================

const CART_STORAGE_KEY = typeof STORAGE_KEY !== "undefined" ? STORAGE_KEY : "optimist_parfums_cart_v1";
const SHIPPING_FREE_LIMIT = typeof FREE_SHIPPING_THRESHOLD !== "undefined" ? FREE_SHIPPING_THRESHOLD : 50;
const SHIPPING_STD_COST = typeof STANDARD_SHIPPING_COST !== "undefined" ? STANDARD_SHIPPING_COST : 6;

function loadCartFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];

    return saved
      .filter(
        (item) =>
          item &&
          item.key &&
          item.id !== undefined &&
          (item.nome || item.name) &&
          Number.isFinite(Number(item.unitPrice ?? item.price))
      )
      .map((item) => ({
        key: String(item.key),
        id: item.id,
        nome: String(item.nome || item.name),
        size: Number(String(item.size).replace(/\D/g, "")) || 50,
        bottleType: String(item.bottleType || "Flacone Standard"),
        unitPrice: Number(item.unitPrice ?? item.price),
        qty: Math.max(1, Number.parseInt(item.qty, 10) || 1)
      }));
  } catch (error) {
    console.warn("Carrello salvato non valido. Reimpostato.", error);
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(appState.cart));
  } catch (error) {
    console.warn("Impossibile salvare il carrello nel localStorage.", error);
  }
}

function showCartView(viewName) {
  if (dom.cartItemsView) dom.cartItemsView.hidden = viewName !== "items";
  if (dom.checkoutView) dom.checkoutView.hidden = viewName !== "checkout";
  if (dom.orderSuccessView) dom.orderSuccessView.hidden = viewName !== "success";
  if (dom.cartFooter) dom.cartFooter.hidden = viewName !== "items" || appState.cart.length === 0;
}

function openCartDrawer() {
  if (typeof setMariahVisibility === "function") setMariahVisibility(false);
  showCartView("items");
  if (dom.cartOverlay) dom.cartOverlay.hidden = false;
  dom.cartDrawer?.classList.add("open");
  dom.cartDrawer?.setAttribute("aria-hidden", "false");
  if (typeof triggerPerfumeSprayAnimation === "function") triggerPerfumeSprayAnimation();
}

function closeCartDrawer() {
  dom.cartDrawer?.classList.remove("open");
  dom.cartDrawer?.setAttribute("aria-hidden", "true");
  if (dom.cartOverlay) dom.cartOverlay.hidden = true;
  if (typeof setMariahVisibility === "function") setMariahVisibility(true);
}

window.addToCart = function (
  itemOrId,
  size = 50,
  bottleType = "Flacone Standard",
  unitPrice = null,
  shouldOpenDrawer = true
) {
  let perfume = itemOrId;

  if (typeof itemOrId === "number" || typeof itemOrId === "string") {
    perfume = getCatalog().find((item) => String(item.id) === String(itemOrId));
  }

  if (!perfume) return;

  const numericSize = Number(String(size).replace(/\D/g, "")) || 50;
  const finalBottleType = perfume.bottleType || bottleType;
  const finalUnitPrice =
    unitPrice !== null
      ? Number(unitPrice)
      : perfume.price !== undefined
        ? Number(perfume.price)
        : Number(perfume.prezzoBase);

  const perfumeName = perfume.nome || perfume.name;
  const cartItemKey = `${perfume.id}-${numericSize}-${finalBottleType}`;
  const existingItem = appState.cart.find((item) => item.key === cartItemKey);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    appState.cart.push({
      key: cartItemKey,
      id: perfume.id,
      nome: perfumeName,
      size: numericSize,
      bottleType: finalBottleType,
      unitPrice: finalUnitPrice,
      qty: 1
    });
  }

  saveCartToStorage();
  renderCart();

  if (typeof showToast === "function") {
    showToast(`✦ ${perfumeName} (${numericSize} ml) aggiunto al carrello`);
  }

  if (shouldOpenDrawer) {
    openCartDrawer();
  }
};

// Alias di compatibilità
window.aggiungiAlCarrello = window.addToCart;

function changeItemQuantity(itemKey, delta) {
  const item = appState.cart.find((entry) => entry.key === itemKey);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    appState.cart = appState.cart.filter((entry) => entry.key !== itemKey);
  }

  saveCartToStorage();
  renderCart();
}

function removeCartItem(itemKey) {
  appState.cart = appState.cart.filter((entry) => entry.key !== itemKey);
  saveCartToStorage();
  renderCart();
}

function clearCart() {
  appState.cart = [];
  saveCartToStorage();
  renderCart();
  if (typeof showToast === "function") showToast("Carrello svuotato");
}

function renderCart() {
  const totalItemsCount = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  if (dom.cartBadge) dom.cartBadge.textContent = totalItemsCount;

  const subtotal = appState.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const hasFreeShipping = subtotal >= SHIPPING_FREE_LIMIT;
  const shippingCost = subtotal === 0 ? 0 : hasFreeShipping ? 0 : SHIPPING_STD_COST;
  const finalTotal = subtotal + shippingCost;

  const progressPercent = Math.min((subtotal / SHIPPING_FREE_LIMIT) * 100, 100);
  if (dom.shippingProgressBar) dom.shippingProgressBar.style.width = `${progressPercent}%`;

  if (dom.shippingTracker && dom.shippingMessage) {
    if (subtotal === 0) {
      dom.shippingTracker.classList.remove("unlocked");
      dom.shippingMessage.textContent = `Spedizione gratuita per ordini superiori a ${formatPrice(SHIPPING_FREE_LIMIT)}`;
    } else if (hasFreeShipping) {
      dom.shippingTracker.classList.add("unlocked");
      dom.shippingMessage.textContent = "✦ Hai sbloccato la spedizione gratuita carbon-neutral!";
    } else {
      dom.shippingTracker.classList.remove("unlocked");
      const remaining = SHIPPING_FREE_LIMIT - subtotal;
      dom.shippingMessage.textContent = `Aggiungi ${formatPrice(remaining)} per ottenere la spedizione gratuita`;
    }
  }

  if (!dom.cartItemsList) return;

  if (appState.cart.length === 0) {
    dom.cartItemsList.innerHTML = `
      <div class="empty-state">
        <p>Il tuo carrello botanico è vuoto.</p>
        <p class="empty-state-hint">
          Clicca su un flacone per aprirne la piramide olfattiva o premi Acquista.
        </p>
      </div>
    `;
    if (dom.cartFooter) dom.cartFooter.hidden = true;
    return;
  }

  const catalog = getCatalog();
  dom.cartItemsList.innerHTML = appState.cart
    .map((item) => {
      const rowTotal = item.unitPrice * item.qty;
      const sourcePerfume = catalog.find((p) => String(p.id) === String(item.id)) || catalog[0];
      return `
        <div class="cart-item">
          <div class="cart-item-artwork">
            ${sourcePerfume ? renderRealisticBottleScene(sourcePerfume) : ""}
          </div>
          <div class="cart-item-info">
            <div class="cart-item-title">${escapeHtml(item.nome)}</div>
            <div class="cart-item-meta">${item.size} ml • ${escapeHtml(item.bottleType)}</div>

            <div class="cart-item-controls">
              <div class="qty-box">
                <button type="button" class="qty-btn" data-qty-action="dec" data-key="${escapeHtml(item.key)}" aria-label="Riduci quantità">−</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-action="inc" data-key="${escapeHtml(item.key)}" aria-label="Aumenta quantità">+</button>
              </div>

              <strong>${formatPrice(rowTotal)}</strong>

              <button type="button" class="remove-item-btn" data-remove-key="${escapeHtml(item.key)}">
                Rimuovi
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  if (dom.cartSubtotalEl) dom.cartSubtotalEl.textContent = formatPrice(subtotal);
  if (dom.cartShippingEl) dom.cartShippingEl.textContent = hasFreeShipping ? "Gratuita" : formatPrice(shippingCost);
  if (dom.cartTotalEl) dom.cartTotalEl.textContent = formatPrice(finalTotal);

  if (dom.cartItemsView && !dom.cartItemsView.hidden && dom.cartFooter) {
    dom.cartFooter.hidden = false;
  }
}

function validateCheckoutForm() {
  let isValid = true;

  const nameInput = document.getElementById("cust-name");
  const emailInput = document.getElementById("cust-email");
  const addressInput = document.getElementById("cust-address");
  const capInput = document.getElementById("cust-cap");
  const paymentInput = document.getElementById("cust-payment");

  document.getElementById("err-name").textContent = "";
  document.getElementById("err-email").textContent = "";
  document.getElementById("err-address").textContent = "";
  document.getElementById("err-cap").textContent = "";
  document.getElementById("err-payment").textContent = "";

  if (!nameInput || nameInput.value.trim().length < 3) {
    document.getElementById("err-name").textContent = "Inserisci nome e cognome validi (min. 3 caratteri).";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
    document.getElementById("err-email").textContent = "Inserisci un indirizzo email valido.";
    isValid = false;
  }

  if (!addressInput || addressInput.value.trim().length < 5) {
    document.getElementById("err-address").textContent = "Inserisci un indirizzo completo.";
    isValid = false;
  }

  const capRegex = /^[0-9]{5}$/;
  if (!capInput || !capRegex.test(capInput.value.trim())) {
    document.getElementById("err-cap").textContent = "Il CAP deve essere composto da 5 cifre.";
    isValid = false;
  }

  if (!paymentInput || paymentInput.value === "") {
    document.getElementById("err-payment").textContent = "Seleziona un metodo di pagamento.";
    isValid = false;
  }

  return isValid;
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (!validateCheckoutForm()) return;

  const customerName = document.getElementById("cust-name").value.trim();
  const customerAddress = document.getElementById("cust-address").value.trim();
  const customerCap = document.getElementById("cust-cap").value.trim();
  const paymentMethod = document.getElementById("cust-payment").value;
  const paidTotal = dom.cartTotalEl ? dom.cartTotalEl.textContent : formatPrice(0);
  const orderCode = "OPT-" + Math.floor(100000 + Math.random() * 900000);

  if (dom.orderSummaryText) {
    dom.orderSummaryText.textContent = `Grazie ${customerName}! La tua fragranza botanica è in preparazione.`;
  }
  if (dom.orderReceiptBox) {
    dom.orderReceiptBox.innerHTML = `
      <p><strong>Codice Ordine:</strong> ${escapeHtml(orderCode)}</p>
      <p><strong>Spedizione a:</strong> ${escapeHtml(customerAddress)} (${escapeHtml(customerCap)})</p>
      <p><strong>Pagamento:</strong> ${escapeHtml(paymentMethod)}</p>
      <p><strong>Totale Pagato:</strong> ${escapeHtml(paidTotal)}</p>
    `;
  }

  appState.cart = [];
  saveCartToStorage();
  renderCart();
  dom.checkoutForm?.reset();
  showCartView("success");
}

function initCartEvents() {
  dom.openCartBtn?.addEventListener("click", openCartDrawer);
  dom.closeCartBtn?.addEventListener("click", closeCartDrawer);
  dom.clearCartBtn?.addEventListener("click", clearCart);
  dom.cartOverlay?.addEventListener("click", closeCartDrawer);

  dom.cartItemsList?.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("button[data-qty-action]");
    if (qtyBtn) {
      const delta = qtyBtn.dataset.qtyAction === "inc" ? 1 : -1;
      changeItemQuantity(qtyBtn.dataset.key, delta);
      return;
    }

    const removeBtn = event.target.closest("button[data-remove-key]");
    if (removeBtn) {
      removeCartItem(removeBtn.dataset.removeKey);
    }
  });

  dom.goToCheckoutBtn?.addEventListener("click", () => showCartView("checkout"));
  dom.backToCartBtn?.addEventListener("click", () => showCartView("items"));
  dom.checkoutForm?.addEventListener("submit", handleCheckoutSubmit);
  dom.continueShoppingBtn?.addEventListener("click", closeCartDrawer);
}


// ==========================================
// 4. Extra, opzioni aggiuntive (Area Comune)
// ==========================================


