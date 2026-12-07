# Verbale Riunione n. 03 — Integrazione dei moduli, test sul branch di sviluppo e rifinitura catalogo

**Data:** 07/12/2026  
**Luogo:** Laboratorio di Informatica / Discord & Repository GitHub  
**Partecipanti:** Ludovico Defant (Capogruppo), Gabriele, Marko, Vlad  

---

## 1. Ordine del Giorno
1. Creazione del branch di integrazione `main-provvisorio` per testare insieme i vari moduli prima del merge definitivo su `main`.
2. Revisione e allineamento degli `id` HTML tra la parte grafica e le funzioni JavaScript sviluppate dai singoli membri.
3. Integrazione delle funzionalità principali (modale, carrello, ricerca/filtri e catalogo completo) e aggiunta della Sezione 4 comune in `js/app.js`.
4. Controllo dello stato dei branch e pianificazione degli ultimi passaggi prima della consegna.

---

## 2. Decisioni Prese e Lavoro Svolto

### 2.1 Branch di Integrazione (`main-provvisorio`)
- Per evitare di caricare codice non ancora verificato direttamente su `main`, abbiamo deciso insieme di usare **`main-provvisorio`** come ambiente di test condiviso. In questo modo possiamo unire una Pull Request alla volta e verificare che tutto funzioni senza errori in console.

### 2.2 Allineamento tra HTML/CSS e Moduli JavaScript
- Mettendo insieme i file delle varie parti abbiamo notato alcune discrepanze tra i nomi degli `id` presenti nell'`index.html` e quelli richiamati in `js/app.js` (in particolare per l'apertura del carrello laterale, il contatore articoli, la barra della spedizione gratuita e i controlli dei filtri).
- Abbiamo rivisto insieme `index.html` e le rispettive sezioni di `js/app.js` per uniformare tutti i riferimenti al DOM e far dialogare correttamente l'interfaccia con la logica del sito.

### 2.3 Struttura Finale di `js/app.js` e Area Comune
- Il gruppo ha confermato la divisione in sezioni del file `js/app.js` per mantenere il codice leggibile e ridurre i conflitti durante i merge, aggiungendo anche una **Sezione 4 (Opzioni aggiuntive / Area Comune)** dedicata alle ultime rifiniture condivise sul catalogo e sull'esperienza utente.

---

## 3. Avanzamento Lavori dei Componenti

| Membro | Area di Lavoro | Branch | Stato e Attività |
| :--- | :--- | :--- | :--- |
| **Gabriele** | Struttura HTML, grafica CSS, asset e modale piramide olfattiva | `feat/ui-gabriele` | **Integrato su `main-provvisorio`** — Completata la veste grafica responsive, la gestione delle immagini in `assets/img/` e la modale di dettaglio prodotto. |
| **Ludovico** | Logica carrello `localStorage`, soglia spedizione 60 € e checkout | `feat/carrello-ludovico` | **Integrato su `main-provvisorio`** — Collegato il drawer del carrello con calcolo dinamico del totale, barra spedizione gratuita e riepilogo ordine. |
| **Vlad** | Rendering card catalogo, barra di ricerca live e filtri | `feat/ricerca-filtri-vlad` | **In fase di integrazione** — Definita la logica di ricerca per nome/note olfattive, filtro per categoria e ordinamento per prezzo; pronto per il push e la PR su `main-provvisorio`. |
| **Marko** | Dati completi delle fragranze, Sezione 4 comune e documentazione | `feat/catalogo-docs-marko` | **In fase di integrazione** — Completati i dati delle fragranze nel catalogo, le rifiniture nella Sezione 4 e l'aggiornamento di `README.md` e verbali. |

---

## 4. Prossimi Passi
1. Completare le Pull Request di Vlad e Marko verso `main-provvisorio`.
2. Eseguire un test completo di tutte le funzionalità del sito (navigazione, ricerca, filtri, apertura modale, aggiunta al carrello e checkout).
3. Aprire la Pull Request finale da `main-provvisorio` verso `main`, fare pulizia dei branch temporanei e ultimare le slide per la presentazione.
