// ==========================================
// 1. CATALOGO, RICERCA E FILTRI (Area Vlad)
// ==========================================


// ==========================================
// 2. MODALE PIRAMIDE OLFATTIVA (Area Gabriele)
// ==========================================


// ==========================================
// 3. CARRELLO, LOCALSTORAGE E CHECKOUT (Area Ludovico)
// ==========================================
(() => {
  const STORAGE_KEY = "optimist_parfums_cart";
  const SOGLIA_SPEDIZIONE_GRATIS = 60.0;
  const COSTO_SPEDIZIONE_STANDARD = 4.9;

  // Stato del carrello caricato da localStorage
  let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  let isCheckoutView = false;

  // Riferimenti DOM
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const btnApriCarrello = document.getElementById("btn-apri-carrello");
  const btnChiudiCarrello = document.getElementById("btn-chiudi-carrello");
  const cartCountEl = document.getElementById("cart-count");
  const cartItemsEl = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const shippingNoticeEl = document.getElementById("shipping-notice");
  const shippingFillEl = document.getElementById("shipping-progress-fill");
  const btnProcediCheckout = document.getElementById("btn-procedi-checkout");

  // Formattazione valuta in Euro
  function formatEuro(valore) {
    return Number(valore).toFixed(2).replace(".", ",") + " €";
  }

  function salvaCarrello() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  // Apertura e chiusura drawer
  function apriCarrello() {
    isCheckoutView = false;
    aggiornaCarrelloUI();
    if (cartDrawer) {
      cartDrawer.classList.add("open");
      cartDrawer.setAttribute("aria-hidden", "false");
    }
    if (cartBackdrop) cartBackdrop.classList.add("open");
  }

  function chiudiCarrello() {
    if (cartDrawer) {
      cartDrawer.classList.remove("open");
      cartDrawer.setAttribute("aria-hidden", "true");
    }
    if (cartBackdrop) cartBackdrop.classList.remove("open");
  }

  btnApriCarrello?.addEventListener("click", apriCarrello);
  btnChiudiCarrello?.addEventListener("click", chiudiCarrello);
  cartBackdrop?.addEventListener("click", chiudiCarrello);

  // Funzione globale per aggiungere un prodotto al carrello
  // Accetta sia un oggetto prodotto { id, name, price, size } sia un semplice ID (cercandolo in window.products)
  window.aggiungiAlCarrello = function (itemOrId, formato = "50 ml") {
    let prodotto = itemOrId;

    if (typeof itemOrId === "number" || typeof itemOrId === "string") {
      const lista = typeof products !== "undefined" ? products : [];
      prodotto = lista.find((p) => String(p.id) === String(itemOrId));
    }

    if (!prodotto) {
      console.warn("Prodotto non trovato:", itemOrId);
      return;
    }

    const sizeScelta = prodotto.size || formato;
    const itemKey = `${prodotto.id}-${sizeScelta}`;
    const esistente = cart.find((c) => c.key === itemKey);

    if (esistente) {
      esistente.qty += 1;
    } else {
      cart.push({
        key: itemKey,
        id: prodotto.id,
        name: prodotto.name,
        size: sizeScelta,
        price: Number(prodotto.price),
        qty: 1
      });
    }

    salvaCarrello();
    apriCarrello();
  };

  // Alias in inglese per compatibilità con eventuali chiamate di Vlad/Gabriele
  window.addToCart = window.aggiungiAlCarrello;

  // Modifica quantità o rimozione
  function cambiaQuantita(key, delta) {
    const index = cart.findIndex((c) => c.key === key);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }

    salvaCarrello();
    aggiornaCarrelloUI();
  }

  function rimuoviProdotto(key) {
    cart = cart.filter((c) => c.key !== key);
    salvaCarrello();
    aggiornaCarrelloUI();
  }

  // Calcolo totali e barra spedizione gratuita (> 60,00 €)
  function calcolaTotali() {
    const subtotale = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const pezziTotali = cart.reduce((acc, item) => acc + item.qty, 0);
    const spedizione = subtotale === 0 || subtotale >= SOGLIA_SPEDIZIONE_GRATIS ? 0 : COSTO_SPEDIZIONE_STANDARD;
    const totaleFinale = subtotale + spedizione;

    return { subtotale, pezziTotali, spedizione, totaleFinale };
  }

  function aggiornaBarraSpedizione(subtotale) {
    if (!shippingNoticeEl || !shippingFillEl) return;

    const percentuale = Math.min((subtotale / SOGLIA_SPEDIZIONE_GRATIS) * 100, 100);
    shippingFillEl.style.width = `${percentuale}%`;

    if (subtotale >= SOGLIA_SPEDIZIONE_GRATIS) {
      shippingNoticeEl.textContent = "Hai sbloccato la spedizione gratuita!";
    } else {
      const mancante = SOGLIA_SPEDIZIONE_GRATIS - subtotale;
      shippingNoticeEl.textContent = `Aggiungi ${formatEuro(mancante)} per la spedizione gratuita`;
    }
  }

  // Rendering lista articoli o schermata Checkout
  function aggiornaCarrelloUI() {
    const { subtotale, pezziTotali, spedizione, totaleFinale } = calcolaTotali();

    if (cartCountEl) cartCountEl.textContent = pezziTotali;
    if (cartTotalEl) cartTotalEl.textContent = formatEuro(totaleFinale);
    aggiornaBarraSpedizione(subtotale);

    if (!cartItemsEl) return;

    // Se siamo nella vista Checkout
    if (isCheckoutView) {
      renderCheckoutForm(subtotale, spedizione, totaleFinale);
      if (btnProcediCheckout) btnProcediCheckout.style.display = "none";
      return;
    }

    if (btnProcediCheckout) {
      btnProcediCheckout.style.display = cart.length > 0 ? "block" : "none";
    }

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p class="cart-empty-msg">Il tuo carrello è vuoto. Aggiungi una fragranza per iniziare!</p>`;
      return;
    }

    cartItemsEl.innerHTML = `
      <div class="cart-list">
        ${cart
          .map(
            (item) => `
          <div class="cart-item" style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;padding:0.85rem 0;border-bottom:1px solid rgba(0,0,0,0.12);">
            <div style="flex:1;">
              <strong>${item.name}</strong>
              <div style="font-size:0.82rem;opacity:0.75;">Formato: ${item.size} • ${formatEuro(item.price)}</div>
              <div style="display:inline-flex;align-items:center;gap:0.5rem;margin-top:0.4rem;">
                <button type="button" data-action="dec" data-key="${item.key}" aria-label="Riduci quantità" style="width:26px;height:26px;cursor:pointer;">-</button>
                <span style="font-weight:700;min-width:18px;text-align:center;">${item.qty}</span>
                <button type="button" data-action="inc" data-key="${item.key}" aria-label="Aumenta quantità" style="width:26px;height:26px;cursor:pointer;">+</button>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:700;">${formatEuro(item.price * item.qty)}</div>
              <button type="button" data-action="remove" data-key="${item.key}" style="margin-top:0.35rem;background:none;border:none;text-decoration:underline;font-size:0.78rem;cursor:pointer;opacity:0.75;">Rimuovi</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
      <div style="margin-top:1rem;font-size:0.88rem;display:flex;flex-direction:column;gap:0.3rem;opacity:0.85;">
        <div style="display:flex;justify-content:space-between;">
          <span>Subtotale</span>
          <span>${formatEuro(subtotale)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span>Spedizione</span>
          <span>${spedizione === 0 ? "Gratuita" : formatEuro(spedizione)}</span>
        </div>
      </div>
    `;
  }

  // Event delegation per i pulsanti +, - e Rimuovi nel carrello
  cartItemsEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const { action, key } = btn.dataset;

    if (action === "inc") cambiaQuantita(key, 1);
    if (action === "dec") cambiaQuantita(key, -1);
    if (action === "remove") rimuoviProdotto(key);
  });

  // Passaggio al form di Checkout
  btnProcediCheckout?.addEventListener("click", () => {
    if (cart.length === 0) return;
    isCheckoutView = true;
    aggiornaCarrelloUI();
  });

  function renderCheckoutForm(subtotale, spedizione, totaleFinale) {
    cartItemsEl.innerHTML = `
      <form id="checkout-form" novalidate style="display:flex;flex-direction:column;gap:0.85rem;">
        <button type="button" id="btn-torna-carrello" style="align-self:flex-start;background:none;border:none;text-decoration:underline;cursor:pointer;font-size:0.85rem;">
          ← Torna al carrello
        </button>

        <h3 style="font-size:1.1rem;">Dati di spedizione</h3>

        <div>
          <label for="chk-nome" style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:0.2rem;">Nome e Cognome *</label>
          <input type="text" id="chk-nome" required placeholder="Es. Giulia Rossi" style="width:100%;padding:0.55rem;border:1px solid #333;border-radius:8px;">
        </div>

        <div>
          <label for="chk-email" style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:0.2rem;">Email *</label>
          <input type="email" id="chk-email" required placeholder="giulia@esempio.it" style="width:100%;padding:0.55rem;border:1px solid #333;border-radius:8px;">
        </div>

        <div>
          <label for="chk-indirizzo" style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:0.2rem;">Indirizzo *</label>
          <input type="text" id="chk-indirizzo" required placeholder="Via Roma 12" style="width:100%;padding:0.55rem;border:1px solid #333;border-radius:8px;">
        </div>

        <div style="display:grid;grid-template-columns:2fr 1fr;gap:0.6rem;">
          <div>
            <label for="chk-citta" style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:0.2rem;">Città *</label>
            <input type="text" id="chk-citta" required placeholder="Trento" style="width:100%;padding:0.55rem;border:1px solid #333;border-radius:8px;">
          </div>
          <div>
            <label for="chk-cap" style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:0.2rem;">CAP *</label>
            <input type="text" id="chk-cap" required maxlength="5" placeholder="38122" style="width:100%;padding:0.55rem;border:1px solid #333;border-radius:8px;">
          </div>
        </div>

        <p id="checkout-error" style="color:#b91c1c;font-size:0.82rem;font-weight:600;min-height:1.1rem;"></p>

        <div style="padding:0.75rem;background:rgba(0,0,0,0.04);border-radius:8px;font-size:0.85rem;">
          <div>Subtotale: <strong>${formatEuro(subtotale)}</strong></div>
          <div>Spedizione: <strong>${spedizione === 0 ? "Gratuita" : formatEuro(spedizione)}</strong></div>
          <div style="margin-top:0.25rem;font-size:0.95rem;">Totale da pagare: <strong>${formatEuro(totaleFinale)}</strong></div>
        </div>

        <button type="submit" class="btn-primary btn-full">Conferma Ordine</button>
      </form>
    `;

    document.getElementById("btn-torna-carrello")?.addEventListener("click", () => {
      isCheckoutView = false;
      aggiornaCarrelloUI();
    });

    document.getElementById("checkout-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      validaEConfermaOrdine(totaleFinale);
    });
  }

  function validaEConfermaOrdine(totaleFinale) {
    const nome = document.getElementById("chk-nome")?.value.trim();
    const email = document.getElementById("chk-email")?.value.trim();
    const indirizzo = document.getElementById("chk-indirizzo")?.value.trim();
    const citta = document.getElementById("chk-citta")?.value.trim();
    const cap = document.getElementById("chk-cap")?.value.trim();
    const errorEl = document.getElementById("checkout-error");

    const emailValida = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const capValido = /^\d{5}$/.test(cap);

    if (!nome || nome.length < 3) {
      errorEl.textContent = "Inserisci nome e cognome validi.";
      return;
    }
    if (!emailValida) {
      errorEl.textContent = "Inserisci un indirizzo email valido.";
      return;
    }
    if (!indirizzo || !citta) {
      errorEl.textContent = "Compila indirizzo e città di consegna.";
      return;
    }
    if (!capValido) {
      errorEl.textContent = "Il CAP deve essere composto da 5 cifre.";
      return;
    }

    // Riepilogo ordine confermato
    const numeroOrdine = "OPT-" + Math.floor(100000 + Math.random() * 900000);
    const riepilogoArticoli = cart.map((i) => `${i.qty}x ${i.name} (${i.size})`).join(", ");

    cart = [];
    salvaCarrello();
    isCheckoutView = false;

    if (cartCountEl) cartCountEl.textContent = "0";
    if (cartTotalEl) cartTotalEl.textContent = "0,00 €";
    aggiornaBarraSpedizione(0);

    cartItemsEl.innerHTML = `
      <div style="padding:1rem 0;text-align:center;">
        <h3 style="margin-bottom:0.5rem;">Ordine Confermato!</h3>
        <p style="font-size:0.88rem;margin-bottom:0.75rem;">Grazie <strong>${nome}</strong>, il tuo ordine <strong>#${numeroOrdine}</strong> è stato registrato.</p>
        <div style="text-align:left;padding:0.85rem;background:rgba(0,0,0,0.04);border-radius:8px;font-size:0.84rem;margin-bottom:1rem;">
          <p><strong>Articoli:</strong> ${riepilogoArticoli}</p>
          <p><strong>Consegna:</strong> ${indirizzo}, ${cap} ${citta}</p>
          <p><strong>Totale pagato:</strong> ${formatEuro(totaleFinale)}</p>
          <p><strong>Conferma inviata a:</strong> ${email}</p>
        </div>
        <button type="button" id="btn-chiudi-dopo-ordine" class="btn-primary btn-full">Continua lo shopping</button>
      </div>
    `;

    document.getElementById("btn-chiudi-dopo-ordine")?.addEventListener("click", chiudiCarrello);
  }

  // Inizializzazione al caricamento della pagina
  aggiornaCarrelloUI();
})();