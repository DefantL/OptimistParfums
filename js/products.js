/* ==========================================================================
   OPTIMIST PARFUMS — products.js
   Dati del catalogo, costanti di configurazione e motore di raccomandazione
   ========================================================================== */

const IMG_BASE_PATH = "./assets/img/";
const FALLBACK_LANDSCAPE_IMG = `${IMG_BASE_PATH}image_56ac8b.png`;
const MARIAH_AVATAR_IMG = `${IMG_BASE_PATH}Gemini_Generated_Image_ge6d2wge6d2wge6d.jpeg`;
const DISCOVERY_SET_PRICE = 18.00;
const DISCOVERY_SET_SLOTS = 3;

const FREE_SHIPPING_THRESHOLD = 50;
const STANDARD_SHIPPING_COST = 6;
const STORAGE_KEY = "optimist_parfums_cart_v1";

const perfumesCatalog = [
  {
    id: "opt-01",
    nome: "Selva Bianca",
    categoria: "Fioriti & Verdi",
    paesaggio: "Foresta di betulle al mattino",
    immagineFlacone: `${IMG_BASE_PATH}image_56ac8b.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_56ac8b.png`,
    coloreAccento: "#9BB068",
    prezzoBase: 64.00,
    disponibilita: 18,
    descrizione: "Rugiada fresca su foglie di fico selvatico e linfa di betulla, distillata in alcol biologico italiano.",
    noteTesta: "Foglia di Fico, Bergamotto Verde",
    noteCuore: "Linfa di Betulla, Mughetto Selvatico",
    noteFondo: "Muschio Vegetale, Legno di Cedro",
    intensita: "3/5 — Fresca e avvolgente",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Selva Bianca perché la linfa di betulla e la foglia di fico portano subito una freschezza limpida da mattino nel bosco."
  },
  {
    id: "opt-02",
    nome: "Canyon d'Ambra",
    categoria: "Legnosi & Resinosi",
    paesaggio: "Canyon di arenaria & cannella",
    immagineFlacone: `${IMG_BASE_PATH}image_533a1b.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_533a1b.png`,
    coloreAccento: "#C96A3B",
    prezzoBase: 74.00,
    disponibilita: 12,
    descrizione: "Resine ambrate, stecche di cannella e spezie calde su rocce d'arenaria al tramonto.",
    noteTesta: "Cannella, Pepe Rosa, Cardamomo",
    noteCuore: "Incenso Olibano, Labdano",
    noteFondo: "Ambra Botanica, Sandalo",
    intensita: "5/5 — Intensa e speziata",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Canyon d'Ambra perché le sue stecche di cannella e l'incenso avvolgono la pelle come un tramonto caldo."
  },
  {
    id: "opt-03",
    nome: "Costa di Zagara",
    categoria: "Agrumati & Aromatici",
    paesaggio: "Scogliera mediterranea & agrumi",
    immagineFlacone: `${IMG_BASE_PATH}image_533d40.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_533d40.png`,
    coloreAccento: "#E0933B",
    prezzoBase: 58.00,
    disponibilita: 25,
    descrizione: "Luce solare diretta su fiori d'arancio, scorze d'agrumi e brezza salmastra.",
    noteTesta: "Mandarino Verde, Limone di Siracusa",
    noteCuore: "Fiori d'Arancio, Rosmarino Marino",
    noteFondo: "Legno di Ulivo, Sale Marino",
    intensita: "2/5 — Luminosa e solare",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Costa di Zagara perché i fiori d'arancio e il rosmarino marino regalano subito energia solare."
  },
  {
    id: "opt-04",
    nome: "Serra Notturna",
    categoria: "Fioriti & Verdi",
    paesaggio: "Serra botanica sotto la pioggia",
    immagineFlacone: `${IMG_BASE_PATH}image_534181.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_534181.png`,
    coloreAccento: "#577D65",
    prezzoBase: 68.00,
    disponibilita: 14,
    descrizione: "Umidità calda di felci, terra bagnata e gelsomino notturno protetti da vetri antichi.",
    noteTesta: "Galbano, Menta Acquatica",
    noteCuore: "Gelsomino Notturno, Felce Verde",
    noteFondo: "Vetiver Terroso, Patchouli Bio",
    intensita: "4/5 — Ipnotica e verde",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Serra Notturna perché il gelsomino notturno e la felce bagnata creano un'atmosfera magnetica e intima."
  },
  {
    id: "opt-05",
    nome: "Duna di Sale",
    categoria: "Edizioni Limitate",
    paesaggio: "Deserto bianco e saline al vento",
    immagineFlacone: `${IMG_BASE_PATH}image_5341c2.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_5341c2.png`,
    coloreAccento: "#D8BE96",
    prezzoBase: 89.00,
    disponibilita: 7,
    descrizione: "Edizione numerata ispirata alle saline cristalline e alle dune calde al vento.",
    noteTesta: "Semi di Ambretta, Ginepro",
    noteCuore: "Iris Pallida, Elicriso Selvatico",
    noteFondo: "Legno di Guaiaco, Vaniglia Grezza",
    intensita: "4/5 — Raffinata e minerale",
    ricaricabile: false,
    surpriseReason: "Oggi ti consiglio Duna di Sale: è un'edizione limitata rara dove l'iris pallida incontra i cristalli delle saline al vento."
  },
  {
    id: "opt-06",
    nome: "Resina Alpina",
    categoria: "Legnosi & Resinosi",
    paesaggio: "Bosco di pini e abeti in alta quota",
    immagineFlacone: `${IMG_BASE_PATH}image_534218.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_534218.png`,
    coloreAccento: "#537C5E",
    prezzoBase: 66.00,
    disponibilita: 20,
    descrizione: "Aria tersa d'alta montagna tra aghi di pino mugo, resina viva e corteccia d'abete.",
    noteTesta: "Aghi di Pino Mugo, Eucalipto",
    noteCuore: "Balsamo d'Abete, Salvia Sclarea",
    noteFondo: "Cedro dell'Atlante, Muschio di Quercia",
    intensita: "4/5 — Balsamica e rigenerante",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Resina Alpina perché il pino mugo e il balsamo d'abete portano l'aria pura dell'alta montagna."
  },
  {
    id: "opt-07",
    nome: "Bergamotto Solare",
    categoria: "Agrumati & Aromatici",
    paesaggio: "Arancia rossa, bergamotto & gocce d'acqua",
    immagineFlacone: `${IMG_BASE_PATH}image_5344e5.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_5344e5.png`,
    coloreAccento: "#E07A38",
    prezzoBase: 54.00,
    disponibilita: 30,
    descrizione: "Spremitura luminosa con fette d'arancia rossa, bergamotto e gocce d'acqua sotto il sole.",
    noteTesta: "Bergamotto, Arancia Rossa",
    noteCuore: "Basilico Dolce, Tè Verde",
    noteFondo: "Vetiver Chiaro, Legno di Nocciolo",
    intensita: "2/5 — Frizzante e solare",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Bergamotto Solare perché l'arancia rossa e il tè verde mettono subito di buon umore."
  },
  {
    id: "opt-08",
    nome: "Radice d'Oro",
    categoria: "Legnosi & Resinosi",
    paesaggio: "Spezie, radici & terra calda",
    immagineFlacone: `${IMG_BASE_PATH}image_53451f.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_53451f.png`,
    coloreAccento: "#B5623A",
    prezzoBase: 72.00,
    disponibilita: 15,
    descrizione: "Radici dorate, zenzero, cannella e vetiver affumicato su un letto di terra e spezie.",
    noteTesta: "Zenzero Fresco, Cannella, Curcuma",
    noteCuore: "Legno di Cashmere, Nocciola Tostata",
    noteFondo: "Vetiver Affumicato, Fava Tonka",
    intensita: "5/5 — Calda e avvolgente",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Radice d'Oro perché zenzero fresco, curcuma e legno di cashmere creano un abbraccio vellutato."
  },
  {
    id: "opt-09",
    nome: "Erba di Rugiada",
    categoria: "Fioriti & Verdi",
    paesaggio: "Prato alpino con gocce di rugiada",
    immagineFlacone: `${IMG_BASE_PATH}image_534542.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_534542.png`,
    coloreAccento: "#78A464",
    prezzoBase: 59.00,
    disponibilita: 22,
    descrizione: "Il profumo nitido dell'erba fresca con gocce d'acqua, camomilla romana e neroli.",
    noteTesta: "Erba Tagliata, Petitgrain",
    noteCuore: "Camomilla Romana, Neroli",
    noteFondo: "Fieno Secco, Muschio Bianco Vegetale",
    intensita: "3/5 — Pulita e rilassante",
    ricaricabile: true,
    surpriseReason: "Oggi ti consiglio Erba di Rugiada perché la camomilla romana e l'erba appena tagliata donano una calma immediata."
  },
  {
    id: "opt-10",
    nome: "Eclissi di Mirra",
    categoria: "Edizioni Limitate",
    paesaggio: "Notte ambrata, mirra & spezie scure",
    immagineFlacone: `${IMG_BASE_PATH}image_53457c.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image_53457c.png`,
    coloreAccento: "#6E2330",
    prezzoBase: 95.00,
    disponibilita: 5,
    descrizione: "Raccolto limitato con mirra profonda, arancia sanguigna, cannella e legno scuro.",
    noteTesta: "Zafferano, Arancia Rossa",
    noteCuore: "Rosa Damascena, Mirra",
    noteFondo: "Cacao Crudo, Legno Scuro",
    intensita: "5/5 — Misteriosa e avvolgente",
ricaricabile: false,
    surpriseReason: "Oggi ti consiglio Eclissi di Mirra: uno degli ultimi 5 flaconi con zafferano, rosa damascena e cacao crudo."
  },
  {
    id: "opt-11",
    nome: "Zhilla",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — Due sguardi, un'essenza",
    immagineFlacone: `${IMG_BASE_PATH}image.png`,
    immaginePaesaggio: `${IMG_BASE_PATH}image.png`,
    coloreAccento: "#581823",
    prezzoBase: 94.00,
    disponibilita: 10,
    descrizione: "Edizione limitata nata dalla collaborazione speciale Zhilla: un intreccio magnetico di fico nero, spezie calde e legni avvolgenti.",
    noteTesta: "Bergamotto Scuro, Pepe Rosa",
    noteCuore: "Fico Selvatico, Iris",
    noteFondo: "Sandalo Cremoso, Ambra Botanica",
    intensita: "4/5 — Magnetica e condivisa",
    ricaricabile: false
  },
  {
    id: "opt-12",
    nome: "Scorza Tecnica",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — Purezza agrumata & design",
    immagineFlacone: `${IMG_BASE_PATH}Gemini_Generated_Image_pf4yu9pf4yu9pf4y.jpeg`,
    immaginePaesaggio: `${IMG_BASE_PATH}Gemini_Generated_Image_pf4yu9pf4yu9pf4y.jpeg`,
    coloreAccento: "#D4B83C",
    prezzoBase: 92.00,
    disponibilita: 8,
    descrizione: "Edizione limitata dal profilo leggero ma sorprendentemente intenso, formulata con tecnologia botanica ambient-free a zero impatto e chiusa da un inconfondibile, avvolgente retrogusto materico di scorza e polpa di limone.",
    noteTesta: "Scorza di Limone Gremolata, Bergamotto Trasparente",
    noteCuore: "Accordo Minerale Ambient-Free, Foglia di Cedro",
    noteFondo: "Polpa di Limone Candita, Legno Bianco Pulito",
    intensita: "4/5 — Leggera all'apertura, forte sulla pelle",
    ricaricabile: false
  },
  {
    id: "opt-13",
    nome: "Santucci — Edizione Limitata",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — Rigore progettuale & legno scuro",
    immagineFlacone: `${IMG_BASE_PATH}Gemini_Generated_Image_6lmnqy6lmnqy6lmn.jpeg`,
    immaginePaesaggio: `${IMG_BASE_PATH}Gemini_Generated_Image_6lmnqy6lmnqy6lmn.jpeg`,
    coloreAccento: "#2E3B32",
    prezzoBase: 98.00,
    disponibilita: 6,
    descrizione: "Edizione limitata sponsorizzata da Santucci: una composizione forte, architettonica e rigorosa dedicata a chi progetta con precisione. Legni strutturati, grafite minerale e resine secche.",
    noteTesta: "Pepe Nero, Bergamotto Secco, Accordo Grafite",
    noteCuore: "Legno di Cedro dell'Atlante, Cipresso, Incenso",
    noteFondo: "Vetiver Strutturato, Cuoio Vegetale, Muschio di Quercia",
    intensita: "5/5 — Forte, precisa e architettonica",
    ricaricabile: false
  },
  {
    id: "opt-14",
    nome: "RettBriani",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — Conoscenza & Ragione",
    descrizione:
      "Un profumo forte, deciso e inventivo che governa i sensi attraverso la forza della conoscenza e della ragione. Note intense di quercia oscura, agrumi bruciati alla cenere e ferro tecnologico.",
    intensita: "5/5 — Molto Intensa & Magnetica",
    noteTesta: "Agrumi Bruciati, Ozono Metallico",
    noteCuore: "Ferro Tecnologico, Cenere Vulcanica",
    noteFondo: "Quercia Oscura, Resina Minerale",
    prezzoBase: 96.0,
    ricaricabile: false,
    disponibilita: 6,
    coloreAccento: "#4A5D4E",
    immagineFlacone: "./assets/img/BrianiRett.webp",
    immaginePaesaggio: "./assets/img/BrianiRett.webp"
  },
  {
    id: "opt-15",
    nome: "Sidera",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — I Gemelli Cuel",
    descrizione:
      "Sponsorizzata dai Gemelli Cuel: una fragranza leggera, magnetica ed ecologica che cattura l'attenzione in un batter d'occhio. Accordo pulito di mascolinità contemporanea, circuiti botanici e pelle di serpente bio-sintetica.",
    intensita: "2/5 — Leggera & Seduttiva",
    noteTesta: "Aria Pulita, Bergamotto Solare",
    noteCuore: "Accordo Computer Ecologico, Legno Chiaro",
    noteFondo: "Pelle di Serpente Botanica, Muschio Caldo",
    prezzoBase: 93.0,
    ricaricabile: false,
    disponibilita: 9,
    coloreAccento: "#B5623A",
    immagineFlacone: "./assets/img/GemelliCuel.webp",
    immaginePaesaggio: "./assets/img/GemelliCuel.webp"
  },
  {
    id: "opt-16",
    nome: "Giulix",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — Leonardelli",
    descrizione:
      "L'apparenza inganna: si apre con petali delicati all'apparenza femminili, ma dopo un'ora dallo spruzzo avviene la magia e rivela un'anima intensa di muschio mascolino, legno scuro e pura intelligenza.",
    intensita: "4/5 — Trasformativa & Intensa",
    noteTesta: "Petali di Ciliegio, Rugiada Floreale",
    noteCuore: "Accordo Intelligenza, Ambra Grigia",
    noteFondo: "Muschio Mascolino, Legno Fumoso",
    prezzoBase: 94.0,
    ricaricabile: false,
    disponibilita: 8,
    coloreAccento: "#581823",
    immagineFlacone: "./assets/img/Giulix.webp",
    immaginePaesaggio: "./assets/img/Giulix.webp"
  },
  {
    id: "opt-17",
    nome: "Calul",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — Vlad",
    descrizione:
      "Un grande classico delle nostre collaborazioni sponsorizzato da Vlad: tutta la forza della natura racchiusa in un accordo deciso di polpa di cocco, lavanda nera e sapone fresco.",
    intensita: "4/5 — Decisa & Carismatica",
    noteTesta: "Polpa di Cocco, Brezza Marina",
    noteCuore: "Lavanda Nera, Sapone Fresco",
    noteFondo: "Legno di Cedro, Muschio Bianco",
    prezzoBase: 95.0,
    ricaricabile: false,
    disponibilita: 7,
    coloreAccento: "#4A5D4E",
    immagineFlacone: "./assets/img/VladAura.webp",
    immaginePaesaggio: "./assets/img/VladAura.webp"
  },
  {
    id: "opt-18",
    nome: "Crema Napoletana",
    categoria: "Edizioni Limitate",
    paesaggio: "Collaborazione Speciale — Santini & Plesca",
    descrizione:
      "Sponsorizzato dagli atleti di calisthenics Santini e Plesca e messo a punto da Mariah l'Ottimista: una creazione calda e irresistibile dal profumo avvolgente di crema pasticcera, torta appena sfornata e vaniglia dolce.",
    intensita: "3/5 — Dolce, Calda & Avvolgente",
    noteTesta: "Scorza di Limone Dolce, Zucchero a Velo",
    noteCuore: "Crema Pasticcera Napoletana, Pan di Spagna",
    noteFondo: "Baccello di Vaniglia, Caramello Caldo",
    prezzoBase: 91.0,
    ricaricabile: false,
    disponibilita: 10,
    coloreAccento: "#B5623A",
    immagineFlacone: "./assets/img/PlescAnti.webp",
    immaginePaesaggio: "./assets/img/PlescAnti.webp"
  }
];

