# OptimistParfums — Profumeria Botanica & Sostenibile

> **Optimists by nature, sustainable by choice.** Fragranze artigianali ecologiche, vegane e cruelty-free, distillate con estratti botanici puri in alcol biologico da grano italiano.

🌐 **Sito Live (Demo Online):** [https://optimistparfums.netlify.app/](https://optimistparfums.netlify.app/)

Progetto e-commerce realizzato dall'agenzia web **OptimistParfums** (Classe 5ª Informatica) su commissione della **Prof.ssa Valentina Villani** e di **Miriam Sutera**.

---

## 1. Il Brand e la Visione Commerciale

**OptimistParfums** unisce l'alta profumeria botanica all'economia circolare, offrendo un'esperienza d'acquisto digitale immersiva, trasparente e sostenibile:

* **Ingredienti 100% Vegani & Bio:** Estratti botanici puri macerati in **alcol biologico da grano italiano**, cruelty-free e privi di sostanze sintetiche invasive.
* **Sistema Ricaricabile Refill (-25%):** I flaconi scultorei in vetro sono pensati per durare nel tempo; scegliendo la **Ricarica Refill** direttamente nella scheda prodotto si ottiene subito uno **sconto del 25%** riducendo gli sprechi.
* **Discovery Set Su Misura (3×2 ml — 18,00 €):** Cofanetto personalizzabile con 3 campioncini a scelta da testare sulla pelle, che genera automaticamente un **buono sconto da 18,00 €** riscattabile sui flaconi futuri.
* **Gift Card Botanica (50,00 €):** Buono regalo digitale con generazione automatica di codice univoco (`OPTIMIST-GIFT-XXXX`) al momento del checkout, valido su tutto il catalogo e sui Refill.

---

## 2. Catalogo Completo e Funzionalità dell'E-Commerce

* **Catalogo Dinamico di 18 Creazioni Olfattive (`js/products.js`):**
  * **Fioriti & Verdi:** *Selva Bianca*, *Serra Notturna*, *Erba di Rugiada*
  * **Legnosi & Resinosi:** *Canyon d'Ambra*, *Resina Alpina*, *Radice d'Oro*
  * **Agrumati & Aromatici:** *Costa di Zagara*, *Bergamotto Solare*
  * **Edizioni Limitate & Collaborazioni Speciali:** *Duna di Sale*, *Eclissi di Mirra*, *Zhilla*, *Scorza Tecnica*, *Santucci*, *RettBriani*, *Sidera*, *Giulix*, *Calul*, *Crema Napoletana* (con indicatori dinamici di disponibilità limitata).
* **Marquee Interattivo & Ricerca Live:**
  * Vetrina superiore con scorrimento continuo dei flaconi cliccabili.
  * Barra di ricerca istantanea (per nome, paesaggio olfattivo, collaborazione o singola nota), filtri per categoria, ordinamento per prezzo/nome e ripristino rapido (*Reset*).
* **Modale Dettaglio & Piramide Olfattiva Animata:**
  * Visualizzazione delle **Note di Testa, Cuore e Fondo**, intensità olfattiva (da `2/5` a `5/5`), selezione del formato (`30 ml`, `50 ml`, `100 ml`) e scelta tra **Flacone Vetro** e **Ricarica Refill (-25%)** con ricalcolo dinamico del prezzo.
* **Consigliera Virtuale *MariahTheOptimist*:**
  * Assistente interattiva integrata in basso a destra che consiglia le 3 fragranze più affini in base a **occasione**, **mood/momento**, **famiglia olfattiva**, **intensità** e preferenza **Refill**, oltre alla funzione *"Sorprendimi"* con consiglio casuale motivato.
* **Sezione *"Come lavoriamo"***:
  * Vista dedicata alla filiera produttiva sostenibile in 4 fasi (alcol bio da grano italiano, formulazione vegana, flaconi Refill -25% e Discovery Set).
* **Carrello Persistente, Newsletter, Buoni & Checkout:**
  * Drawer laterale con animazione spruzzo, persistenza tramite `localStorage` (`optimist_parfums_cart_v1`) e barra progressiva per la **spedizione gratuita carbon-neutral sopra i 50,00 €** (altrimenti 6,00 €).
  * **Club Botanico Optimist (Newsletter):** Iscrizione con sblocco del codice promozionale monouso **`BENVENUTO10`** (**-10%** sul subtotale) e supporto ai codici buono generati da Discovery Set e Gift Card.
  * Checkout con validazione lato cliente, generazione ricevuta ordine e codici buono.

---

## 3. Stack Tecnologico e Design System

Il progetto è sviluppato interamente in **Vanilla Web** (HTML5, CSS3, JavaScript ES6+) senza framework esterni:

* **HTML5 Semantico (`index.html`):** Struttura accessibile con `<header>`, `<section>`, `<main>`, `<aside>` per il drawer carrello, modali interattive e attributi ARIA.
* **CSS3 & Palette "Spezie & Legno Caldo" (`css/style.css`):**
  * Layout responsive basato su **CSS Grid**, **Flexbox** e **Custom Properties (`:root`)** secondo la regola cromatica 60-30-10:
    * **Neutri chiari (60%):** Avorio/Lino (`#F8F4EE`) e Sabbia/Mandorla (`#EBE1D5`)
    * **Struttura (30%):** Bordeaux (`#581823`), Terra Bruciata (`#261715`) e Salvia (`#4A5D4E`)
    * **Accento (10%):** Cannella Speziata (`#B5623A`)
  * Tipografia editoriale abbinata: *Cormorant Garamond* (titoli) + *Plus Jakarta Sans* (interfaccia).
* **JavaScript Modulare (`js/products.js`, `js/app.js`):** Separazione netta tra dataset/motore di raccomandazione e logica di rendering, gestione stato e validazione.

### Struttura delle Cartelle

```text
OptimistParfums/
├── index.html              # Struttura principale, Hero, Catalogo, Modali e Drawer Carrello
├── css/
│   └── style.css           # Design system "Spezie & Legno Caldo", animazioni e responsive
├── js/
│   ├── products.js         # Catalogo completo (18 fragranze), step filiera e motore MariahTheOptimist
│   └── app.js              # Stato applicazione, filtri, modali, carrello, promo code e UI
├── assets/
│   └── img/                # Foto flaconi botanici, collaborazioni speciali e avatar MariahTheOptimist
├── docs/
│   └── verbali/            # Documentazione e verbali delle riunioni del team
└── README.md               # Documentazione tecnica e commerciale del progetto
```

---

## 4. Deploy e Avvio in Locale

* **Versione Online (Netlify):** Il sito è pubblicato e consultabile all'indirizzo [https://optimistparfums.netlify.app/](https://optimistparfums.netlify.app/).

Per eseguire il progetto in locale:

1. **Clonare il repository:**
   ```bash
   git clone https://github.com/DefantL/OptimistParfums.git
   ```
2. **Entrare nella cartella del progetto:**
   ```bash
   cd OptimistParfums
   ```
3. **Avviare l'applicazione:**
   * Aprire `index.html` direttamente nel browser oppure avviarlo tramite un server locale (es. **Live Server** su VS Code).

---

## 5. Team di Sviluppo e Flusso di Lavoro (GitHub Flow)

Il repository adotta il flusso **GitHub Flow** con ramo `main` protetto, sviluppo su branch dedicati (`feat/`, `style/`, `docs/`) e integrazione tramite Pull Request revisionate.

| Membro | Ruolo e Contributi Principali |
| :--- | :--- |
| **Ludovico Defant** *(Capogruppo)* | Coordinamento del team, architettura base, logica carrello (`localStorage`), soglia spedizione gratuita (50 €), gestione codici promo (`BENVENUTO10`) e buoni regalo, checkout, merge/PR e deploy su Netlify. |
| **Gabriele** | Design system *"Spezie & Legno Caldo"* (`css/style.css`), struttura HTML, marquee flaconi, modale piramide olfattiva, rifiniture UI/UX e realizzazione completa della presentazione (Pitch). |
| **Marko** | Popolamento e ampliamento del catalogo fragranze e delle collaborazioni speciali (`js/products.js`), integrazione contenuti del sito e aggiornamento della documentazione. |
| **Vlad** | Configurazione iniziale del catalogo, ricerca live e filtri per famiglia olfattiva e ordinamento. |
