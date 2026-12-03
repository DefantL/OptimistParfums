# Verbale Riunione n. 02 — Pivot Brand, Architettura Base e Assegnazione Task

**Data:** 03/12/2026  
**Luogo:** Laboratorio di Informatica / Repository GitHub  
**Partecipanti:** Ludovico Defant (Capogruppo), Gabriele, Marko, Vlad  

---

## 1. Ordine del Giorno
1. Cambio dominio e identità del progetto da *StillWear* a **Optimist Parfums** (Profumeria Botanica & Sostenibile).
2. Configurazione delle regole del repository GitHub (GitHub Flow e Branch Protection).
3. Impostazione dello scheletro base del codice (`index.html`, `css/style.css`, `js/products.js`, `js/app.js`).
4. Ridefinizione definitiva dei ruoli e creazione delle Issue operative su GitHub.

---

## 2. Decisioni Prese

### 2.1 Pivot di Brand e Specifiche Tecniche
* Il progetto viene ufficialmente convertito nel sito e-commerce **Optimist Parfums** (*"Scent the future, naturally."*), dedicato a fragranze botaniche artigianali, vegane, cruelty-free e ricaricabili.
* **Palette colori ufficiale:** Verde bosco (`#1e352f`), Sabbia/Avorio (`#f7f4ef`), Oro satinato (`#c5a059`), Antracite (`#222524`).
* **Funzionalità core confermate:** catalogo dinamico di 10 fragranze, filtri per categoria (*Eau de Parfum*, *Eau de Toilette*, *Cofanetti & Refill*), ricerca in tempo reale, ordinamento per prezzo, modale con piramide olfattiva e formati (`30 ml`, `50 ml`, `100 ml`), carrello persistente su `localStorage`, soglia spedizione gratuita a **60,00 €** e checkout con validazione.

### 2.2 Flusso di Lavoro Git (GitHub Flow)
* Attivata la **Branch Protection Rule** su `main`: sono vietati i push diretti sul ramo principale; ogni modifica deve passare attraverso un branch dedicato (`feat/...`, `style/...`, `docs/...`) e una **Pull Request** con almeno 1 approvazione da parte di un altro membro del team.
* Configurato `.gitignore` per escludere file temporanei di sistema e dell'editor.

### 2.3 Scheletro Base del Progetto
* Creato e unito su `main` tramite Pull Request (`feat/scheletro-progetto`) lo scheletro comune contenente:
  * `index.html`: struttura HTML5 semantica con header, filtri, griglia catalogo, modale `<dialog>` e carrello `<aside>`.
  * `css/style.css`: variabili CSS (`:root`) e layout base Flexbox / CSS Grid.
  * `js/products.js`: modello dati di riferimento per il catalogo.
  * `js/app.js`: sezioni commentate per evitare conflitti di merge tra i membri del gruppo.

---

## 3. Suddivisione Definitiva dei Ruoli e Issue Assegnate
Il gruppo ha aggiornato la ripartizione dei compiti aprendo **4 Issue ufficiali** su GitHub:

| Membro | Issue / Area | Branch Dedicato | Compiti Assegnati |
| :--- | :--- | :--- | :--- |
| **Ludovico** *(Capogruppo)* | Issue #4 — Carrello & Coordinamento | `feat/carrello-checkout` | Impostazione architettura base, logica carrello (`localStorage`), calcolo spedizione gratuita (> 60,00 €), validazione checkout e revisione PR. |
| **Gabriele** | Issue #3 — UI/CSS, Modale & Pitch | `style/layout-modale` | Rifinitura grafica responsive in `css/style.css`, gestione modale dettaglio prodotto (piramide olfattiva e formati) in `js/app.js` e realizzazione delle slide per la presentazione finale (12–15 min). |
| **Marko** | Issue #1 — Dati Catalogo & Asset | `feat/dati-fragranze` | Popolamento dell'array `products` in `js/products.js` con le 10 fragranze botaniche e caricamento delle immagini in `assets/img/`. |
| **Vlad** | Issue #2 — Catalogo, Ricerca & Filtri | `feat/catalogo-filtri` | Rendering dinamico delle card in `#products-grid`, barra di ricerca live, filtro per categoria e ordinamento per prezzo in `js/app.js`. |

---

## 4. Prossimi Passi
* Ogni componente sincronizza il proprio ambiente locale (`git checkout main` e `git pull`), apre il proprio branch dalla Issue assegnata e avvia lo sviluppo in parallelo.
* **Prossima riunione (Verbale n. 03):** verifica dell'integrazione completa su `main`, test end-to-end del sito e revisione delle slide del Pitch finale.
