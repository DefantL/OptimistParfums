/* ==========================================================================
   OPTIMIST PARFUMS — js/app.js
   Interazione UI, catalogo, modale piramide olfattiva, Discovery Set,
   Gift Card, carrello (con nota regalo), storico ordini e consigliera MariahTheOptimist
   Richiede: js/products.js caricato prima di questo file
   ========================================================================== */

// ==========================================
// 1. STATO APPLICAZIONE E RIFERIMENTI DOM
// ==========================================
const TOAST_DURATION_MS = 2600;
const GIFT_VOUCHERS_STORAGE_KEY = "optimist_gift_vouchers_v1";
const GIFT_NOTE_STORAGE_KEY = "optimist_gift_note_v1";
const GIFT_NOTE_MAX_LENGTH = 150;
const ORDER_HISTORY_STORAGE_KEY = "optimist_order_history_v1";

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

  discoverySelectedIds: [],
  selectedGiftCardAmount: 50,

  cart: [],
  appliedPromoCode: null,
  toastTimeoutId: null,

  hasGiftNote: false,
  giftNoteText: "",

  promoDiscountRate: 0,
  promoFixedDiscount: 0,
  activePromoCode: "",
  isGiftVoucherApplied: false,

  mariah: {
    isOpen: false,
    occasion: "quotidiano",
    mood: "giorno-fresco",
    occasion: "per-me",
    noteFamily: "",
    intensityLevel: 3,
    preferRefill: false,
    lastSurpriseId: null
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
  refillInfoNote: document.getElementById("refill-info-note"),
  modalPrice: document.getElementById("modal-price"),
  modalAddBtn: document.getElementById("modal-add-btn"),

  // Modale Discovery Set
  discoveryModal: document.getElementById("discovery-modal"),
  openDiscoveryHeroBtn: document.getElementById("open-discovery-hero-btn"),
  openDiscoveryBarBtn: document.getElementById("open-discovery-bar-btn"),
  closeDiscoveryBtn: document.getElementById("close-discovery-btn"),
  discoverySlotsList: document.getElementById("discovery-slots-list"),
  discoveryCounterLabel: document.getElementById("discovery-counter-label"),
  addDiscoveryToCartBtn: document.getElementById("add-discovery-to-cart-btn"),
  discoveryPerfumesGrid: document.getElementById("discovery-perfumes-grid"),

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
  backToCatalogBtn: document.getElementById("back-to-catalog-btn"),
  processGoCatalogBtn: document.getElementById("process-go-catalog-btn"),
  brandHomeLink: document.getElementById("brand-home-link"),
  footerCatalogBtn: document.getElementById("footer-catalog-btn"),
  footerProcessBtn: document.getElementById("footer-process-btn"),
  footerDiscoveryBtn: document.getElementById("footer-discovery-btn"),
  catalogSection: document.getElementById("catalogo-section"),
  howWeWorkSection: document.getElementById("how-we-work-section"),
  processStepsGrid: document.getElementById("process-steps-grid"),
  newsletterForm: document.getElementById("newsletter-form"),
  newsletterEmail: document.getElementById("newsletter-email"),
  newsletterFeedback: document.getElementById("newsletter-feedback"),
  toastNotification: document.getElementById("toast-notification"),
  toastMessage: document.getElementById("toast-message"),

  // Area 5: Newsletter & Codice Promo
  newsletterForm: document.getElementById("newsletter-form"),
  newsletterEmail: document.getElementById("newsletter-email"),
  newsletterFeedback: document.getElementById("newsletter-feedback"),
  copyPromoCode: document.getElementById("copy-promo-code"),
  promoCodeInput: document.getElementById("promo-code-input"),
  applyPromoBtn: document.getElementById("apply-promo-btn"),
  promoStatusMsg: document.getElementById("promo-status-msg"),
  promoDiscountRow: document.getElementById("promo-discount-row"),
  activePromoLabel: document.getElementById("active-promo-label"),
  cartDiscountAmount: document.getElementById("cart-discount-amount")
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
// 2. CATALOGO, RICERCA, FILTRI & CARD SPECIALI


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

function renderSpecialGridCards() {
  const catalog = getCatalog();
  const sampleImgs = [
    catalog[0]?.immagineFlacone || "./assets/img/image_56ac8b.png",
    catalog[1]?.immagineFlacone || "./assets/img/image_533a1b.png",
    catalog[2]?.immagineFlacone || "./assets/img/image_533d40.png"
  ];
  const giftBgImg = catalog[6]?.immaginePaesaggio || "./assets/img/image_5344e5.png";

  const discoveryCardHtml = `
    <article
      class="product-card special-grid-card"
      data-special-action="open-discovery"
      style="--card-accent: #4A5D4E; --landscape-url: url('${escapeHtml(sampleImgs[0])}');"
    >
      <div class="card-landscape-layer" aria-hidden="true"></div>

      <div class="card-media">
        <div class="card-top-tags">
          <span class="tag-chip">Cofanetto Prova</span>
          <span class="tag-chip tag-refill">✦ Buono 18 €</span>
        </div>
        <div class="card-artwork-frame special-collage-frame">
          <img src="${escapeHtml(sampleImgs[0])}" alt="Campione 1">
          <img src="${escapeHtml(sampleImgs[1])}" alt="Campione 2">
          <img src="${escapeHtml(sampleImgs[2])}" alt="Campione 3">
        </div>
      </div>

      <div class="card-body">
        <p class="card-landscape-name">3 CAMPIONCINI DA 2 ML A SCELTA</p>
        <h2 class="card-title">Discovery Set Su Misura</h2>
        <p class="card-notes-preview">
          <strong>Come funziona:</strong> Scegli 3 fragranze da testare a casa e ricevi un buono da 18 € sul prossimo flacone.
        </p>
        <p class="card-base-hint">Personalizzabile in 3 click • Spedizione eco</p>

        <div class="card-footer">
          <div class="card-price">
            18,00 € <small>/ 3×2 ml</small>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-quick-add" data-special-action="open-discovery">
              Componi ora
            </button>
          </div>
        </div>
      </div>
    </article>
  `;

  const giftAmounts = [50, 75, 100, 150, 200];
  const currentGiftAmt = appState.selectedGiftCardAmount || 50;
  const giftPillsHtml = giftAmounts
    .map(
      (amt) => `
        <button
          type="button"
          class="gift-amount-btn ${amt === currentGiftAmt ? "active" : ""}"
          data-gift-amount="${amt}"
        >${amt} €</button>
      `
    )
    .join("");

  const giftCardHtml = `
    <article
      class="product-card special-grid-card"
      data-special-action="add-giftcard"
      style="--card-accent: #581823; --landscape-url: url('${escapeHtml(giftBgImg)}');"
    >
      <div class="card-landscape-layer" aria-hidden="true"></div>

      <div class="card-media">
        <div class="card-top-tags">
          <span class="tag-chip">Idea Regalo</span>
          <span class="tag-chip tag-refill">♻ Zero Sprechi</span>
        </div>
        <div class="card-artwork-frame gift-card-artwork">
          <span class="gift-seal">✦</span>
          <span class="gift-brand">OPTIMISTPARFUMS</span>
          <strong class="gift-value" id="gift-card-art-value">GIFT CARD ${currentGiftAmt} €</strong>
          <small class="gift-motto">Optimists by nature, sustainable by choice.</small>
        </div>
      </div>

      <div class="card-body">
        <p class="card-landscape-name">BUONO REGALO DIGITALE &amp; BOTANICO</p>
        <h2 class="card-title">Gift Card Botanica</h2>
        <p class="card-notes-preview">
          <strong>Scegli l'importo:</strong> valido su tutto il catalogo e sulle ricariche Refill.
        </p>

        <div class="gift-amount-selector" role="group" aria-label="Importo Gift Card">
          ${giftPillsHtml}
        </div>

        <div class="card-footer">
          <div class="card-price" id="gift-card-price-label">
            ${formatPrice(currentGiftAmt)} <small>/ Buono</small>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-quick-add" data-special-action="add-giftcard">
              Regala ora
            </button>
          </div>
        </div>
      </div>
    </article>
  `;

  return discoveryCardHtml + giftCardHtml;
}

function renderCatalog() {
  if (!dom.productsGrid) return;

  // Mostra i banner grandi solo nella tab "Collaborazioni Speciali"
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

  const catalog = getCatalog();
  const perfumesToShow = getFilteredAndSortedPerfumes();
  const showSpecialExtras =
    appState.activeCategory === "Tutte" &&
    appState.searchQuery.trim() === "";

  if (dom.resultsCounter) {
    dom.resultsCounter.textContent = showSpecialExtras
      ? `Visualizzate ${perfumesToShow.length} fragranze botaniche + Discovery Set & Gift Card`
      : `Visualizzate ${perfumesToShow.length} di ${catalog.length} fragranze botaniche`;
  }

  if (perfumesToShow.length === 0) {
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

  const perfumesHtml = perfumesToShow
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

      const isLowStock = Number(perfume.disponibilita) <= 10;
      const urgencyBadge = isLowStock
        ? `<span class="stock-urgency-badge">Solo ${Number(perfume.disponibilita)} flaconi rimasti</span>`
        : "";

      return `
        <article class="product-card ${isCollab ? "product-card-collab" : ""} ${isSpecialKit ? "product-card-special" : ""}" style="--card-accent: ${accent};" data-id="${escapeHtml(perfume.id)}">
          <div class="card-media" data-open-id="${escapeHtml(perfume.id)}">
            <div class="card-top-tags">
              <span class="tag-chip">${escapeHtml(perfume.categoria)}</span>
              <span class="${rightTagClass}">${rightTagText}</span>
            </div>
            <div class="card-artwork-frame">
              ${renderRealisticBottleScene(perfume)}
              ${urgencyBadge}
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

  dom.productsGrid.innerHTML = showSpecialExtras
    ? perfumesHtml + renderSpecialGridCards()
    : perfumesHtml;
  }

function addGiftCardToCart() {
  const catalog = getCatalog();
  const amount = Number(appState.selectedGiftCardAmount) || 50;
  const giftKey = `optimist-gift-card-${amount}`;
  const existing = appState.cart.find((item) => item.key === giftKey);

  if (existing) {
    existing.qty += 1;
  } else {
    appState.cart.push({
      key: giftKey,
      id: catalog[6]?.id || "opt-07",
      nome: `Gift Card Botanica (${amount} €)`,
      size: amount,
      bottleType: `Buono Regalo Digitale (Valore ${formatPrice(amount)})`,
      unitPrice: amount,
      qty: 1,
      isDiscoverySet: true,
      isGiftCard: true,
      giftValue: amount
    });
  }

  saveCartToStorage();
  renderCart();
  showToast(`✦ Gift Card Botanica (${formatPrice(amount)}) aggiunta al carrello!`);
  openCartDrawer();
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
    const giftAmtBtn = event.target.closest("[data-gift-amount]");
    if (giftAmtBtn) {
      event.stopPropagation();
      const chosen = Number(giftAmtBtn.dataset.giftAmount);
      appState.selectedGiftCardAmount = chosen;
      dom.productsGrid.querySelectorAll(".gift-amount-btn").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.giftAmount) === chosen);
      });
      const artVal = document.getElementById("gift-card-art-value");
      const priceLbl = document.getElementById("gift-card-price-label");
      if (artVal) artVal.textContent = `GIFT CARD ${chosen} €`;
      if (priceLbl) priceLbl.innerHTML = `${formatPrice(chosen)} <small>/ Buono</small>`;
      return;
    }

    const specialTarget = event.target.closest("[data-special-action]");
    if (specialTarget) {
      event.stopPropagation();
      const action = specialTarget.dataset.specialAction;
      if (action === "open-discovery") openDiscoveryModal();
      if (action === "add-giftcard") addGiftCardToCart();
      return;
    }

    const quickAddBtn = event.target.closest("button[data-action='quick-add']");
    if (quickAddBtn) {
      event.stopPropagation();
      window.addToCart(quickAddBtn.dataset.id, 50, "Flacone Standard", null, true);
      return;
    }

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
// 3. MODALE PIRAMIDE OLFATTIVA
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
  if (dom.refillInfoNote) {
    dom.refillInfoNote.hidden = !String(appState.selectedBottleType).toLowerCase().includes("refill");
  }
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
// 4. DISCOVERY SET PERSONALIZZABILE (3×2 ML A 18 €)
// ==========================================
function renderDiscoveryModal() {
  const maxSlots = typeof DISCOVERY_SET_SLOTS !== "undefined" ? DISCOVERY_SET_SLOTS : 3;
  const setPrice = typeof DISCOVERY_SET_PRICE !== "undefined" ? DISCOVERY_SET_PRICE : 18.00;
  const catalog = getCatalog();

  if (dom.discoverySlotsList) {
    const slotsHtml = [];
    for (let i = 0; i < maxSlots; i++) {
      const selectedId = appState.discoverySelectedIds[i];
      const perfume = catalog.find((p) => p.id === selectedId);
      if (perfume) {
        slotsHtml.push(`
          <div class="discovery-slot filled">
            <img src="${escapeHtml(perfume.immagineFlacone)}" alt="${escapeHtml(perfume.nome)}">
            <div>
              <small>Campione ${i + 1} (2 ml)</small>
              <strong>${escapeHtml(perfume.nome)}</strong>
            </div>
            <button type="button" class="discovery-slot-remove" data-remove-slot="${i}" aria-label="Rimuovi ${escapeHtml(perfume.nome)}">✕</button>
          </div>
        `);
      } else {
        slotsHtml.push(`
          <div class="discovery-slot empty">
            <span class="slot-plus">+</span>
            <div>
              <small>Campione ${i + 1} (2 ml)</small>
              <span>Scegli dal catalogo</span>
            </div>
          </div>
        `);
      }
    }
    dom.discoverySlotsList.innerHTML = slotsHtml.join("");
  }

  const count = appState.discoverySelectedIds.length;
  if (dom.discoveryCounterLabel) {
    dom.discoveryCounterLabel.textContent =
      count === maxSlots
        ? `✦ Cofanetto completo (${count}/${maxSlots}) — Buono 18 € incluso`
        : `Selezionati: ${count} / ${maxSlots}`;
  }

  if (dom.addDiscoveryToCartBtn) {
    dom.addDiscoveryToCartBtn.disabled = count !== maxSlots;
    dom.addDiscoveryToCartBtn.textContent = `Aggiungi Cofanetto — ${formatPrice(setPrice)}`;
  }

  if (dom.discoveryPerfumesGrid) {
    dom.discoveryPerfumesGrid.innerHTML = catalog
      .map((perfume) => {
        const selectedCount = appState.discoverySelectedIds.filter((id) => id === perfume.id).length;
        const isFull = count >= maxSlots;
        return `
          <div class="discovery-pick-card ${selectedCount > 0 ? "is-selected" : ""}">
            <img src="${escapeHtml(perfume.immagineFlacone)}" alt="${escapeHtml(perfume.nome)}" class="discovery-pick-img">
            <div class="discovery-pick-info">
              <span class="discovery-pick-cat">${escapeHtml(perfume.categoria)}</span>
              <h4>${escapeHtml(perfume.nome)}</h4>
              <p>${escapeHtml(perfume.noteTesta)}</p>
            </div>
            <button
              type="button"
              class="discovery-pick-btn"
              data-pick-discovery="${escapeHtml(perfume.id)}"
              ${isFull ? "disabled" : ""}
            >
              ${selectedCount > 0 ? `+ Aggiungi (${selectedCount})` : "+ Scegli"}
            </button>
          </div>
        `;
      })
      .join("");
  }
}

function openDiscoveryModal() {
  if (!dom.discoveryModal) return;
  renderDiscoveryModal();
  dom.discoveryModal.hidden = false;
}

function closeDiscoveryModal() {
  if (!dom.discoveryModal) return;
  dom.discoveryModal.hidden = true;
}

function initDiscoveryEvents() {
  dom.openDiscoveryHeroBtn?.addEventListener("click", openDiscoveryModal);
  dom.openDiscoveryBarBtn?.addEventListener("click", openDiscoveryModal);
  dom.closeDiscoveryBtn?.addEventListener("click", closeDiscoveryModal);

  dom.discoveryModal?.addEventListener("click", (event) => {
    if (event.target === dom.discoveryModal) closeDiscoveryModal();
  });

  dom.discoveryPerfumesGrid?.addEventListener("click", (event) => {
    const pickBtn = event.target.closest("[data-pick-discovery]");
    if (!pickBtn) return;
    const maxSlots = typeof DISCOVERY_SET_SLOTS !== "undefined" ? DISCOVERY_SET_SLOTS : 3;
    if (appState.discoverySelectedIds.length >= maxSlots) return;

    appState.discoverySelectedIds.push(pickBtn.dataset.pickDiscovery);
    renderDiscoveryModal();
  });

  dom.discoverySlotsList?.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove-slot]");
    if (!removeBtn) return;
    const idx = Number(removeBtn.dataset.removeSlot);
    appState.discoverySelectedIds.splice(idx, 1);
    renderDiscoveryModal();
  });

  dom.addDiscoveryToCartBtn?.addEventListener("click", () => {
    const maxSlots = typeof DISCOVERY_SET_SLOTS !== "undefined" ? DISCOVERY_SET_SLOTS : 3;
    if (appState.discoverySelectedIds.length !== maxSlots) return;

    const catalog = getCatalog();
    const chosenNames = appState.discoverySelectedIds
      .map((id) => catalog.find((p) => p.id === id)?.nome)
      .filter(Boolean);

    const firstPerfume = catalog.find((p) => p.id === appState.discoverySelectedIds[0]) || catalog[0];
    const setPrice = typeof DISCOVERY_SET_PRICE !== "undefined" ? DISCOVERY_SET_PRICE : 18.00;
    const customKey = `discovery-set-${appState.discoverySelectedIds.join("-")}`;

    appState.cart.push({
      key: `${customKey}-${Date.now()}`,
      id: firstPerfume ? firstPerfume.id : "opt-01",
      nome: "Discovery Set Personalizzato (3×2 ml)",
      size: 6,
      bottleType: `${chosenNames.join(", ")} • Buono 18 € incluso`,
      unitPrice: setPrice,
      qty: 1,
      isDiscoverySet: true
    });

    appState.discoverySelectedIds = [];
    saveCartToStorage();
    renderCart();
    closeDiscoveryModal();
    showToast("✦ Discovery Set (3×2 ml + Buono 18 €) aggiunto al carrello!");
    openCartDrawer();
  });
}

// ==========================================
// 5. CARRELLO, NOTA REGALO, LOCALSTORAGE E CHECKOUT
// ==========================================
const CART_STORAGE_KEY = typeof STORAGE_KEY !== "undefined" ? STORAGE_KEY : "optimist_parfums_cart_v1";
const SHIPPING_FREE_LIMIT = typeof FREE_SHIPPING_THRESHOLD !== "undefined" ? FREE_SHIPPING_THRESHOLD : 50;
const SHIPPING_STD_COST = typeof STANDARD_SHIPPING_COST !== "undefined" ? STANDARD_SHIPPING_COST : 6;

function loadGiftNoteFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(GIFT_NOTE_STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      appState.hasGiftNote = Boolean(saved.enabled);
      appState.giftNoteText = String(saved.text || "").slice(0, GIFT_NOTE_MAX_LENGTH);
    }
  } catch {
    appState.hasGiftNote = false;
    appState.giftNoteText = "";
  }
}

function saveGiftNoteToStorage() {
  try {
    localStorage.setItem(
      GIFT_NOTE_STORAGE_KEY,
      JSON.stringify({
        enabled: appState.hasGiftNote,
        text: appState.giftNoteText
      })
    );
  } catch (error) {
    console.warn("Impossibile salvare la nota regalo nel localStorage.", error);
  }
}

function mountGiftNoteBox() {
  if (!dom.cartItemsView || document.getElementById("gift-note-box")) return;

  const box = document.createElement("div");
  box.id = "gift-note-box";
  box.className = "gift-note-box";
  box.style.cssText =
    "margin: 14px 0; padding: 12px 14px; border-radius: 12px; border: 1px dashed rgba(74, 93, 78, 0.35); background: rgba(74, 93, 78, 0.05);";

  box.innerHTML = `
    <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.92rem; font-weight: 600;">
      <input type="checkbox" id="gift-note-checkbox">
      <span>🎁 Aggiungi un biglietto d'auguri botanico gratuito</span>
    </label>
    <div id="gift-note-editor" hidden style="margin-top: 10px;">
      <textarea
        id="gift-note-textarea"
        rows="3"
        maxlength="${GIFT_NOTE_MAX_LENGTH}"
        placeholder="Scrivi qui la tua dedica personalizzata (es. Buon compleanno, che questa fragranza ti accompagni...)"
        style="width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(74, 93, 78, 0.3); font-family: inherit; font-size: 0.88rem; resize: vertical;"
      ></textarea>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px; font-size: 0.78rem; opacity: 0.75;">
        <span>Stampato su carta piantabile ai semi di fiori di campo</span>
        <span id="gift-note-counter">0 / ${GIFT_NOTE_MAX_LENGTH}</span>
      </div>
    </div>
  `;

  if (dom.cartFooter && dom.cartFooter.parentNode === dom.cartItemsView) {
    dom.cartItemsView.insertBefore(box, dom.cartFooter);
  } else {
    dom.cartItemsView.appendChild(box);
  }

  const checkbox = document.getElementById("gift-note-checkbox");
  const editor = document.getElementById("gift-note-editor");
  const textarea = document.getElementById("gift-note-textarea");
  const counter = document.getElementById("gift-note-counter");

  checkbox.addEventListener("change", (event) => {
    appState.hasGiftNote = event.target.checked;
    editor.hidden = !appState.hasGiftNote;
    if (appState.hasGiftNote) {
      textarea.focus();
    }
    saveGiftNoteToStorage();
  });

  textarea.addEventListener("input", (event) => {
    appState.giftNoteText = event.target.value.slice(0, GIFT_NOTE_MAX_LENGTH);
    counter.textContent = `${appState.giftNoteText.length} / ${GIFT_NOTE_MAX_LENGTH}`;
    saveGiftNoteToStorage();
  });

  syncGiftNoteUI();
}

function syncGiftNoteUI() {
  const box = document.getElementById("gift-note-box");
  const checkbox = document.getElementById("gift-note-checkbox");
  const editor = document.getElementById("gift-note-editor");
  const textarea = document.getElementById("gift-note-textarea");
  const counter = document.getElementById("gift-note-counter");

  if (!box) return;

  box.hidden = appState.cart.length === 0;
  if (checkbox) checkbox.checked = appState.hasGiftNote;
  if (editor) editor.hidden = !appState.hasGiftNote;
  if (textarea) textarea.value = appState.giftNoteText;
  if (counter) counter.textContent = `${appState.giftNoteText.length} / ${GIFT_NOTE_MAX_LENGTH}`;
}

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
        qty: Math.max(1, Number.parseInt(item.qty, 10) || 1),
        isDiscoverySet: Boolean(item.isDiscoverySet),
        isGiftCard: Boolean(item.isGiftCard),
        giftValue: item.giftValue !== undefined ? Number(item.giftValue) : undefined
      }));
  } catch (error) {
    console.warn("Carrello salvato non valido. Reimpostato.", error);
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

function getStoredVouchers() {
  try {
    const parsed = JSON.parse(localStorage.getItem(GIFT_VOUCHERS_STORAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    console.warn("Archivio buoni non valido. Reimpostato.", error);
    return {};
  }
}

function saveStoredVouchers(vouchers) {
  try {
    localStorage.setItem(GIFT_VOUCHERS_STORAGE_KEY, JSON.stringify(vouchers));
  } catch (error) {
    console.warn("Impossibile salvare i buoni nel localStorage.", error);
  }
}

function createGiftVoucher(value, label) {
  const vouchers = getStoredVouchers();
  let code = "";
  do {
    code = "OPTIMIST-GIFT-" + Math.floor(1000 + Math.random() * 9000);
  } while (vouchers[code]);

  vouchers[code] = {
    value: Number(value),
    label: String(label || "Buono Regalo"),
    used: false
  };
  saveStoredVouchers(vouchers);
  return { code, value: Number(value), label: vouchers[code].label };
}

function markVoucherAsUsed(code) {
  const vouchers = getStoredVouchers();
  if (vouchers[code]) {
    vouchers[code].used = true;
    saveStoredVouchers(vouchers);
  }
}

// ==========================================
// 5.1 STORICO ORDINI UTENTE (LOCALSTORAGE)
// ==========================================
function getAllOrderHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ORDER_HISTORY_STORAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function saveAllOrderHistory(historyMap) {
  try {
    localStorage.setItem(ORDER_HISTORY_STORAGE_KEY, JSON.stringify(historyMap));
  } catch (error) {
    console.warn("Impossibile salvare lo storico ordini nel localStorage.", error);
  }
}

function getOrdersForEmail(email) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail) return [];
  const allHistory = getAllOrderHistory();
  return Array.isArray(allHistory[normalizedEmail]) ? allHistory[normalizedEmail] : [];
}

function recordOrderInHistory(email, orderEntry) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail) return;

  const allHistory = getAllOrderHistory();
  const userOrders = Array.isArray(allHistory[normalizedEmail]) ? allHistory[normalizedEmail] : [];
  userOrders.unshift(orderEntry);
  allHistory[normalizedEmail] = userOrders.slice(0, 20);
  saveAllOrderHistory(allHistory);
}

function reorderFromHistory(orderCode) {
  const user = getCurrentLoggedUser();
  if (!user?.email) return;

  const orders = getOrdersForEmail(user.email);
  const targetOrder = orders.find((o) => o.orderCode === orderCode);
  if (!targetOrder || !Array.isArray(targetOrder.items) || targetOrder.items.length === 0) return;

  targetOrder.items.forEach((savedItem) => {
    const existing = appState.cart.find((c) => c.key === savedItem.key);
    if (existing) {
      existing.qty += savedItem.qty;
    } else {
      appState.cart.push({
        key: String(savedItem.key),
        id: savedItem.id,
        nome: String(savedItem.nome),
        size: Number(savedItem.size) || 50,
        bottleType: String(savedItem.bottleType || "Flacone Standard"),
        unitPrice: Number(savedItem.unitPrice) || 0,
        qty: Math.max(1, Number(savedItem.qty) || 1),
        isDiscoverySet: Boolean(savedItem.isDiscoverySet),
        isGiftCard: Boolean(savedItem.isGiftCard),
        giftValue: savedItem.giftValue !== undefined ? Number(savedItem.giftValue) : undefined
      });
    }
  });

  saveCartToStorage();
  renderCart();
  closeAuthModal();
  showToast(`✦ Articoli dell'ordine ${orderCode} aggiunti al carrello!`);
  openCartDrawer();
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
  dom.closeCartBtn?.focus();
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
      isDiscoverySet: Boolean(perfume.isDiscoverySet),
      isGiftCard: Boolean(perfume.isGiftCard),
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

function clearCart() {
  appState.cart = [];
  appState.hasGiftNote = false;
  appState.giftNoteText = "";
  saveCartToStorage();
  saveGiftNoteToStorage();
  renderCart();
  if (typeof showToast === "function") showToast("Carrello svuotato");
}

function renderCart() {
  const catalog = getCatalog();
  const totalQty = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  if (dom.cartBadge) dom.cartBadge.textContent = String(totalQty);

  const subtotal = appState.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const rawDiscount =
    appState.promoFixedDiscount > 0
      ? Math.min(subtotal, appState.promoFixedDiscount)
      : subtotal * appState.promoDiscountRate;
  const discountAmount = Math.round(rawDiscount * 100) / 100;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);

  const amountForShipping = appState.isGiftVoucherApplied ? subtotal : discountedSubtotal;
  const hasFreeShipping = amountForShipping >= SHIPPING_FREE_LIMIT;
  const shippingCost = subtotal === 0 ? 0 : hasFreeShipping ? 0 : SHIPPING_STD_COST;
  const finalTotal = discountedSubtotal + shippingCost;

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
      const remaining = SHIPPING_FREE_LIMIT - amountForShipping;
      dom.shippingMessage.textContent = `Aggiungi ${formatPrice(remaining)} per la spedizione gratuita`;
    }
  }

  syncGiftNoteUI();
  if (!dom.cartItemsList) return;

  if (appState.cart.length === 0) {
    dom.cartItemsList.innerHTML = `
      <div class="empty-state">
        <p>Il tuo carrello botanico è vuoto.</p>
        <p class="empty-state-hint">
          Clicca su un flacone per aprirne la piramide olfattiva o crea il tuo Discovery Set.
        </p>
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
      const rowTotal = item.unitPrice * item.qty;
      const sourcePerfume = catalog.find((p) => String(p.id) === String(item.id)) || catalog[0];
      const isRefill =
        !item.isDiscoverySet &&
        String(item.bottleType).toLowerCase().includes("refill");
      const refillBadgeHtml = isRefill
        ? ` <span class="cart-refill-badge">♻ Refill</span>`
        : "";
      const metaLabel = item.isDiscoverySet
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
          <div class="cart-item-info">
            <div class="cart-item-title">${escapeHtml(item.nome)}${refillBadgeHtml}</div>
            <div class="cart-item-meta">${metaLabel}</div>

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

  if (dom.promoDiscountRow && dom.cartDiscountAmount) {
    if (discountAmount > 0) {
      dom.promoDiscountRow.hidden = false;
      if (dom.activePromoLabel) {
        dom.activePromoLabel.textContent =
          appState.promoFixedDiscount > 0
            ? `${appState.activePromoCode} -${formatPrice(appState.promoFixedDiscount)}`
            : `${appState.activePromoCode} -10%`;
      }
      dom.cartDiscountAmount.textContent = `-${formatPrice(discountAmount)}`;
    } else {
      dom.promoDiscountRow.hidden = true;
    }
  }
  if (dom.cartSubtotalEl) dom.cartSubtotalEl.textContent = formatPrice(subtotal);
  if (dom.cartShippingEl) dom.cartShippingEl.textContent = hasFreeShipping ? "Gratuita" : formatPrice(shippingCost);
  if (dom.cartTotalEl) dom.cartTotalEl.textContent = formatPrice(finalTotal);

  if (dom.cartItemsView && !dom.cartItemsView.hidden && dom.cartFooter) {
    dom.cartFooter.hidden = false;
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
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

  if (!emailInput || !isValidEmail(emailInput.value)) {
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
  const customerEmail = document.getElementById("cust-email").value.trim().toLowerCase();
  const customerAddress = document.getElementById("cust-address").value.trim();
  const customerCap = document.getElementById("cust-cap").value.trim();
  const paymentMethod = document.getElementById("cust-payment").value;
  const paidTotal = dom.cartTotalEl ? dom.cartTotalEl.textContent : formatPrice(0);
  const orderCode = "OPT-" + Math.floor(100000 + Math.random() * 900000);
  const trimmedGiftNote = appState.hasGiftNote ? appState.giftNoteText.trim() : "";

  // Genera e salva i codici Buono / Gift Card acquistati nell'ordine
  const generatedVouchers = [];
  const discoveryVoucherValue = typeof DISCOVERY_SET_PRICE !== "undefined" ? DISCOVERY_SET_PRICE : 18.00;

  appState.cart.forEach((item) => {
    if (item.key && item.key.startsWith("optimist-gift-card-")) {
      const val = Number(item.giftValue || item.unitPrice) || 50;
      for (let i = 0; i < item.qty; i++) {
        generatedVouchers.push(createGiftVoucher(val, `Gift Card ${val} €`));
      }
    } else if (item.isDiscoverySet) {
      for (let i = 0; i < item.qty; i++) {
        generatedVouchers.push(createGiftVoucher(discoveryVoucherValue, "Buono Discovery Set"));
      }
    }
  });

  // Salva l'ordine nello storico associato sia all'email del checkout sia all'account loggato (se diverso)
  const loggedUser = getCurrentLoggedUser();
  const orderSnapshot = {
    orderCode,
    date: new Date().toLocaleDateString("it-IT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }),
    address: `${customerAddress} (${customerCap})`,
    paymentMethod,
    totalFormatted: paidTotal,
    giftNote: trimmedGiftNote,
    items: appState.cart.map((item) => ({ ...item }))
  };

  recordOrderInHistory(customerEmail, orderSnapshot);
  if (loggedUser?.email && loggedUser.email.toLowerCase() !== customerEmail) {
    recordOrderInHistory(loggedUser.email, orderSnapshot);
  }

  // Invalida definitivamente il codice promozionale o il buono appena utilizzato
  if (appState.activePromoCode === "BENVENUTO10") {
    localStorage.setItem("optimist_welcome_promo_used", "true");
    updateNewsletterFeedbackUI();
  } else if (appState.activePromoCode) {
    markVoucherAsUsed(appState.activePromoCode);
  }

  if (dom.orderSummaryText) {
    dom.orderSummaryText.textContent = `Grazie ${customerName}! La tua fragranza botanica è in preparazione.`;
  }
  if (dom.orderReceiptBox) {
    const vouchersHtml = generatedVouchers
      .map(
        (v) =>
          `<p class="voucher-receipt-line"><strong>✦ ${escapeHtml(v.label)} (${formatPrice(v.value)}):</strong> <code>${escapeHtml(v.code)}</code></p>`
      )
      .join("");

    const giftNoteHtml = trimmedGiftNote
      ? `<p class="gift-note-receipt-line"><strong>🎁 Biglietto d'auguri botanico:</strong> <em>“${escapeHtml(trimmedGiftNote)}”</em></p>`
      : "";

    dom.orderReceiptBox.innerHTML = `
      <p><strong>Codice Ordine:</strong> ${escapeHtml(orderCode)}</p>
      <p><strong>Spedizione a:</strong> ${escapeHtml(customerAddress)} (${escapeHtml(customerCap)})</p>
      <p><strong>Pagamento:</strong> ${escapeHtml(paymentMethod)}</p>
      <p><strong>Totale Pagato:</strong> ${escapeHtml(paidTotal)}</p>
      ${giftNoteHtml}
      ${vouchersHtml}
    `;
  }

  appState.promoDiscountRate = 0;
  appState.promoFixedDiscount = 0;
  appState.activePromoCode = "";
  appState.isGiftVoucherApplied = false;
  appState.hasGiftNote = false;
  appState.giftNoteText = "";
  if (dom.promoCodeInput) dom.promoCodeInput.value = "";
  if (dom.promoStatusMsg) dom.promoStatusMsg.hidden = true;
  appState.cart = [];
  saveCartToStorage();
  saveGiftNoteToStorage();
  renderCart();
  dom.checkoutForm?.reset();
  showCartView("success");
}

