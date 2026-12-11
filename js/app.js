/* ==========================================================================
   OPTIMIST PARFUMS — js/app.js
   Interazione UI, catalogo, modale piramide olfattiva, carrello e funzioni extra
   Richiede: js/products.js caricato prima di questo file
   ========================================================================== */

// ==========================================
// 1. STATO APPLICAZIONE E RIFERIMENTI DOM
// ==========================================
const TOAST_DURATION_MS = 2400;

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
  limitedCollabBanner: document.getElementById("limited-collab-banner"),
  openZhillaModalBtn: document.getElementById("open-zhilla-modal-btn"),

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

// ==========================================
// FUNZIONI DI UTILITÀ
// ==========================================
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getCatalog() {
  return typeof perfumesCatalog !== "undefined" ? perfumesCatalog : [];
}

function formatPrice(amount) {
  return `${Number(amount || 0).toFixed(2).replace(".", ",")} €`;
}

function getFallbackImg() {
  return typeof FALLBACK_LANDSCAPE_IMG !== "undefined"
    ? FALLBACK_LANDSCAPE_IMG
    : "./assets/img/image_56ac8b.png";
}

function renderRealisticBottleScene(perfume) {
  const imgSrc = escapeHtml(perfume.immagineFlacone || getFallbackImg());
  const fallbackSrc = escapeHtml(getFallbackImg());
  const altText = escapeHtml(`${perfume.nome} - ${perfume.paesaggio}`);
  const accent = escapeHtml(perfume.coloreAccento || "#581823");

  return `
    <div class="bottle-scene" style="--accent-color: ${accent};">
      <img
        src="${imgSrc}"
        alt="${altText}"
        class="bottle-photo"
        loading="lazy"
        onerror="this.onerror=null;this.src='${fallbackSrc}';"
      >
    </div>
  `;
}

