# OptimistParfumes — Profumeria Botanica & Sostenibile

> **Scent the future, naturally.** Fragranze artigianali ecologiche, vegane e cruelty-free, create con estratti botanici puri e flaconi ricaricabili.

Progetto realizzato dall'agenzia web **OptimistParfumes** (Classe 5ª Informatica) su commissione della **Prof.ssa Valentina Villani** e di **Miriam Sutera**.

---

## 1. Il Brand e la Visione Commerciale
**OptimistParfumes** unisce l'alta profumeria di nicchia al rispetto per l'ambiente, offrendo un'esperienza d'acquisto digitale chiara e coinvolgente:
- **Ingredienti 100% Naturali & Vegan:** Alcol biologico da grano italiano, oli essenziali estratti a freddo e zero ftalati o coloranti sintetici.
- **Edizioni Limitate & Ricaricabili:** Fragranze prodotte in piccoli lotti stagionali con sistema *Refill* per ridurre lo spreco di vetro e plastica.
- **Piramide Olfattiva & Scelta Formato:** Schede prodotto dettagliate con note di testa, cuore e fondo, intensità della fragranza e selezione del formato (`30 ml`, `50 ml`, `100 ml`).

---

## 2. Stack Tecnologico e Architettura
Il progetto è sviluppato interamente in tecnologia **Vanilla Web** (nessun framework JS esterno), puntando su prestazioni, pulizia del codice e responsività:
- **HTML5 Semantico:** Struttura accessibile (`<header>`, `<main>`, `<section>`, `<dialog>`/`<aside>` per modali e carrello laterale).
- **CSS3 Moderno:**
  - **CSS Grid** per la griglia dinamica del catalogo fragranze.
  - **Flexbox** per la barra di navigazione, i controlli di filtro/ricerca e il layout del carrello.
  - **Custom Properties (Variabili CSS)** per la palette colori botanica ed elegante (verde bosco, sabbia/avorio, oro satinato, antracite).
- **JavaScript (ES6+):**
  - Rendering dinamico del catalogo da struttura dati locale (`products.js` / JSON).
  - Sistema di ricerca in tempo reale, filtro per famiglia/categoria (*Eau de Parfum*, *Eau de Toilette*, *Cofanetti & Refill*) e ordinamento per prezzo.
    - La ricerca live interroga istantaneamente ad ogni digitazione nome, descrizione, paesaggio e singole note olfattive (testa, cuore e fondo) tramite lo stato centralizzato `appState`.
    - I filtri combinano in tempo reale la selezione per categoria e l'ordinamento per prezzo (crescente/decrescente) o nome, ri-renderizzando la griglia e offrendo un ripristino immediato tramite il pulsante *Reset*.
  - Carrello interattivo con gestione quantità, calcolo automatico della spedizione gratuita (sopra i 60,00 €) e persistenza tramite `localStorage`.
  - Validazione lato cliente del form di checkout e schermata di conferma ordine.

---

## 3. Istruzioni per l'Avvio in Locale
1. Clonare il repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<vostro-username>/optimist-parfumes.git