function initCartEvents() {
  mountGiftNoteBox();

  dom.openCartBtn?.addEventListener("click", openCartDrawer);
  dom.closeCartBtn?.addEventListener("click", closeCartDrawer);
  dom.cartOverlay?.addEventListener("click", closeCartDrawer);

  dom.clearCartBtn?.addEventListener("click", () => {
    appState.cart = [];
    appState.appliedPromoCode = null;
    appState.activePromoCode = "";
    appState.promoDiscountRate = 0;
    appState.promoFixedDiscount = 0;
    appState.isGiftVoucherApplied = false;
    appState.hasGiftNote = false;
    appState.giftNoteText = "";
    if (dom.promoCodeInput) dom.promoCodeInput.value = "";
    if (dom.promoStatusMsg) dom.promoStatusMsg.hidden = true;
    saveCartToStorage();
    saveGiftNoteToStorage();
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
    const qtyBtn = event.target.closest("[data-qty-action]");
    if (qtyBtn) {
      const key = qtyBtn.dataset.key;
      const action = qtyBtn.dataset.qtyAction;
      const item = appState.cart.find((entry) => entry.key === key);
      if (!item) return;

      item.qty += action === "inc" ? 1 : -1;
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
    prefillCheckoutEmailFromNewsletter();
    showCartView("checkout");
  });
  dom.backToCartBtn?.addEventListener("click", () => showCartView("items"));
  dom.checkoutForm?.addEventListener("submit", handleCheckoutSubmit);
  dom.continueShoppingBtn?.addEventListener("click", closeCartDrawer);
}

// ==========================================
// 6. EXTRA & CONSIGLIERA MariahTheOptimist POTENZIATA
// ==========================================

// 6.1 Notifiche Toast e Animazione Spruzzo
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

// 6.2 Marquee Flaconi in Scorrimento (Hero)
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

// 6.3 Navigazione Viste ("Fragranze" / "Come lavoriamo")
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

// 6.4 Consigliera Virtuale MariahTheOptimist
function setMariahVisibility(isVisible) {
  const dock = document.getElementById("mariah-the-optimist-dock");
  const panel = document.getElementById("mariah-dialog-panel");
  if (!dock) return;

  dock.hidden = !isVisible;
  if (!isVisible) {
    appState.mariah.isOpen = false;
    if (panel) panel.hidden = true;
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
        <div class="mariah-intro-box">
          <p class="mariah-intro-msg">
            Ciao! Sono <strong>MariahTheOptimist</strong>. Filtra per occasione o premi <strong>Sorprendimi</strong>!
          </p>
          <button type="button" id="mariah-surprise-btn" class="mariah-surprise-btn">
            ✨ Sorprendimi — Scegli tu per me
          </button>
          <div id="mariah-surprise-result" class="mariah-surprise-result" hidden></div>
        </div>

        <div class="mariah-step-group">
          <span class="mariah-step-label">1. Occasione</span>
          <div class="mariah-chip-row" id="mariah-occasion-group">
            <button type="button" class="mariah-choice-btn active" data-occasion="per-me">Per me</button>
            <button type="button" class="mariah-choice-btn" data-occasion="regalo">🎁 Regalo per qualcuno</button>
            <button type="button" class="mariah-choice-btn" data-occasion="quotidiano">Quotidiano</button>
            <button type="button" class="mariah-choice-btn" data-occasion="serata-speciale">Serata speciale</button>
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
          <span class="mariah-step-label">3. Famiglia olfattiva</span>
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
  const recList = document.getElementById("mariah-recommendations-list");
  const refillCheckbox = document.getElementById("mariah-refill-checkbox");
  const surpriseBtn = document.getElementById("mariah-surprise-btn");
  const surpriseResultBox = document.getElementById("mariah-surprise-result");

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
    if (!surpriseResultBox || typeof getSurprisePerfume !== "function") return;
    const { perfume, message } = getSurprisePerfume(appState.mariah.lastSurpriseId);
    appState.mariah.lastSurpriseId = perfume.id;

    surpriseResultBox.hidden = false;
    surpriseResultBox.innerHTML = `
      <p class="mariah-surprise-quote">“${escapeHtml(message)}”</p>
      <div class="mariah-rec-card">
        <img src="${escapeHtml(perfume.immagineFlacone)}" alt="${escapeHtml(perfume.nome)}" class="mariah-rec-img">
        <div class="mariah-rec-info">
          <div class="mariah-rec-title">${escapeHtml(perfume.nome)}</div>
          <div class="mariah-rec-sub">${escapeHtml(perfume.paesaggio)} • ${formatPrice(perfume.prezzoBase)}</div>
          <div class="mariah-rec-actions">
            <button type="button" class="mariah-mini-btn open" data-mariah-open="${escapeHtml(perfume.id)}">Scopri</button>
            <button type="button" class="mariah-mini-btn buy" data-mariah-buy="${escapeHtml(perfume.id)}">Acquista</button>
          </div>
        </div>
      </div>
    `;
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

  panel?.addEventListener("click", (e) => {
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

// 6.5 Eventi Extra e Tasto ESC Globale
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

  dom.footerCatalogBtn?.addEventListener("click", () => {
    switchMainView("catalog");
    dom.catalogSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  dom.footerProcessBtn?.addEventListener("click", () => switchMainView("process"));
  dom.footerDiscoveryBtn?.addEventListener("click", openDiscoveryModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (dom.discoveryModal && !dom.discoveryModal.hidden) closeDiscoveryModal();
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

// 6.6 Newsletter, Codice BENVENUTO10 & Buoni / Gift Card
function isNewsletterSubscribed() {
  return Boolean(localStorage.getItem("optimist_newsletter_subscribed"));
}

function isWelcomePromoUsed() {
  return localStorage.getItem("optimist_welcome_promo_used") === "true";
}

function prefillCheckoutEmailFromNewsletter() {
  const currentUser = getCurrentLoggedUser();
  const savedNewsletterEmail = localStorage.getItem("optimist_newsletter_subscribed");

  const checkoutNameInput = document.getElementById("cust-name");
  const checkoutEmailInput = document.getElementById("cust-email");

  if (currentUser?.name && checkoutNameInput && !checkoutNameInput.value.trim()) {
    checkoutNameInput.value = currentUser.name;
  }

  const emailToFill = currentUser?.email || savedNewsletterEmail;
  if (emailToFill && checkoutEmailInput && !checkoutEmailInput.value.trim()) {
    checkoutEmailInput.value = emailToFill;
  }
}

function updateNewsletterFeedbackUI() {
  if (!dom.newsletterFeedback) return;
  if (isNewsletterSubscribed()) {
    dom.newsletterFeedback.hidden = false;
    if (isWelcomePromoUsed()) {
      dom.newsletterFeedback.innerHTML =
        "<span>✦ Sei già iscritto al Club Botanico Optimist (codice benvenuto già utilizzato).</span>";
    }
  }
}

function applyPromoCode(rawCode) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!dom.promoStatusMsg) return;

  if (code === "") {
    appState.promoDiscountRate = 0;
    appState.promoFixedDiscount = 0;
    appState.activePromoCode = "";
    appState.isGiftVoucherApplied = false;
    dom.promoStatusMsg.hidden = true;
    renderCart();
    return;
  }

  dom.promoStatusMsg.hidden = false;

  if (code === "BENVENUTO10") {
    if (!isNewsletterSubscribed()) {
      appState.promoDiscountRate = 0;
      appState.promoFixedDiscount = 0;
      appState.activePromoCode = "";
      appState.isGiftVoucherApplied = false;
      dom.promoStatusMsg.textContent = "Iscriviti prima alla newsletter per attivare questo codice.";
      dom.promoStatusMsg.classList.add("error");
      renderCart();
      return;
    }

    if (isWelcomePromoUsed()) {
      appState.promoDiscountRate = 0;
      appState.promoFixedDiscount = 0;
      appState.activePromoCode = "";
      appState.isGiftVoucherApplied = false;
      dom.promoStatusMsg.textContent = "Hai già utilizzato questo codice su un ordine precedente.";
      dom.promoStatusMsg.classList.add("error");
      renderCart();
      return;
    }

    appState.promoDiscountRate = 0.10;
    appState.promoFixedDiscount = 0;
    appState.activePromoCode = "BENVENUTO10";
    appState.isGiftVoucherApplied = false;
    dom.promoStatusMsg.textContent = "✦ Codice BENVENUTO10 applicato (-10%)!";
    dom.promoStatusMsg.classList.remove("error");
    renderCart();
    return;
  }

  const vouchers = getStoredVouchers();
  const voucher = vouchers[code];

  if (voucher) {
    if (voucher.used) {
      appState.promoDiscountRate = 0;
      appState.promoFixedDiscount = 0;
      appState.activePromoCode = "";
      appState.isGiftVoucherApplied = false;
      dom.promoStatusMsg.textContent = "Questo buono/Gift Card è già stato utilizzato.";
      dom.promoStatusMsg.classList.add("error");
      renderCart();
      return;
    }

    appState.promoDiscountRate = 0;
    appState.promoFixedDiscount = Number(voucher.value) || 0;
    appState.activePromoCode = code;
    appState.isGiftVoucherApplied = true;
    dom.promoStatusMsg.textContent = `✦ ${voucher.label} applicato (-${formatPrice(appState.promoFixedDiscount)})!`;
    dom.promoStatusMsg.classList.remove("error");
    renderCart();
    return;
  }

  appState.promoDiscountRate = 0;
  appState.promoFixedDiscount = 0;
  appState.activePromoCode = "";
  appState.isGiftVoucherApplied = false;
  dom.promoStatusMsg.textContent = "Codice promozionale non valido.";
  dom.promoStatusMsg.classList.add("error");
  renderCart();
}

function initNewsletterAndPromoEvents() {
  dom.newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = dom.newsletterEmail?.value.trim() || "";

    if (!isValidEmail(email)) {
      showToast("Inserisci un indirizzo email valido per iscriverti.");
      return;
    }

    localStorage.setItem("optimist_newsletter_subscribed", email);
    prefillCheckoutEmailFromNewsletter();

    if (isWelcomePromoUsed()) {
      updateNewsletterFeedbackUI();
      showToast("✦ Iscrizione confermata! Lo sconto benvenuto è già stato riscattato.");
    } else {
      if (dom.newsletterFeedback) dom.newsletterFeedback.hidden = false;
      if (dom.promoCodeInput) dom.promoCodeInput.value = "BENVENUTO10";
      applyPromoCode("BENVENUTO10");
      showToast("✦ Iscrizione completata! Codice BENVENUTO10 attivo (-10%).");
    }
    dom.newsletterForm.reset();
  });

  dom.copyPromoCode?.addEventListener("click", () => {
    navigator.clipboard?.writeText("BENVENUTO10");
    showToast("Codice BENVENUTO10 copiato!");
  });

  dom.applyPromoBtn?.addEventListener("click", () => {
    applyPromoCode(dom.promoCodeInput?.value);
  });

  dom.promoCodeInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyPromoCode(dom.promoCodeInput.value);
    }
  });

  updateNewsletterFeedbackUI();
  prefillCheckoutEmailFromNewsletter();
}

// ==========================================
// 6.7 ACCOUNT UTENTE (ACCEDI / REGISTRATI & STORICO ORDINI)
// ==========================================
const USERS_STORAGE_KEY = "optimist_users_v1";
const CURRENT_USER_STORAGE_KEY = "optimist_current_user_v1";

function getRegisteredUsers() {
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function getCurrentLoggedUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

function setCurrentLoggedUser(user) {
  if (user) {
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
  }
  updateAuthHeaderUI();
  prefillCheckoutEmailFromNewsletter();
}

function updateAuthHeaderUI() {
  const user = getCurrentLoggedUser();
  const labelEl = document.getElementById("auth-btn-label");
  if (!labelEl) return;

  if (user && user.name) {
    const firstName = user.name.trim().split(/\s+/)[0];
    labelEl.textContent = `Ciao, ${firstName}`;
  } else {
    labelEl.textContent = "Accedi / Registrati";
  }
}

function prefillRegisterFromNewsletter() {
  const savedEmail = localStorage.getItem("optimist_newsletter_subscribed");
  const regEmailInput = document.getElementById("reg-email");
  const regNewsletterCheck = document.getElementById("reg-newsletter-checkbox");

  if (savedEmail && regEmailInput && regNewsletterCheck) {
    regEmailInput.value = savedEmail;
    regNewsletterCheck.checked = true;
  }
}

function renderProfileOrderHistory(loggedView, userEmail) {
  if (!loggedView) return;

  let historyContainer = document.getElementById("auth-order-history-section");
  if (!historyContainer) {
    historyContainer = document.createElement("div");
    historyContainer.id = "auth-order-history-section";
    historyContainer.className = "auth-order-history";
    historyContainer.style.cssText =
      "margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(74, 93, 78, 0.22); text-align: left;";

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn && logoutBtn.parentNode === loggedView) {
      loggedView.insertBefore(historyContainer, logoutBtn);
    } else {
      loggedView.appendChild(historyContainer);
    }

    historyContainer.addEventListener("click", (event) => {
      const reorderBtn = event.target.closest("[data-reorder-code]");
      if (reorderBtn) {
        reorderFromHistory(reorderBtn.dataset.reorderCode);
      }
    });
  }

  const orders = getOrdersForEmail(userEmail);

  if (orders.length === 0) {
    historyContainer.innerHTML = `
      <h4 style="margin: 0 0 6px; font-size: 0.95rem;">I tuoi Ordini Recenti</h4>
      <p style="margin: 0; font-size: 0.85rem; opacity: 0.75;">
        Non hai ancora effettuato ordini con questo account.
      </p>
    `;
    return;
  }

  const ordersHtml = orders
    .map((order) => {
      const itemsSummary = (order.items || [])
        .map((it) => `${escapeHtml(it.nome)} (${it.qty}×)`)
        .join(", ");

      return `
        <div
          class="order-history-card"
          style="padding: 10px 12px; margin-bottom: 10px; border-radius: 10px; border: 1px solid rgba(74, 93, 78, 0.22); background: rgba(74, 93, 78, 0.04);"
        >
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 0.86rem;">
            <strong>${escapeHtml(order.orderCode)}</strong>
            <span style="opacity: 0.75;">${escapeHtml(order.date)}</span>
          </div>
          <p style="margin: 5px 0 8px; font-size: 0.83rem; line-height: 1.35;">
            ${itemsSummary}
          </p>
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <strong style="font-size: 0.88rem;">Totale: ${escapeHtml(order.totalFormatted)}</strong>
            <button
              type="button"
              class="btn-outline"
              data-reorder-code="${escapeHtml(order.orderCode)}"
              style="padding: 4px 10px; font-size: 0.8rem;"
            >
              ↻ Riordina
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  historyContainer.innerHTML = `
    <h4 style="margin: 0 0 10px; font-size: 0.95rem;">I tuoi Ordini Recenti (${orders.length})</h4>
    <div style="max-height: 220px; overflow-y: auto; padding-right: 2px;">
      ${ordersHtml}
    </div>
  `;
}

function renderAuthModalState(defaultTab = "login") {
  const user = getCurrentLoggedUser();
  const guestView = document.getElementById("auth-guest-view");
  const loggedView = document.getElementById("auth-logged-view");
  const titleEl = document.getElementById("auth-modal-title");

  if (!guestView || !loggedView) return;

  if (user) {
    guestView.hidden = true;
    loggedView.hidden = false;
    if (titleEl) titleEl.textContent = "Il tuo Profilo";
    const welcomeLine = document.querySelector(".auth-welcome-line");
    if (welcomeLine) {
      welcomeLine.innerHTML = `${escapeHtml(user.greeting || "Benvenuto/a")}, <strong id="auth-profile-name">${escapeHtml(user.name)}</strong>!`;
    }
    document.getElementById("auth-profile-email").textContent = user.email;

    const badgeEl = document.getElementById("auth-profile-newsletter");
    const subEmail = localStorage.getItem("optimist_newsletter_subscribed");
    if (badgeEl) {
      badgeEl.hidden = !(user.newsletter || (subEmail && subEmail.toLowerCase() === user.email.toLowerCase()));
    }

    renderProfileOrderHistory(loggedView, user.email);
  } else {
    guestView.hidden = false;
    loggedView.hidden = true;
    if (titleEl) titleEl.textContent = "Il tuo Account Botanico";
    switchAuthTab(defaultTab);
    prefillRegisterFromNewsletter();
  }
}

function switchAuthTab(tabName) {
  const isRegister = tabName === "register";
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const loginErr = document.getElementById("login-error-msg");
  const regErr = document.getElementById("register-error-msg");

  if (loginForm) loginForm.hidden = isRegister;
  if (registerForm) registerForm.hidden = !isRegister;
  if (loginErr) loginErr.textContent = "";
  if (regErr) regErr.textContent = "";

  document.querySelectorAll(".auth-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.authTab === tabName);
  });

  if (isRegister) {
    prefillRegisterFromNewsletter();
  }
}

function openAuthModal() {
  const authModal = document.getElementById("auth-modal");
  if (!authModal) return;
  // Se l'utente aveva già messo l'email nella newsletter e non è ancora registrato, apriamo subito su "Registrati"
  const hasPreNewsletter = Boolean(localStorage.getItem("optimist_newsletter_subscribed"));
  renderAuthModalState(hasPreNewsletter ? "register" : "login");
  authModal.hidden = false;
}

function closeAuthModal() {
  const authModal = document.getElementById("auth-modal");
  if (authModal) authModal.hidden = true;
}

function initAuthEvents() {
  const openBtn = document.getElementById("open-auth-btn");
  const closeBtn = document.getElementById("close-auth-btn");
  const authModal = document.getElementById("auth-modal");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const logoutBtn = document.getElementById("logout-btn");

  openBtn?.addEventListener("click", openAuthModal);
  closeBtn?.addEventListener("click", closeAuthModal);
  authModal?.addEventListener("click", (event) => {
    if (event.target === authModal) closeAuthModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && authModal && !authModal.hidden) {
      closeAuthModal();
    }
  });

  document.querySelectorAll(".auth-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchAuthTab(btn.dataset.authTab));
  });

  // Registrazione
  registerForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-password").value;
    const wantsNewsletter = document.getElementById("reg-newsletter-checkbox").checked;
    const errEl = document.getElementById("register-error-msg");

    if (name.length < 3) {
      errEl.textContent = "Inserisci nome e cognome (min. 3 caratteri).";
      return;
    }
    if (!isValidEmail(email)) {
      errEl.textContent = "Inserisci un indirizzo email valido.";
      return;
    }
    if (password.length < 6) {
      errEl.textContent = "La password deve avere almeno 6 caratteri.";
      return;
    }

    const users = getRegisteredUsers();
    if (users.some((u) => u.email === email)) {
      errEl.textContent = "Esiste già un account con questa email. Prova ad accedere.";
      return;
    }

    const newUser = { name, email, password, newsletter: wantsNewsletter };
    users.push(newUser);
    saveRegisteredUsers(users);
    setCurrentLoggedUser({ name, email, newsletter: wantsNewsletter, greeting: "Benvenuto/a" });

    if (wantsNewsletter) {
      localStorage.setItem("optimist_newsletter_subscribed", email);
      updateNewsletterFeedbackUI();
      if (!isWelcomePromoUsed()) {
        if (dom.promoCodeInput) dom.promoCodeInput.value = "BENVENUTO10";
        applyPromoCode("BENVENUTO10");
      }
      showToast(`✦ Benvenuto/a ${name}! Account creato e sconto 10% attivato.`);
    } else {
      showToast(`✦ Benvenuto/a ${name}! Account creato con successo.`);
    }

    registerForm.reset();
    closeAuthModal();
  });

  // Accesso (Login)
  loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const errEl = document.getElementById("login-error-msg");

    const users = getRegisteredUsers();
    const matched = users.find((u) => u.email === email && u.password === password);

    if (!matched) {
      errEl.textContent = "Email o password non corretti.";
      return;
    }

    setCurrentLoggedUser({
      name: matched.name,
      email: matched.email,
      newsletter: Boolean(matched.newsletter),
      greeting: "Bentornato/a"
    });

    loginForm.reset();
    closeAuthModal();
    showToast(`✦ Bentornato/a, ${matched.name}!`);
  });

  // Logout
  logoutBtn?.addEventListener("click", () => {
    setCurrentLoggedUser(null);
    closeAuthModal();
    showToast("Hai effettuato il logout.");
  });

  updateAuthHeaderUI();
}

// ==========================================
// INIZIALIZZAZIONE APPLICAZIONE
// ==========================================
function initApp() {
  appState.cart = loadCartFromStorage();
  loadGiftNoteFromStorage();

  // Area 1
  renderCatalog();
  initCatalogEvents();

  // Area 2 & Discovery Set
  initModalEvents();
  initDiscoveryEvents();

  // Area 3
  initCartEvents();
  renderCart();

  // Area 4 (Extra)
  renderTopMarquee();
  mountMariahTheOptimistWidget();
  initExtraEvents();
  initNewsletterAndPromoEvents();
  initAuthEvents();
}

initApp();