// ==========================================
// 1. CATALOGO, RICERCA E FILTRI
// ==========================================
function getFilteredAndSortedPerfumes() {
  const query = appState.searchQuery.trim().toLowerCase();

  const filtered = getCatalog().filter((perfume) => {
    const matchesCategory =
      appState.activeCategory === "Tutte" ||
      perfume.categoria === appState.activeCategory;

    if (!matchesCategory) return false;
    if (!query) return true;

    const searchableText = [
      perfume.nome,
      perfume.categoria,
      perfume.paesaggio,
      perfume.descrizione,
      perfume.noteTesta,
      perfume.noteCuore,
      perfume.noteFondo
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });

  const sorted = [...filtered];
  if (appState.sortOption === "price-asc") {
    sorted.sort((a, b) => a.prezzoBase - b.prezzoBase);
  } else if (appState.sortOption === "price-desc") {
    sorted.sort((a, b) => b.prezzoBase - a.prezzoBase);
  } else if (appState.sortOption === "name-asc") {
    sorted.sort((a, b) => a.nome.localeCompare(b.nome, "it"));
  }

  return sorted;
}

function renderCatalog() {
  if (!dom.productsGrid) return;

  // Mostra il banner speciale Zhilla solo nella sezione "Edizioni Limitate"
  const limitedBanner = dom.limitedCollabBanner || document.getElementById("limited-collab-banner");
  if (limitedBanner) {
    limitedBanner.hidden = appState.activeCategory !== "Edizioni Limitate";
  }
 const collabBanner = document.getElementById("limited-collab-banner");
  const collabBanner2 = document.getElementById("limited-collab-banner-2");
  const collabBanner3 = document.getElementById("limited-collab-banner-3");
  const isLimitedCategory = appState.activeCategory === "Edizioni Limitate";

  if (collabBanner) collabBanner.hidden = !isLimitedCategory;
  if (collabBanner2) collabBanner2.hidden = !isLimitedCategory;
  if (collabBanner3) collabBanner3.hidden = !isLimitedCategory

  const list = getFilteredAndSortedPerfumes();

  if (dom.resultsCounter) {
    dom.resultsCounter.textContent =
      list.length === 1
        ? "1 fragranza trovata"
        : `${list.length} fragranze trovate`;
  }

  if (list.length === 0) {
    dom.productsGrid.innerHTML = `
      <div class="empty-catalog-box">
        <h3>Nessuna fragranza trovata</h3>
        <p>Prova a modificare i filtri o a cercare un'altra nota olfattiva.</p>
        <button type="button" class="btn-primary" id="inline-reset-btn">Mostra tutte le fragranze</button>
      </div>
    `;
    document.getElementById("inline-reset-btn")?.addEventListener("click", resetFilters);
    return;
  }

  dom.productsGrid.innerHTML = list
    .map((perfume) => {
      const isCollab = ["opt-11", "opt-12", "opt-13"].includes(perfume.id);
      const badgeText = isCollab
        ? "✦ Special Collab"
        : perfume.ricaricabile
          ? "♻ Refill -15%"
          : "✦ Ed. Numerata";

      return `
        <article class="product-card ${isCollab ? "product-card-collab" : ""}" data-id="${escapeHtml(perfume.id)}">
          <div class="card-media" data-open-id="${escapeHtml(perfume.id)}">
            ${renderRealisticBottleScene(perfume)}
            <span class="card-badge">${escapeHtml(perfume.categoria)}</span>
            <span class="card-refill-tag">${badgeText}</span>
          </div>

          <div class="card-body">
            <p class="card-landscape">${escapeHtml(perfume.paesaggio)}</p>
            <h3 class="card-title">${escapeHtml(perfume.nome)}</h3>
            <p class="card-desc">${escapeHtml(perfume.descrizione)}</p>

            <div class="card-notes-preview">
              <strong>Note chiave:</strong> ${escapeHtml(perfume.noteTesta)}
            </div>

            <div class="card-footer">
              <div class="card-price">
                <span class="price-from">50 ml</span>
                <strong>${formatPrice(perfume.prezzoBase)}</strong>
              </div>
              <div class="card-actions">
                <button type="button" class="btn-outline" data-open-id="${escapeHtml(perfume.id)}">Dettagli</button>
                <button type="button" class="btn-primary" data-quick-buy="${escapeHtml(perfume.id)}">Acquista</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function resetFilters() {
  appState.activeCategory = "Tutte";
  appState.searchQuery = "";
  appState.sortOption = "default";

  if (dom.searchInput) dom.searchInput.value = "";
  if (dom.sortSelect) dom.sortSelect.value = "default";

  dom.categoryFilters?.querySelectorAll(".filter-btn").forEach((btn) => {
    const isAll = btn.dataset.category === "Tutte";
    btn.classList.toggle("active", isAll);
    btn.setAttribute("aria-pressed", String(isAll));
  });

  renderCatalog();
}

function initCatalogEvents() {
  dom.categoryFilters?.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    appState.activeCategory = btn.dataset.category || "Tutte";
    dom.categoryFilters.querySelectorAll(".filter-btn").forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });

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

  dom.resetFiltersBtn?.addEventListener("click", resetFilters);

  dom.productsGrid?.addEventListener("click", (event) => {
    const openBtn = event.target.closest("[data-open-id]");
    if (openBtn?.dataset.openId) {
      window.openProductModal(openBtn.dataset.openId);
      return;
    }

    const buyBtn = event.target.closest("[data-quick-buy]");
    if (buyBtn?.dataset.quickBuy) {
      window.addToCart(buyBtn.dataset.quickBuy, 50, "Flacone Standard", null, true);
    }
  });
}

// ==========================================
// 2. MODALE DETTAGLIO PRODOTTO & PIRAMIDE OLFATTIVA
// ==========================================
function calculateSelectedPrice() {
  const perfume = appState.currentModalPerfume;
  if (!perfume) return 0;

  const sizePrice = perfume.prezzoBase * appState.selectedMultiplier;
  const finalPrice = sizePrice * (1 - appState.selectedDiscount);
  return Math.round(finalPrice * 100) / 100;
}

function updateModalPriceDisplay() {
  if (!dom.modalPrice) return;
  dom.modalPrice.textContent = formatPrice(calculateSelectedPrice());
}

window.openProductModal = function openProductModal(perfumeId) {
  const perfume = getCatalog().find((item) => item.id === perfumeId);
  if (!perfume || !dom.productModal) return;

  appState.currentModalPerfume = perfume;
  appState.selectedSize = 50;
  appState.selectedMultiplier = 1;
  appState.selectedBottleType = "Flacone Standard";
  appState.selectedDiscount = 0;

  if (dom.modalLandscapeBg) {
    dom.modalLandscapeBg.style.backgroundImage = `url("${perfume.immaginePaesaggio || getFallbackImg()}")`;
  }
  if (dom.modalArtworkBox) {
    dom.modalArtworkBox.innerHTML = renderRealisticBottleScene(perfume);
  }
  if (dom.modalCategoryBadge) dom.modalCategoryBadge.textContent = perfume.categoria;
  if (dom.modalRefillBadge) {
    dom.modalRefillBadge.textContent = perfume.ricaricabile
      ? "♻ Refill disponibile (-15%)"
      : "✦ Edizione Limitata Numerata";
  }
  if (dom.modalLandscapeLabel) dom.modalLandscapeLabel.textContent = perfume.paesaggio;
  if (dom.modalTitle) dom.modalTitle.textContent = perfume.nome;
  if (dom.modalDesc) dom.modalDesc.textContent = perfume.descrizione;
  if (dom.modalIntensity) dom.modalIntensity.textContent = perfume.intensita;
  if (dom.modalNoteTop) dom.modalNoteTop.textContent = perfume.noteTesta;
  if (dom.modalNoteHeart) dom.modalNoteHeart.textContent = perfume.noteCuore;
  if (dom.modalNoteBase) dom.modalNoteBase.textContent = perfume.noteFondo;

  // Reset selezione formato a 50 ml
  dom.sizeSelector?.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === "50");
  });

  // Reset selezione confezione
  dom.bottleSelector?.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.type === "Flacone Standard");
  });

  if (dom.refillOptionBtn) {
    dom.refillOptionBtn.disabled = !perfume.ricaricabile;
    dom.refillOptionBtn.hidden = !perfume.ricaricabile;
  }

  updateModalPriceDisplay();
  dom.productModal.hidden = false;
  document.body.style.overflow = "hidden";
};

function closeProductModal() {
  if (!dom.productModal) return;
  dom.productModal.hidden = true;
  document.body.style.overflow = "";
}

function initModalEvents() {
  dom.closeModalBtn?.addEventListener("click", closeProductModal);

  dom.productModal?.addEventListener("click", (event) => {
    if (event.target === dom.productModal) {
      closeProductModal();
    }
  });

  dom.sizeSelector?.addEventListener("click", (event) => {
    const btn = event.target.closest(".opt-btn");
    if (!btn) return;

    appState.selectedSize = Number(btn.dataset.size) || 50;
    appState.selectedMultiplier = Number(btn.dataset.mult) || 1;

    dom.sizeSelector.querySelectorAll(".opt-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });

    updateModalPriceDisplay();
  });

  dom.bottleSelector?.addEventListener("click", (event) => {
    const btn = event.target.closest(".opt-btn");
    if (!btn || btn.disabled) return;

    appState.selectedBottleType = btn.dataset.type || "Flacone Standard";
    appState.selectedDiscount = Number(btn.dataset.discount) || 0;

    dom.bottleSelector.querySelectorAll(".opt-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });

    updateModalPriceDisplay();
  });

  dom.modalAddBtn?.addEventListener("click", () => {
    const perfume = appState.currentModalPerfume;
    if (!perfume) return;

    const unitPrice = calculateSelectedPrice();
    window.addToCart(
      perfume.id,
      appState.selectedSize,
      appState.selectedBottleType,
      unitPrice,
      true
    );
    closeProductModal();
  });
}

// ==========================================
// 3. CARRELLO, STORAGE E CHECKOUT
// ==========================================
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(
      typeof STORAGE_KEY !== "undefined" ? STORAGE_KEY : "optimist_parfums_cart_v1"
    );
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(
      typeof STORAGE_KEY !== "undefined" ? STORAGE_KEY : "optimist_parfums_cart_v1",
      JSON.stringify(appState.cart)
    );
  } catch {
    // Ignora eventuali limiti dello storage in modalità privata
  }
}

function openCartDrawer() {
  if (!dom.cartDrawer || !dom.cartOverlay) return;
  dom.cartOverlay.hidden = false;
  dom.cartDrawer.classList.add("open");
  dom.cartDrawer.setAttribute("aria-hidden", "false");
  showCartStep("items");
}

function closeCartDrawer() {
  if (!dom.cartDrawer || !dom.cartOverlay) return;
  dom.cartDrawer.classList.remove("open");
  dom.cartDrawer.setAttribute("aria-hidden", "true");
  dom.cartOverlay.hidden = true;
}

function showCartStep(step) {
  if (dom.cartItemsView) dom.cartItemsView.hidden = step !== "items";
  if (dom.checkoutView) dom.checkoutView.hidden = step !== "checkout";
  if (dom.orderSuccessView) dom.orderSuccessView.hidden = step !== "success";
  if (dom.cartFooter) dom.cartFooter.hidden = step !== "items" || appState.cart.length === 0;
  if (dom.shippingTracker) dom.shippingTracker.hidden = step === "success";
}

window.addToCart = function addToCart(
  perfumeId,
  size = 50,
  bottleType = "Flacone Standard",
  customUnitPrice = null,
  openDrawerAfter = false
) {
  const perfume = getCatalog().find((p) => p.id === perfumeId);
  if (!perfume) return;

  const mult = size === 30 ? 0.72 : size === 100 ? 1.65 : 1;
  const discount = bottleType.includes("Refill") ? 0.15 : 0;
  const computedPrice =
    customUnitPrice !== null
      ? customUnitPrice
      : Math.round(perfume.prezzoBase * mult * (1 - discount) * 100) / 100;

  const itemKey = `${perfume.id}_${size}_${bottleType}`;
  const existing = appState.cart.find((entry) => entry.key === itemKey);

  if (existing) {
    existing.qty += 1;
  } else {
    appState.cart.push({
      key: itemKey,
      id: perfume.id,
      nome: perfume.nome,
      immagine: perfume.immagineFlacone,
      size,
      bottleType,
      unitPrice: computedPrice,
      qty: 1
    });
  }

  saveCartToStorage();
  renderCart();
  showToast(`${perfume.nome} (${size} ml) aggiunto al carrello`);

  if (openDrawerAfter) {
    openCartDrawer();
    triggerPerfumeSprayAnimation();
  }
};

function renderCart() {
  const totalQty = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = appState.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  const freeThreshold =
    typeof FREE_SHIPPING_THRESHOLD !== "undefined" ? FREE_SHIPPING_THRESHOLD : 50;
  const stdShipping =
    typeof STANDARD_SHIPPING_COST !== "undefined" ? STANDARD_SHIPPING_COST : 6;

  const shipping = subtotal === 0 || subtotal >= freeThreshold ? 0 : stdShipping;
  const total = subtotal + shipping;

  if (dom.cartBadge) dom.cartBadge.textContent = String(totalQty);
  if (dom.cartSubtotalEl) dom.cartSubtotalEl.textContent = formatPrice(subtotal);
  if (dom.cartShippingEl) {
    dom.cartShippingEl.textContent = shipping === 0 && subtotal > 0 ? "Gratuita" : formatPrice(shipping);
  }
  if (dom.cartTotalEl) dom.cartTotalEl.textContent = formatPrice(total);

  // Barra progresso spedizione gratuita
  if (dom.shippingMessage && dom.shippingProgressBar) {
    if (subtotal >= freeThreshold) {
      dom.shippingMessage.textContent = "✦ Hai ottenuto la spedizione gratuita carbon-neutral!";
      dom.shippingProgressBar.style.width = "100%";
    } else {
      const remaining = freeThreshold - subtotal;
      const pct = Math.min(100, Math.round((subtotal / freeThreshold) * 100));
      dom.shippingMessage.textContent = `Aggiungi ${formatPrice(remaining)} per la spedizione gratuita`;
      dom.shippingProgressBar.style.width = `${pct}%`;
    }
  }

  if (!dom.cartItemsList) return;

  if (appState.cart.length === 0) {
    dom.cartItemsList.innerHTML = `
      <div class="empty-cart-state">
        <p>Il tuo carrello botanico è ancora vuoto.</p>
        <small>Esplora le fragranze o chiedi consiglio a MariahTheOptimist.</small>
      </div>
    `;
    if (dom.cartFooter) dom.cartFooter.hidden = true;
    return;
  }

  if (dom.cartFooter && dom.cartItemsView && !dom.cartItemsView.hidden) {
    dom.cartFooter.hidden = false;
  }

  dom.cartItemsList.innerHTML = appState.cart
    .map(
      (item) => `
        <div class="cart-item-row" data-key="${escapeHtml(item.key)}">
          <img
            src="${escapeHtml(item.immagine || getFallbackImg())}"
            alt="${escapeHtml(item.nome)}"
            class="cart-item-thumb"
            onerror="this.onerror=null;this.src='${escapeHtml(getFallbackImg())}';"
          >
          <div class="cart-item-details">
            <h4>${escapeHtml(item.nome)}</h4>
            <p>${item.size} ml • ${escapeHtml(item.bottleType)}</p>
            <strong>${formatPrice(item.unitPrice * item.qty)}</strong>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-item-key="${escapeHtml(item.key)}" aria-label="Riduci quantità">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-item-key="${escapeHtml(item.key)}" aria-label="Aumenta quantità">+</button>
            <button type="button" class="remove-item-btn" data-remove-key="${escapeHtml(item.key)}" aria-label="Rimuovi articolo">✕</button>
          </div>
        </div>
      `
    )
    .join("");
}

function initCartEvents() {
  dom.openCartBtn?.addEventListener("click", openCartDrawer);
  dom.closeCartBtn?.addEventListener("click", closeCartDrawer);
  dom.cartOverlay?.addEventListener("click", closeCartDrawer);

  dom.clearCartBtn?.addEventListener("click", () => {
    appState.cart = [];
    saveCartToStorage();
    renderCart();
    showCartStep("items");
  });

  dom.cartItemsList?.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-qty-delta]");
    if (qtyBtn) {
      const key = qtyBtn.dataset.itemKey;
      const delta = Number(qtyBtn.dataset.qtyDelta);
      const item = appState.cart.find((entry) => entry.key === key);
      if (!item) return;

      item.qty += delta;
      if (item.qty <= 0) {
        appState.cart = appState.cart.filter((entry) => entry.key !== key);
      }
      saveCartToStorage();
      renderCart();
      return;
    }

    const removeBtn = event.target.closest("[data-remove-key]");
    if (removeBtn) {
      const key = removeBtn.dataset.removeKey;
      appState.cart = appState.cart.filter((entry) => entry.key !== key);
      saveCartToStorage();
      renderCart();
    }
  });

  dom.goToCheckoutBtn?.addEventListener("click", () => {
    if (appState.cart.length === 0) return;
    showCartStep("checkout");
  });

  dom.backToCartBtn?.addEventListener("click", () => {
    showCartStep("items");
  });

  dom.checkoutForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("cust-name");
    const emailInput = document.getElementById("cust-email");
    const addressInput = document.getElementById("cust-address");
    const capInput = document.getElementById("cust-cap");
    const paymentInput = document.getElementById("cust-payment");

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const address = addressInput?.value.trim() || "";
    const cap = capInput?.value.trim() || "";
    const payment = paymentInput?.value.trim() || "";

    let isValid = true;

    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
      if (msg) isValid = false;
    };

    setErr("err-name", name.length < 2 ? "Inserisci nome e cognome validi." : "");
    setErr("err-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Inserisci un'email valida." : "");
    setErr("err-address", address.length < 5 ? "Inserisci un indirizzo completo." : "");
    setErr("err-cap", !/^\d{5}$/.test(cap) ? "Il CAP deve avere 5 cifre." : "");
    setErr("err-payment", !payment ? "Seleziona un metodo di pagamento." : "");

    if (!isValid) return;

    const orderItemsHtml = appState.cart
      .map((item) => `<div>• ${escapeHtml(item.nome)} (${item.size} ml, ${escapeHtml(item.bottleType)}) × ${item.qty}</div>`)
      .join("");

    if (dom.orderSummaryText) {
      dom.orderSummaryText.textContent = `Grazie ${name}, il tuo ordine è stato registrato e verrà spedito a ${address} (${cap}).`;
    }
    if (dom.orderReceiptBox) {
      dom.orderReceiptBox.innerHTML = `
        <strong>Riepilogo ordine (${escapeHtml(payment)}):</strong>
        ${orderItemsHtml}
      `;
    }

    appState.cart = [];
    saveCartToStorage();
    renderCart();
    dom.checkoutForm.reset();
    showCartStep("success");
    triggerPerfumeSprayAnimation();
  });

  dom.continueShoppingBtn?.addEventListener("click", () => {
    closeCartDrawer();
    showCartStep("items");
  });
}

// ==========================================
// 4. EXTRA (TOAST, MARQUEE, VISTE AZIENDA, MARIAH)
// ==========================================
function showToast(text) {
  if (!dom.toastNotification || !dom.toastMessage) return;
  dom.toastMessage.textContent = text;
  dom.toastNotification.hidden = false;

  if (appState.toastTimeoutId) clearTimeout(appState.toastTimeoutId);
  appState.toastTimeoutId = setTimeout(() => {
    dom.toastNotification.hidden = true;
  }, TOAST_DURATION_MS);
}

function triggerPerfumeSprayAnimation() {
  if (!dom.perfumeSprayFx) return;
  dom.perfumeSprayFx.classList.remove("spraying");
  void dom.perfumeSprayFx.offsetWidth;
  dom.perfumeSprayFx.classList.add("spraying");
}

function renderTopMarquee() {
  if (!dom.topPerfumesMarquee) return;
  const catalog = getCatalog();
  const doubledList = [...catalog, ...catalog];

  dom.topPerfumesMarquee.innerHTML = doubledList
    .map(
      (perfume) => `
        <div class="marquee-item" data-marquee-id="${escapeHtml(perfume.id)}">
          <div class="marquee-bottle-box">
            ${renderRealisticBottleScene(perfume)}
          </div>
          <div class="marquee-item-title">${escapeHtml(perfume.nome)}</div>
          <div class="marquee-item-price">${formatPrice(perfume.prezzoBase)}</div>
        </div>
      `
    )
    .join("");
}

function renderProcessSteps() {
  if (!dom.processStepsGrid || typeof companyProcessSteps === "undefined") return;
  dom.processStepsGrid.innerHTML = companyProcessSteps
    .map(
      (item) => `
        <article class="process-card">
          <span class="process-step-num">${escapeHtml(item.step)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>
      `
    )
    .join("");
}

function switchMainView(view) {
  const isProcessView = view === "process";

  if (dom.catalogSection) dom.catalogSection.hidden = isProcessView;
  if (dom.howWeWorkSection) dom.howWeWorkSection.hidden = !isProcessView;

  dom.navCatalogBtn?.classList.toggle("active-nav", !isProcessView);
  dom.navHowWeWorkBtn?.classList.toggle("active-nav", isProcessView);

  if (isProcessView) {
    renderProcessSteps();
    dom.howWeWorkSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function mountMariahTheOptimistWidget() {
  const avatarSrc =
    typeof MARIAH_AVATAR_IMG !== "undefined"
      ? MARIAH_AVATAR_IMG
      : "./assets/img/Gemini_Generated_Image_ge6d2wge6d2wge6d.jpeg";

  const dock = document.createElement("div");
  dock.className = "mariah-dock";
  dock.id = "mariah-the-optimist-dock";
  dock.innerHTML = `
    <section id="mariah-dialog-panel" class="mariah-dialog-panel" hidden aria-label="Chat con MariahTheOptimist">
      <div class="mariah-panel-header">
        <div class="mariah-header-identity">
          <img src="${escapeHtml(avatarSrc)}" alt="MariahTheOptimist" class="mariah-header-avatar">
          <div>
            <h3>MariahTheOptimist</h3>
            <small>Consigliera botanica Optimist Parfums</small>
          </div>
        </div>
        <button type="button" id="mariah-close-btn" class="mariah-close-btn" aria-label="Chiudi chat">✕</button>
      </div>

      <div class="mariah-panel-body">
        <p class="mariah-intro-msg">
          Ciao! Sono <strong>MariahTheOptimist</strong>. Dimmi che atmosfera cerchi e ti scelgo i 3 profumi più adatti a te!
        </p>

        <div class="mariah-step-group">
          <span class="mariah-step-label">1. Momento / Mood</span>
          <div class="mariah-chip-row" id="mariah-mood-group">
            <button type="button" class="mariah-choice-btn active" data-mood="giorno-fresco">Giorno &amp; Fresco</button>
            <button type="button" class="mariah-choice-btn" data-mood="sera-calda">Sera &amp; Speziato</button>
            <button type="button" class="mariah-choice-btn" data-mood="natura-bosco">Bosco &amp; Natura</button>
          </div>
        </div>

        <div class="mariah-step-group">
          <span class="mariah-step-label">2. Famiglia o nota preferita</span>
          <div class="mariah-chip-row" id="mariah-note-group">
            <button type="button" class="mariah-choice-btn active" data-note="">Qualsiasi</button>
            <button type="button" class="mariah-choice-btn" data-note="Agrumati">Agrumi</button>
            <button type="button" class="mariah-choice-btn" data-note="Fioriti">Fioriti &amp; Verdi</button>
            <button type="button" class="mariah-choice-btn" data-note="Legnosi">Legni &amp; Spezie</button>
            <button type="button" class="mariah-choice-btn" data-note="Limit">Ed. Limitate</button>
          </div>
        </div>

        <div class="mariah-step-group">
          <span class="mariah-step-label">3. Intensità desiderata</span>
          <div class="mariah-chip-row" id="mariah-intensity-group">
            <button type="button" class="mariah-choice-btn" data-intensity="2">Leggera (2/5)</button>
            <button type="button" class="mariah-choice-btn active" data-intensity="3">Media (3/5)</button>
            <button type="button" class="mariah-choice-btn" data-intensity="5">Intensa (5/5)</button>
          </div>
        </div>

        <label class="mariah-refill-toggle">
          <input type="checkbox" id="mariah-refill-checkbox">
          Preferisco flaconi ricaricabili Refill (-15%)
        </label>

        <div class="mariah-step-group">
          <span class="mariah-step-label">I migliori per te</span>
          <div id="mariah-recommendations-list" class="mariah-results-box"></div>
        </div>
      </div>
    </section>

    <div class="mariah-launcher-row">
      <button type="button" id="mariah-bubble-btn" class="mariah-speech-bubble" aria-label="Chiedi consiglio a MariahTheOptimist">
        <strong>MariahTheOptimist</strong>
        <span>Non sai quale profumo scegliere? Ti do una mano io!!</span>
      </button>
      <button type="button" id="mariah-avatar-btn" class="mariah-avatar-btn" aria-label="Apri MariahTheOptimist">
        <img src="${escapeHtml(avatarSrc)}" alt="MariahTheOptimist">
      </button>
    </div>
  `;
  document.body.appendChild(dock);

  const panel = document.getElementById("mariah-dialog-panel");
  const avatarBtn = document.getElementById("mariah-avatar-btn");
  const bubbleBtn = document.getElementById("mariah-bubble-btn");
  const closeBtn = document.getElementById("mariah-close-btn");
  const recList = document.getElementById("mariah-recommendations-list");
  const refillCheckbox = document.getElementById("mariah-refill-checkbox");

  function renderMariahRecommendations() {
    if (!recList || typeof getRecommendedPerfumes !== "function") return;
    const topThree = getRecommendedPerfumes(appState.mariah);
    recList.innerHTML = topThree
      .map(
        (p) => `
          <div class="mariah-rec-card">
            <img src="${escapeHtml(p.immagineFlacone)}" alt="${escapeHtml(p.nome)}" class="mariah-rec-img">
            <div class="mariah-rec-info">
              <div class="mariah-rec-title">${escapeHtml(p.nome)}</div>
              <div class="mariah-rec-sub">${escapeHtml(p.categoria)} • ${formatPrice(p.prezzoBase)}</div>
              <div class="mariah-rec-actions">
                <button type="button" class="mariah-mini-btn open" data-mariah-open="${escapeHtml(p.id)}">Scopri</button>
                <button type="button" class="mariah-mini-btn buy" data-mariah-buy="${escapeHtml(p.id)}">Acquista</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  function toggleMariahDialog(forceOpen = null) {
    appState.mariah.isOpen = forceOpen !== null ? forceOpen : !appState.mariah.isOpen;
    if (panel) panel.hidden = !appState.mariah.isOpen;
    if (appState.mariah.isOpen) {
      renderMariahRecommendations();
    }
  }

  avatarBtn?.addEventListener("click", () => toggleMariahDialog());
  bubbleBtn?.addEventListener("click", () => toggleMariahDialog(true));
  closeBtn?.addEventListener("click", () => toggleMariahDialog(false));

  document.getElementById("mariah-mood-group")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".mariah-choice-btn");
    if (!btn) return;
    appState.mariah.mood = btn.dataset.mood;
    document.querySelectorAll("#mariah-mood-group .mariah-choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMariahRecommendations();
  });

  document.getElementById("mariah-note-group")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".mariah-choice-btn");
    if (!btn) return;
    appState.mariah.noteFamily = btn.dataset.note;
    document.querySelectorAll("#mariah-note-group .mariah-choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMariahRecommendations();
  });

  document.getElementById("mariah-intensity-group")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".mariah-choice-btn");
    if (!btn) return;
    appState.mariah.intensityLevel = Number(btn.dataset.intensity);
    document.querySelectorAll("#mariah-intensity-group .mariah-choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMariahRecommendations();
  });

  refillCheckbox?.addEventListener("change", (e) => {
    appState.mariah.preferRefill = e.target.checked;
    renderMariahRecommendations();
  });

  recList?.addEventListener("click", (e) => {
    const openId = e.target.closest("[data-mariah-open]")?.dataset.mariahOpen;
    if (openId) {
      toggleMariahDialog(false);
      window.openProductModal(openId);
      return;
    }

    const buyId = e.target.closest("[data-mariah-buy]")?.dataset.mariahBuy;
    if (buyId) {
      window.addToCart(buyId, 50, "Flacone Standard", null, true);
    }
  });

  renderMariahRecommendations();
}

