/* ==========================================================================
   OPTIMIST PARFUMS — js/app.js
   Interazione UI, catalogo (layout card arioso originale), modale piramide
   olfattiva, Discovery Set, Gift Card, carrello, checkout e MariahTheOptimist
   Richiede: js/products.js caricato prima di questo file
   ========================================================================== */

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
  selectedGiftAmount: 50,

  cart: [],
  appliedPromoCode: null,
  toastTimeoutId: null,

  mariah: {
    isOpen: false,
    occasion: "quotidiano",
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
  limitedCollabBanner2: document.getElementById("limited-collab-banner-2"),
  limitedCollabBanner3: document.getElementById("limited-collab-banner-3"),
  openZhillaModalBtn: document.getElementById("open-zhilla-modal-btn"),
  openScorzaModalBtn: document.getElementById("open-scorza-modal-btn"),
  openSantucciModalBtn: document.getElementById("open-santucci-modal-btn"),

  // Area 2: Modale Dettaglio
  productModal: document.getElementById("product-modal"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  modalLandscapeBg: document.getElementById("modal-landscape-bg"),
  modalArtworkBox: document.getElementById("modal-artwork-box"),
  modalCategoryBadge: document.getElementById("modal-category-badge"),
  modalRefillBadge: document.getElementById("modal-refill-badge"),
  modalStockBadge: document.getElementById("modal-stock-badge"),
  modalLandscapeLabel: document.getElementById("modal-landscape-label"),
  modalTitle: document.getElementById("modal-title"),
  modalDesc: document.getElementById("modal-desc"),
  modalIntensityBox: document.getElementById("modal-intensity-box"),
  modalIntensity: document.getElementById("modal-intensity"),
  olfactoryPyramid: document.getElementById("olfactory-pyramid"),
  modalNoteTop: document.getElementById("modal-note-top"),
  modalNoteHeart: document.getElementById("modal-note-heart"),
  modalNoteBase: document.getElementById("modal-note-base"),
  discoverySetSection: document.getElementById("discovery-set-section"),
  dsVial1: document.getElementById("ds-vial-1"),
  dsVial2: document.getElementById("ds-vial-2"),
  dsVial3: document.getElementById("ds-vial-3"),
  giftcardSection: document.getElementById("giftcard-section"),
  giftcardAmountSelector: document.getElementById("giftcard-amount-selector"),
  giftRecipientName: document.getElementById("gift-recipient-name"),
  sizeConfigSection: document.getElementById("size-config-section"),
  sizeSelector: document.getElementById("size-selector"),
  bottleTypeSection: document.getElementById("bottle-type-section"),
  bottleSelector: document.getElementById("bottle-selector"),
  refillOptionBtn: document.getElementById("refill-option-btn"),
  modalPrice: document.getElementById("modal-price"),
  modalAddBtn: document.getElementById("modal-add-btn"),

  // Area 3: Carrello, Codici Sconto & Checkout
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
  promoCodeInput: document.getElementById("promo-code-input"),
  applyPromoBtn: document.getElementById("apply-promo-btn"),
  promoFeedbackMsg: document.getElementById("promo-feedback-msg"),
  cartSubtotalEl: document.getElementById("cart-subtotal"),
  cartDiscountRow: document.getElementById("cart-discount-row"),
  appliedPromoLabel: document.getElementById("applied-promo-label"),
  cartDiscountAmount: document.getElementById("cart-discount-amount"),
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

  // Area 4: Extra (Marquee, Viste Azienda, Newsletter, Toast)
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
  newsletterForm: document.getElementById("newsletter-form"),
  newsletterEmail: document.getElementById("newsletter-email"),
  newsletterFeedback: document.getElementById("newsletter-feedback"),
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

  return `
    <img
      src="${imgSrc}"
      alt="${altText}"
      class="bottle-real-photo"
      loading="lazy"
      onerror="this.onerror=null;this.src='${fallbackSrc}';"
    >
  `;
}

// ==========================================
// 1. CATALOGO, RICERCA E FILTRI
// ==========================================
const SPECIAL_COLLAB_IDS = ["opt-11", "opt-12", "opt-13", "opt-14", "opt-15","opt-16","opt-17","opt-18"];

function getFilteredAndSortedPerfumes() {
  const query = appState.searchQuery.trim().toLowerCase();

  const filtered = getCatalog().filter((perfume) => {
    const matchesCategory =
      appState.activeCategory === "Tutte" ||
      (appState.activeCategory === "Collaborazioni Speciali"
        ? SPECIAL_COLLAB_IDS.includes(perfume.id)
        : perfume.categoria === appState.activeCategory);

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

  // Mostra i 3 banner grandi solo nella nuova tab "Collaborazioni Speciali"
  const isSpecialCollabCategory = appState.activeCategory === "Collaborazioni Speciali";
  [
    "limited-collab-banner",
    "limited-collab-banner-2",
    "limited-collab-banner-3",
    "limited-collab-banner-4",
    "limited-collab-banner-5",
    "limited-collab-banner-6",
    "limited-collab-banner-7",
    "limited-collab-banner-8"
  ].forEach((bannerId) => {
    const el = document.getElementById(bannerId);
    if (el) el.hidden = !isSpecialCollabCategory;
  });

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
      const isCollab = SPECIAL_COLLAB_IDS.includes(perfume.id);
      const isSpecialKit = Boolean(perfume.isDiscoverySet || perfume.isGiftCard);
      const accent = escapeHtml(perfume.coloreAccento || "#B5623A");

      const rightTagClass = perfume.ricaricabile
        ? "tag-chip tag-refill"
        : "tag-chip tag-collab";

      const rightTagText = isCollab
        ? "✦ Special Collab"
        : perfume.isDiscoverySet
          ? "✦ 3×2 ml"
          : perfume.isGiftCard
            ? "✦ Regalo"
            : perfume.ricaricabile
              ? "♻ Refill"
              : "✦ Ed. Limitata";

      const notesSummary = isSpecialKit
        ? escapeHtml(perfume.noteTesta)
        : escapeHtml(`${perfume.noteTesta}, ${perfume.noteCuore}`);

      const priceSuffix = perfume.isDiscoverySet
        ? "/ 3×2 ml"
        : perfume.isGiftCard
          ? "/ buono"
          : "/ 50 ml";

      const primaryBtnLabel = isSpecialKit ? "Personalizza" : "Acquista";

      return `
        <article class="product-card ${isCollab ? "product-card-collab" : ""} ${isSpecialKit ? "product-card-special" : ""}" style="--card-accent: ${accent};" data-id="${escapeHtml(perfume.id)}">
          <div class="card-media" data-open-id="${escapeHtml(perfume.id)}">
            <div class="card-top-tags">
              <span class="tag-chip">${escapeHtml(perfume.categoria)}</span>
              <span class="${rightTagClass}">${rightTagText}</span>
            </div>
            <div class="card-artwork-frame">
              ${renderRealisticBottleScene(perfume)}
            </div>
          </div>

          <div class="card-body">
            <p class="card-landscape-name">${escapeHtml(perfume.paesaggio)}</p>
            <h3 class="card-title">${escapeHtml(perfume.nome)}</h3>
            <p class="card-notes-preview">
              <strong>Note:</strong> ${notesSummary}
            </p>

            <div class="card-footer">
              <span class="card-price">${formatPrice(perfume.prezzoBase)} <small>${priceSuffix}</small></span>
              <div class="card-actions">
                <button type="button" class="btn-outline" data-open-id="${escapeHtml(perfume.id)}">Scopri</button>
                <button type="button" class="btn-primary" ${isSpecialKit ? `data-open-id="${escapeHtml(perfume.id)}"` : `data-quick-buy="${escapeHtml(perfume.id)}"`}>${primaryBtnLabel}</button>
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
      return;
    }

    const card = event.target.closest(".product-card");
    if (card?.dataset.id) {
      window.openProductModal(card.dataset.id);
    }
  });
}

// ==========================================
// 2. MODALE DETTAGLIO PRODOTTO, DISCOVERY SET & GIFT CARD
// ==========================================
function populateDiscoverySetSelectors() {
  const wearablePerfumes = getCatalog().filter((p) => !p.isDiscoverySet && !p.isGiftCard);
  const optionsHtml = wearablePerfumes
    .map((p) => `<option value="${escapeHtml(p.nome)}">${escapeHtml(p.nome)} (${escapeHtml(p.categoria)})</option>`)
    .join("");

  [dom.dsVial1, dom.dsVial2, dom.dsVial3].forEach((selectEl, idx) => {
    if (!selectEl) return;
    selectEl.innerHTML = optionsHtml;
    if (wearablePerfumes[idx]) {
      selectEl.value = wearablePerfumes[idx].nome;
    }
  });
}

function calculateSelectedPrice() {
  const perfume = appState.currentModalPerfume;
  if (!perfume) return 0;

  if (perfume.isDiscoverySet) {
    return perfume.prezzoBase;
  }

  if (perfume.isGiftCard) {
    return Number(appState.selectedGiftAmount) || 50;
  }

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
  appState.selectedGiftAmount = 50;

  const isDiscovery = Boolean(perfume.isDiscoverySet);
  const isGift = Boolean(perfume.isGiftCard);
  const isStandardPerfume = !isDiscovery && !isGift;

  if (dom.modalLandscapeBg) {
    dom.modalLandscapeBg.style.backgroundImage = `url("${perfume.immaginePaesaggio || getFallbackImg()}")`;
  }
  if (dom.modalArtworkBox) {
    dom.modalArtworkBox.innerHTML = renderRealisticBottleScene(perfume);
  }
  if (dom.modalCategoryBadge) dom.modalCategoryBadge.textContent = perfume.categoria;
  if (dom.modalRefillBadge) {
    dom.modalRefillBadge.textContent = isDiscovery
      ? "✦ 3×2 ml Personalizzabile"
      : isGift
        ? "✦ Valida 12 mesi"
        : perfume.ricaricabile
          ? "♻ Refill disponibile (-25%)"
          : "✦ Edizione Limitata Numerata";
  }

  if (dom.modalStockBadge) {
    if (isStandardPerfume && Number(perfume.disponibilita) <= 10) {
      dom.modalStockBadge.textContent = `Solo ${perfume.disponibilita} flaconi rimasti`;
      dom.modalStockBadge.hidden = false;
    } else {
      dom.modalStockBadge.hidden = true;
    }
  }

  if (dom.modalLandscapeLabel) dom.modalLandscapeLabel.textContent = perfume.paesaggio;
  if (dom.modalTitle) dom.modalTitle.textContent = perfume.nome;
  if (dom.modalDesc) dom.modalDesc.textContent = perfume.descrizione;
  if (dom.modalIntensity) dom.modalIntensity.textContent = perfume.intensita;
  if (dom.modalNoteTop) dom.modalNoteTop.textContent = perfume.noteTesta;
  if (dom.modalNoteHeart) dom.modalNoteHeart.textContent = perfume.noteCuore;
  if (dom.modalNoteBase) dom.modalNoteBase.textContent = perfume.noteFondo;

  if (dom.discoverySetSection) dom.discoverySetSection.hidden = !isDiscovery;
  if (dom.giftcardSection) dom.giftcardSection.hidden = !isGift;
  if (dom.sizeConfigSection) dom.sizeConfigSection.hidden = !isStandardPerfume;
  if (dom.bottleTypeSection) dom.bottleTypeSection.hidden = !isStandardPerfume;

  if (isDiscovery) {
    populateDiscoverySetSelectors();
  }

  if (isGift) {
    if (dom.giftRecipientName) dom.giftRecipientName.value = "";
    dom.giftcardAmountSelector?.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.giftAmount === "50");
    });
  }

  dom.sizeSelector?.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.size === "50");
  });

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

  dom.giftcardAmountSelector?.addEventListener("click", (event) => {
    const btn = event.target.closest(".opt-btn");
    if (!btn) return;

    appState.selectedGiftAmount = Number(btn.dataset.giftAmount) || 50;
    dom.giftcardAmountSelector.querySelectorAll(".opt-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });

    updateModalPriceDisplay();
  });

  dom.modalAddBtn?.addEventListener("click", () => {
    const perfume = appState.currentModalPerfume;
    if (!perfume) return;

    const unitPrice = calculateSelectedPrice();

    if (perfume.isDiscoverySet) {
      const f1 = dom.dsVial1?.value || "Selva Bianca";
      const f2 = dom.dsVial2?.value || "Canyon d'Ambra";
      const f3 = dom.dsVial3?.value || "Costa di Zagara";
      const customLabel = `3×2ml: ${f1}, ${f2}, ${f3}`;
      window.addToCart(perfume.id, 6, customLabel, unitPrice, true);
      closeProductModal();
      return;
    }

    if (perfume.isGiftCard) {
      const recipient = dom.giftRecipientName?.value.trim();
      const customLabel = recipient
        ? `Valore ${unitPrice} € • Per: ${recipient}`
        : `Valore ${unitPrice} € • Digitale`;
      window.addToCart(perfume.id, 1, customLabel, unitPrice, true);
      closeProductModal();
      return;
    }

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
// 3. CARRELLO, CODICI SCONTO, STORAGE E CHECKOUT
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
  const refillRate = typeof REFILL_DISCOUNT_RATE !== "undefined" ? REFILL_DISCOUNT_RATE : 0.25;
  const discount = bottleType.includes("Refill") ? refillRate : 0;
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
      isSpecialKit: Boolean(perfume.isDiscoverySet || perfume.isGiftCard),
      unitPrice: computedPrice,
      qty: 1
    });
  }

  saveCartToStorage();
  renderCart();

  const toastSuffix = perfume.isDiscoverySet || perfume.isGiftCard ? "" : ` (${size} ml)`;
  showToast(`${perfume.nome}${toastSuffix} aggiunto al carrello`);

  if (openDrawerAfter) {
    openCartDrawer();
    triggerPerfumeSprayAnimation();
  }
};

function renderCart() {
  const totalQty = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = appState.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  let discountAmount = 0;
  if (appState.appliedPromoCode && typeof VALID_PROMO_CODES !== "undefined") {
    const promo = VALID_PROMO_CODES[appState.appliedPromoCode];
    if (promo && subtotal > 0) {
      discountAmount = Math.round(subtotal * promo.discount * 100) / 100;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);

  const freeThreshold =
    typeof FREE_SHIPPING_THRESHOLD !== "undefined" ? FREE_SHIPPING_THRESHOLD : 50;
  const stdShipping =
    typeof STANDARD_SHIPPING_COST !== "undefined" ? STANDARD_SHIPPING_COST : 6;

  const shipping = discountedSubtotal === 0 || discountedSubtotal >= freeThreshold ? 0 : stdShipping;
  const total = discountedSubtotal + shipping;

  if (dom.cartBadge) dom.cartBadge.textContent = String(totalQty);
  if (dom.cartSubtotalEl) dom.cartSubtotalEl.textContent = formatPrice(subtotal);

  if (dom.cartDiscountRow && dom.cartDiscountAmount && dom.appliedPromoLabel) {
    if (discountAmount > 0 && appState.appliedPromoCode) {
      dom.cartDiscountRow.hidden = false;
      dom.appliedPromoLabel.textContent = appState.appliedPromoCode;
      dom.cartDiscountAmount.textContent = `-${formatPrice(discountAmount)}`;
    } else {
      dom.cartDiscountRow.hidden = true;
    }
  }

  if (dom.cartShippingEl) {
    dom.cartShippingEl.textContent = shipping === 0 && discountedSubtotal > 0 ? "Gratuita" : formatPrice(shipping);
  }
  if (dom.cartTotalEl) dom.cartTotalEl.textContent = formatPrice(total);

  if (dom.shippingMessage && dom.shippingProgressBar) {
    if (discountedSubtotal >= freeThreshold) {
      dom.shippingMessage.textContent = "✦ Hai ottenuto la spedizione gratuita carbon-neutral!";
      dom.shippingProgressBar.style.width = "100%";
    } else {
      const remaining = freeThreshold - discountedSubtotal;
      const pct = Math.min(100, Math.round((discountedSubtotal / freeThreshold) * 100));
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
    .map((item) => {
      const metaLabel = item.isSpecialKit
        ? escapeHtml(item.bottleType)
        : `${item.size} ml • ${escapeHtml(item.bottleType)}`;

      return `
        <div class="cart-item-row" data-key="${escapeHtml(item.key)}">
          <img
            src="${escapeHtml(item.immagine || getFallbackImg())}"
            alt="${escapeHtml(item.nome)}"
            class="cart-item-thumb"
            onerror="this.onerror=null;this.src='${escapeHtml(getFallbackImg())}';"
          >
          <div class="cart-item-details">
            <h4>${escapeHtml(item.nome)}</h4>
            <p>${metaLabel}</p>
            <strong>${formatPrice(item.unitPrice * item.qty)}</strong>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-item-key="${escapeHtml(item.key)}" aria-label="Riduci quantità">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-item-key="${escapeHtml(item.key)}" aria-label="Aumenta quantità">+</button>
            <button type="button" class="remove-item-btn" data-remove-key="${escapeHtml(item.key)}" aria-label="Rimuovi articolo">✕</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function initCartEvents() {
  dom.openCartBtn?.addEventListener("click", openCartDrawer);
  dom.closeCartBtn?.addEventListener("click", closeCartDrawer);
  dom.cartOverlay?.addEventListener("click", closeCartDrawer);

  dom.clearCartBtn?.addEventListener("click", () => {
    appState.cart = [];
    appState.appliedPromoCode = null;
    if (dom.promoCodeInput) dom.promoCodeInput.value = "";
    if (dom.promoFeedbackMsg) dom.promoFeedbackMsg.hidden = true;
    saveCartToStorage();
    renderCart();
    showCartStep("items");
  });

  dom.applyPromoBtn?.addEventListener("click", () => {
    const code = (dom.promoCodeInput?.value || "").trim().toUpperCase();
    if (!dom.promoFeedbackMsg) return;

    if (!code) {
      dom.promoFeedbackMsg.textContent = "Inserisci un codice sconto.";
      dom.promoFeedbackMsg.classList.add("is-error");
      dom.promoFeedbackMsg.hidden = false;
      return;
    }

    if (typeof VALID_PROMO_CODES !== "undefined" && VALID_PROMO_CODES[code]) {
      appState.appliedPromoCode = code;
      dom.promoFeedbackMsg.textContent = `✦ ${VALID_PROMO_CODES[code].label} applicato!`;
      dom.promoFeedbackMsg.classList.remove("is-error");
      dom.promoFeedbackMsg.hidden = false;
      renderCart();
    } else {
      appState.appliedPromoCode = null;
      dom.promoFeedbackMsg.textContent = "Codice non valido. Prova BENVENUTO10.";
      dom.promoFeedbackMsg.classList.add("is-error");
      dom.promoFeedbackMsg.hidden = false;
      renderCart();
    }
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
      .map((item) => {
        const desc = item.isSpecialKit
          ? escapeHtml(item.bottleType)
          : `${item.size} ml, ${escapeHtml(item.bottleType)}`;
        return `<div>• ${escapeHtml(item.nome)} (${desc}) × ${item.qty}</div>`;
      })
      .join("");

    const promoNote = appState.appliedPromoCode
      ? `<div><small>Codice sconto applicato: ${escapeHtml(appState.appliedPromoCode)}</small></div>`
      : "";

    if (dom.orderSummaryText) {
      dom.orderSummaryText.textContent = `Grazie ${name}, il tuo ordine è stato registrato e verrà spedito a ${address} (${cap}).`;
    }
    if (dom.orderReceiptBox) {
      dom.orderReceiptBox.innerHTML = `
        <strong>Riepilogo ordine (${escapeHtml(payment)}):</strong>
        ${orderItemsHtml}
        ${promoNote}
      `;
    }

    appState.cart = [];
    appState.appliedPromoCode = null;
    if (dom.promoCodeInput) dom.promoCodeInput.value = "";
    if (dom.promoFeedbackMsg) dom.promoFeedbackMsg.hidden = true;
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
// 4. EXTRA (TOAST, MARQUEE, VISTE AZIENDA, NEWSLETTER, MARIAH)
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
  const catalog = getCatalog().filter((p) => !p.isDiscoverySet && !p.isGiftCard);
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
  const avatarSrc = "./assets/img/Mariah_The_Optimist.jpg";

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
          Ciao! Sono <strong>MariahTheOptimist</strong>. Scegli l'occasione e le note che ami, oppure lasciati ispirare!
        </p>

        <button type="button" id="mariah-surprise-btn" class="mariah-surprise-btn">✨ Sorprendimi con una fragranza</button>

        <div class="mariah-step-group">
          <span class="mariah-step-label">1. Occasione</span>
          <div class="mariah-chip-row" id="mariah-occasion-group">
            <button type="button" class="mariah-choice-btn active" data-occasion="quotidiano">Ogni giorno</button>
            <button type="button" class="mariah-choice-btn" data-occasion="lavoro">Ufficio &amp; Focus</button>
            <button type="button" class="mariah-choice-btn" data-occasion="serata">Serata Speciale</button>
            <button type="button" class="mariah-choice-btn" data-occasion="regalo">Idea Regalo</button>
          </div>
        </div>

        <div class="mariah-step-group">
          <span class="mariah-step-label">2. Momento / Mood</span>
          <div class="mariah-chip-row" id="mariah-mood-group">
            <button type="button" class="mariah-choice-btn active" data-mood="giorno-fresco">Giorno &amp; Fresco</button>
            <button type="button" class="mariah-choice-btn" data-mood="sera-calda">Sera &amp; Speziato</button>
            <button type="button" class="mariah-choice-btn" data-mood="natura-bosco">Bosco &amp; Natura</button>
          </div>
        </div>

        <div class="mariah-step-group">
          <span class="mariah-step-label">3. Famiglia o nota preferita</span>
          <div class="mariah-chip-row" id="mariah-note-group">
            <button type="button" class="mariah-choice-btn active" data-note="">Qualsiasi</button>
            <button type="button" class="mariah-choice-btn" data-note="Agrumati">Agrumi</button>
            <button type="button" class="mariah-choice-btn" data-note="Fioriti">Fioriti &amp; Verdi</button>
            <button type="button" class="mariah-choice-btn" data-note="Legnosi">Legni &amp; Spezie</button>
            <button type="button" class="mariah-choice-btn" data-note="Limit">Ed. Limitate</button>
          </div>
        </div>

        <div class="mariah-step-group">
          <span class="mariah-step-label">4. Intensità desiderata</span>
          <div class="mariah-chip-row" id="mariah-intensity-group">
            <button type="button" class="mariah-choice-btn" data-intensity="2">Leggera (2/5)</button>
            <button type="button" class="mariah-choice-btn active" data-intensity="3">Media (3/5)</button>
            <button type="button" class="mariah-choice-btn" data-intensity="5">Intensa (5/5)</button>
          </div>
        </div>

        <label class="mariah-refill-toggle">
          <input type="checkbox" id="mariah-refill-checkbox">
          Preferisco flaconi ricaricabili Refill (-25%)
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
  const surpriseBtn = document.getElementById("mariah-surprise-btn");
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

  surpriseBtn?.addEventListener("click", () => {
    const wearable = getCatalog().filter((p) => !p.isDiscoverySet && !p.isGiftCard);
    if (!wearable.length) return;
    const randomPerfume = wearable[Math.floor(Math.random() * wearable.length)];
    toggleMariahDialog(false);
    window.openProductModal(randomPerfume.id);
    showToast(`✨ Mariah ha scelto per te: ${randomPerfume.nome}`);
  });

  document.getElementById("mariah-occasion-group")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".mariah-choice-btn");
    if (!btn) return;
    appState.mariah.occasion = btn.dataset.occasion;
    document.querySelectorAll("#mariah-occasion-group .mariah-choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMariahRecommendations();
  });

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
  // Apertura schede Edizioni Limitate dai rispettivi banner
  const openZhillaBtn = dom.openZhillaModalBtn || document.getElementById("open-zhilla-modal-btn");
  openZhillaBtn?.addEventListener("click", () => {
    window.openProductModal("opt-11");
  });

  const openScorzaBtn = dom.openScorzaModalBtn || document.getElementById("open-scorza-modal-btn");
  openScorzaBtn?.addEventListener("click", () => {
    window.openProductModal("opt-12");
  });

  const openSantucciBtn = dom.openSantucciModalBtn || document.getElementById("open-santucci-modal-btn");
  openSantucciBtn?.addEventListener("click", () => {
    window.openProductModal("opt-13");
  });
  document.getElementById("open-rettbriani-modal-btn")?.addEventListener("click", () => {
    window.openProductModal("opt-14");
  });

  document.getElementById("open-sidera-modal-btn")?.addEventListener("click", () => {
    window.openProductModal("opt-15");
  });
  document.getElementById("open-giulix-modal-btn")?.addEventListener("click", () => {
    window.openProductModal("opt-16");
  });

  document.getElementById("open-calul-modal-btn")?.addEventListener("click", () => {
    window.openProductModal("opt-17");
  });

  document.getElementById("open-crema-modal-btn")?.addEventListener("click", () => {
    window.openProductModal("opt-18");
  });

  dom.newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = (dom.newsletterEmail?.value || "").trim();
    if (!dom.newsletterFeedback) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      dom.newsletterFeedback.textContent = "Inserisci un indirizzo email valido per ricevere il codice.";
      dom.newsletterFeedback.style.color = "var(--danger)";
      dom.newsletterFeedback.hidden = false;
      return;
    }

    dom.newsletterFeedback.textContent = "✦ Benvenuto nel Club Botanico! Usa il codice BENVENUTO10 nel carrello per il 10% di sconto.";
    dom.newsletterFeedback.style.color = "var(--sage)";
    dom.newsletterFeedback.hidden = false;
    dom.newsletterForm.reset();
    showToast("Codice sconto BENVENUTO10 sbloccato!");
  });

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