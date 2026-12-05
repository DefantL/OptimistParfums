// ==========================================
// 1. CATALOGO, RICERCA E FILTRI (Area Vlad)
// ==========================================


// ==========================================
// 2. MODALE PIRAMIDE OLFATTIVA (Area Gabriele)
// ==========================================
(() => {
  const modal = document.getElementById("pyramid-modal");
  const modalBackdrop = document.getElementById("pyramid-backdrop");
  const btnChiudi = document.getElementById("btn-chiudi-piramide");
  const modalBody = document.getElementById("pyramid-modal-body");

  // Moltiplicatori formato rispetto al prezzo base (50 ml)
  const FORMATI_PREZZO = {
    "30 ml": 0.72,
    "50 ml": 1.0,
    "100 ml": 1.55
  };

  let prodottoCorrente = null;
  let formatoSelezionato = "50 ml";

  function formatEuro(valore) {
    return Number(valore).toFixed(2).replace(".", ",") + " €";
  }

  function getCatalogo() {
    if (typeof products !== "undefined" && Array.isArray(products)) return products;
    if (typeof perfumesCatalog !== "undefined" && Array.isArray(perfumesCatalog)) return perfumesCatalog;
    return [];
  }

  function calcolaPrezzoFormato(prezzoBase, formato) {
    const moltiplicatore = FORMATI_PREZZO[formato] || 1;
    return Math.round(Number(prezzoBase) * moltiplicatore * 100) / 100;
  }

  function chiudiPiramide() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  window.apriPiramideOlfattiva = function (idOProdotto) {
    const catalogo = getCatalogo();
    const trovato =
      typeof idOProdotto === "object" && idOProdotto !== null
        ? idOProdotto
        : catalogo.find((p) => String(p.id) === String(idOProdotto));

    if (!trovato) {
      console.warn("Fragranza non trovata per la piramide olfattiva:", idOProdotto);
      return;
    }

    prodottoCorrente = trovato;
    formatoSelezionato = "50 ml";
    renderContenutoPiramide();

    if (modal) {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  };

  // Alias in inglese per compatibilità
  window.openPyramidModal = window.apriPiramideOlfattiva;

  function renderContenutoPiramide() {
    if (!modalBody || !prodottoCorrente) return;

    const nome = prodottoCorrente.nome || prodottoCorrente.name || "Fragranza Botanica";
    const categoria = prodottoCorrente.categoria || prodottoCorrente.category || "Eau de Parfum";
    const descrizione = prodottoCorrente.descrizione || prodottoCorrente.description || "";
    const immagine =
      prodottoCorrente.immagineFlacone ||
      prodottoCorrente.image ||
      prodottoCorrente.immaginePaesaggio ||
      "";
    const prezzoBase = Number(prodottoCorrente.prezzoBase ?? prodottoCorrente.price ?? 60);
    const prezzoAttuale = calcolaPrezzoFormato(prezzoBase, formatoSelezionato);

    const noteTesta = prodottoCorrente.noteTesta || prodottoCorrente.topNotes || "Bergamotto, Foglie Verdi";
    const noteCuore = prodottoCorrente.noteCuore || prodottoCorrente.heartNotes || "Fiori Selvatici, Resina";
    const noteFondo = prodottoCorrente.noteFondo || prodottoCorrente.baseNotes || "Legno di Cedro, Ambra";
    const intensita = prodottoCorrente.intensita || "4/5 — Persistente";
    const ricaricabile = prodottoCorrente.ricaricabile !== false;

    modalBody.innerHTML = `
      <div class="pyramid-layout" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem;align-items:center;">
        
        <!-- Colonna Immagine Flacone -->
        <div class="pyramid-media" style="position:relative;border-radius:14px;overflow:hidden;aspect-ratio:1/1;background:#efe6d8;">
          ${
            immagine
              ? `<img src="${immagine}" alt="${nome}" style="width:100%;height:100%;object-fit:cover;display:block;">`
              : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-weight:700;">${nome}</div>`
          }
          <span style="position:absolute;top:0.75rem;left:0.75rem;background:rgba(43,21,25,0.85);color:#fff;padding:0.25rem 0.65rem;border-radius:999px;font-size:0.75rem;">
            ${categoria}
          </span>
        </div>

        <!-- Colonna Dettagli & Piramide -->
        <div class="pyramid-details" style="display:flex;flex-direction:column;gap:0.9rem;">
          <div>
            <h2 style="margin:0;font-size:1.6rem;">${nome}</h2>
            <p style="margin:0.35rem 0 0;font-size:0.9rem;opacity:0.85;line-height:1.45;">${descrizione}</p>
          </div>

          <!-- Piramide a 3 livelli -->
          <div class="olfactory-pyramid" style="display:flex;flex-direction:column;gap:0.55rem;margin:0.25rem 0;">
            <div style="padding:0.65rem 0.85rem;border-radius:10px;background:rgba(217,155,78,0.16);border-left:4px solid #d99b4e;">
              <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;font-weight:700;opacity:0.75;">1. Note di Testa (Prime impressioni)</div>
              <div style="font-size:0.95rem;font-weight:600;margin-top:0.15rem;">${noteTesta}</div>
            </div>

            <div style="padding:0.65rem 0.85rem;border-radius:10px;background:rgba(168,92,50,0.16);border-left:4px solid #a85c32;">
              <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;font-weight:700;opacity:0.75;">2. Note di Cuore (Anima botanica)</div>
              <div style="font-size:0.95rem;font-weight:600;margin-top:0.15rem;">${noteCuore}</div>
            </div>

            <div style="padding:0.65rem 0.85rem;border-radius:10px;background:rgba(74,34,38,0.14);border-left:4px solid #4a2226;">
              <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;font-weight:700;opacity:0.75;">3. Note di Fondo (Scia persistente)</div>
              <div style="font-size:0.95rem;font-weight:600;margin-top:0.15rem;">${noteFondo}</div>
            </div>
          </div>

          <!-- Info extra -->
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;font-size:0.82rem;opacity:0.85;">
            <span><strong>Intensità:</strong> ${intensita}</span>
            <span>•</span>
            <span>${ricaricabile ? "Flacone ricaricabile" : "Edizione limitata numerata"}</span>
          </div>

          <!-- Selettore Formato -->
          <div>
            <div style="font-size:0.8rem;font-weight:700;margin-bottom:0.35rem;">Seleziona formato:</div>
            <div id="pyramid-size-selector" style="display:flex;gap:0.5rem;">
              ${Object.keys(FORMATI_PREZZO)
                .map((size) => {
                  const attivo = size === formatoSelezionato;
                  return `
                    <button 
                      type="button" 
                      data-size="${size}"
                      style="
                        padding:0.45rem 0.85rem;
                        border-radius:8px;
                        border:1.5px solid ${attivo ? "#4a2226" : "rgba(0,0,0,0.2)"};
                        background:${attivo ? "#4a2226" : "transparent"};
                        color:${attivo ? "#fff" : "inherit"};
                        font-weight:700;
                        cursor:pointer;
                      "
                    >${size}</button>
                  `;
                })
                .join("")}
            </div>
          </div>

          <!-- Prezzo e Aggiungi al Carrello -->
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-top:0.6rem;border-top:1px solid rgba(0,0,0,0.12);">
            <div>
              <span style="display:block;font-size:0.75rem;opacity:0.7;">Prezzo IVA incl.</span>
              <strong id="pyramid-price" style="font-size:1.35rem;">${formatEuro(prezzoAttuale)}</strong>
            </div>

            <button type="button" id="btn-pyramid-add-cart" class="btn-primary" style="padding:0.7rem 1.25rem;cursor:pointer;">
              Aggiungi al carrello
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Event delegation dentro il corpo del modale (cambio formato e aggiunta al carrello)
  modalBody?.addEventListener("click", (e) => {
    const sizeBtn = e.target.closest("button[data-size]");
    if (sizeBtn) {
      formatoSelezionato = sizeBtn.dataset.size;
      renderContenutoPiramide();
      return;
    }

    const addBtn = e.target.closest("#btn-pyramid-add-cart");
    if (addBtn && prodottoCorrente) {
      const prezzoBase = Number(prodottoCorrente.prezzoBase ?? prodottoCorrente.price ?? 60);
      const prezzoFinale = calcolaPrezzoFormato(prezzoBase, formatoSelezionato);

      if (typeof window.aggiungiAlCarrello === "function") {
        window.aggiungiAlCarrello({
          id: prodottoCorrente.id,
          name: prodottoCorrente.nome || prodottoCorrente.name,
          size: formatoSelezionato,
          price: prezzoFinale
        });
      }
      chiudiPiramide();
    }
  });

  // Eventi chiusura modale (pulsante X, click esterno, tasto ESC)
  btnChiudi?.addEventListener("click", chiudiPiramide);
  modalBackdrop?.addEventListener("click", chiudiPiramide);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      chiudiPiramide();
    }
  });
})();

// ==========================================
// 3. CARRELLO, LOCALSTORAGE E CHECKOUT (Area Ludovico)
// ==========================================