function initExtraEvents() {
  // Apertura scheda Zhilla dal banner nelle Edizioni Limitate
  const openZhillaBtn = dom.openZhillaModalBtn || document.getElementById("open-zhilla-modal-btn");
  openZhillaBtn?.addEventListener("click", () => {
    window.openProductModal("opt-11");
  });
  const openScorzaModalBtn = document.getElementById("open-scorza-modal-btn");
if (openScorzaModalBtn) {
  openScorzaModalBtn.addEventListener("click", () => {
    openProductModal("opt-12");
    
  });
  // Apertura scheda Santucci dal banner
  const openSantucciModalBtn = document.getElementById("open-santucci-modal-btn");
  openSantucciModalBtn?.addEventListener("click", () => {
    window.openProductModal("opt-13");
  });
}

  dom.topPerfumesMarquee?.addEventListener("click", (event) => {
    const item = event.target.closest(".marquee-item");
    if (item?.dataset.marqueeId) {
      window.openProductModal(item.dataset.marqueeId);
    }
  });

  dom.navCatalogBtn?.addEventListener("click", () => switchMainView("catalog"));
  dom.navHowWeWorkBtn?.addEventListener("click", () => switchMainView("process"));
  dom.heroProcessBtn?.addEventListener("click", () => switchMainView("process"));
  dom.backToCatalogBtn?.addEventListener("click", () => switchMainView("catalog"));

  dom.processGoCatalogBtn?.addEventListener("click", () => {
    switchMainView("catalog");
    dom.catalogSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  dom.heroExploreBtn?.addEventListener("click", () => {
    switchMainView("catalog");
    dom.catalogSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  dom.brandHomeLink?.addEventListener("click", (event) => {
    event.preventDefault();
    switchMainView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (dom.productModal && !dom.productModal.hidden) closeProductModal();
      if (dom.cartDrawer?.classList.contains("open")) closeCartDrawer();
      if (appState.mariah.isOpen) {
        appState.mariah.isOpen = false;
        const panel = document.getElementById("mariah-dialog-panel");
        if (panel) panel.hidden = true;
      }
    }
  });
}

// ==========================================
// INIZIALIZZAZIONE APPLICAZIONE
// ==========================================
function initApp() {
  appState.cart = loadCartFromStorage();

  // Area 1
  renderCatalog();
  initCatalogEvents();

  // Area 2
  initModalEvents();

  // Area 3
  renderCart();
  initCartEvents();

  // Area 4 (Extra)
  renderTopMarquee();
  mountMariahTheOptimistWidget();
  initExtraEvents();
}

initApp();
