// Struttura dati catalogo Optimist Parfums (Marko completerà le 10 fragranze)
const products = [
  {
    id: 1,
    name: "Bosco Sacro",
    category: "Eau de Parfum", // Valori ammessi: "Eau de Parfum", "Eau de Toilette", "Cofanetti & Refill"
    intensity: "Intensa",
    description: "Un viaggio olfattivo tra abeti alpini, muschio bianco e resine calde.",
    notes: {
      top: ["Bergamotto", "Aghi di Pino"],
      heart: ["Legno di Cedro", "Incenso"],
      base: ["Muschio di Quercia", "Ambra Vegetale"]
    },
    formats: [
      { size: "30 ml", price: 48.00 },
      { size: "50 ml", price: 72.00 },
      { size: "100 ml", price: 110.00 }
    ],
    image: "assets/img/bosco-sacro.jpg"
  }
];