const companyProcessSteps = Object.freeze([
  {
    step: "01",
    title: "Alcol Biologico da Grano Italiano",
    description: "Utilizziamo etanolo da agricoltura biologica italiana per esaltare le materie prime vegetali con purezza e delicatezza sulla pelle."
  },
  {
    step: "02",
    title: "100% Vegano & Cruelty-Free",
    description: "Formule prive di ingredienti di origine animale e mai testate su animali, costruite attorno a estratti botanici tracciabili."
  },
  {
    step: "03",
    title: "Flaconi Scultorei & Refill (-25%)",
    description: "Ogni flacone richiama l'anima del profumo ed è pensato per durare: con le ricariche riduci il vetro nuovo e ottieni il 25% di sconto."
  },
  {
    step: "04",
    title: "Discovery Set & Buono da 18 €",
    description: "Prova 3 campioncini da 2 ml a casa tua e converti l'intero importo in uno sconto sul tuo flacone preferito."
  }
]);

/* ==========================================================================
   MOTORE DI RACCOMANDAZIONE PER MariahTheOptimist
   ========================================================================== */
const MAX_MARIAH_RECOMMENDATIONS = 3;

/** Calcola e restituisce i 3 profumi più affini alle preferenze selezionate su MariahTheOptimist */
function getRecommendedPerfumes({ mood, occasion, noteFamily, intensityLevel, preferRefill }) {
  const scored = perfumesCatalog.map((perfume) => {
    let score = 0;
    const pool = `${perfume.categoria} ${perfume.paesaggio} ${perfume.descrizione} ${perfume.noteTesta} ${perfume.noteCuore} ${perfume.noteFondo}`.toLowerCase();

    if (mood === "giorno-fresco" && (pool.includes("agrum") || pool.includes("betulla") || pool.includes("erba") || pool.includes("rugiada") || pool.includes("sale"))) {
      score += 3;
    }
    if (mood === "sera-calda" && (pool.includes("cannella") || pool.includes("ambra") || pool.includes("mirra") || pool.includes("spezie") || pool.includes("zenzero"))) {
      score += 3;
    }
    if (mood === "natura-bosco" && (pool.includes("pino") || pool.includes("abete") || pool.includes("felc") || pool.includes("resina") || pool.includes("legno"))) {
      score += 3;
    }

    if (occasion === "regalo" && (perfume.ricaricabile || perfume.categoria === "Edizioni Limitate")) {
      score += 3;
    }
    if (occasion === "quotidiano" && (Number(perfume.intensita.charAt(0)) <= 3)) {
      score += 3;
    }
    if (occasion === "serata-speciale" && (Number(perfume.intensita.charAt(0)) >= 4)) {
      score += 3;
    }

    if (noteFamily) {
      if (perfume.categoria.toLowerCase().includes(noteFamily.toLowerCase())) {
        score += 4;
      }
      if (pool.includes(noteFamily.toLowerCase())) {
        score += 2;
      }
    }

    const pIntensity = Number(perfume.intensita.charAt(0)) || 3;
    if (intensityLevel) {
      score += Math.max(0, 3 - Math.abs(pIntensity - Number(intensityLevel)));
    }

    if (preferRefill && perfume.ricaricabile) {
      score += 2;
    }

    return { perfume, score };
  });

  const limit = typeof MAX_MARIAH_RECOMMENDATIONS !== "undefined" ? MAX_MARIAH_RECOMMENDATIONS : 3;

  return scored
    .sort((a, b) => b.score - a.score || a.perfume.prezzoBase - b.perfume.prezzoBase)
    .slice(0, limit)
    .map((entry) => entry.perfume);
}

function getSurprisePerfume(excludeId = null) {
  const candidates = perfumesCatalog.filter((p) => p.id !== excludeId);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] || perfumesCatalog[0];
  return {
    perfume: chosen,
    message: chosen.surpriseReason || `Oggi ti consiglio ${chosen.nome} perché unisce ${chosen.noteTesta} e ${chosen.noteFondo}.`
  };
}