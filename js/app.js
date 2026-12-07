/* ==========================================================================
   OPTIMIST PARFUMS — js/app.js
   Interazione UI, catalogo, modale piramide olfattiva, carrello e funzioni extra
   Richiede: js/products.js caricato prima di questo file
   ========================================================================== */

// ==========================================
// 1. CATALOGO, RICERCA E FILTRI (Area Vlad)
// ==========================================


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


// ==========================================
// 4. Extra, opzioni aggiuntive (Area Comune)
// ==========================================


