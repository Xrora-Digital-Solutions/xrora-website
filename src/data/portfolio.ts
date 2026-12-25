/**
 * Lavori mostrati nella pagina Portfolio.
 *
 * Per aggiungere un lavoro vero: copia un blocco, cambia i testi, metti
 * l'immagine in public/portfolio/ (es. public/portfolio/studio-rossi.jpg,
 * circa 1600×1000) e scrivi il nome in `cover`. Togli `example: true`.
 * I lavori con `example: true` sono solo segnaposto: vanno sostituiti
 * prima di andare online.
 */

export type PortfolioArea = "privati" | "aziende" | "progetti-speciali";

export interface PortfolioProject {
  /** Parte finale dell'indirizzo: /portfolio/<slug>/ */
  readonly slug: string;
  readonly title: string;
  readonly client: string;
  readonly area: PortfolioArea;
  readonly year?: string;
  /** Tipo di lavoro, es. "Sito aziendale". */
  readonly kind: string;
  /** Una o due righe per la card. */
  readonly summary: string;
  readonly services: readonly string[];
  /** Immagine in public/portfolio/, es. "studio-rossi.jpg". */
  readonly cover?: string;
  readonly coverSize?: { width: number; height: number };
  /** Indirizzo del lavoro online, se c'è. */
  readonly url?: string;
  /** Com'era prima (facoltativo: se manca, la sezione non compare). */
  readonly context?: string;
  readonly work: readonly string[];
  /** Cosa è cambiato (facoltativo). */
  readonly result?: string;
  /** Segnaposto da sostituire con un lavoro vero. */
  readonly example?: boolean;
}

export const PORTFOLIO_AREAS: Record<PortfolioArea, string> = {
  privati: "Privati",
  aziende: "Aziende",
  "progetti-speciali": "Progetti speciali",
};

export const PORTFOLIO: readonly PortfolioProject[] = [
  {
    slug: "salvo-nicolosi",
    title: "Salvo Nicolosi Photography",
    client: "Salvo Nicolosi, fotografo",
    area: "aziende",
    year: "2026",
    kind: "Sito vetrina",
    summary:
      "Il sito di un fotografo per eventi in Sicilia: matrimoni, feste private ed eventi pubblici, con i lavori in primo piano e la richiesta di preventivo.",
    services: ["Sito vetrina", "Design", "Sviluppo"],
    cover: "salvo-nicolosi.webp",
    coverSize: { width: 1897, height: 830 },
    url: "https://www.salvonicolosiph.it/",
    work: [
      "I lavori in evidenza scorrono in un carosello nella pagina principale, con il portfolio completo in una pagina dedicata.",
      "I servizi sono divisi tra eventi privati (matrimoni, compleanni, lauree, battesimi) ed eventi pubblici (festival, spettacoli, pubblicità).",
      "Richiesta di preventivo e collegamenti a Instagram, Facebook, LinkedIn e WhatsApp.",
      "Banner dei cookie con la scelta del visitatore e pagine di privacy e cookie.",
    ],
  },
  {
    slug: "agata-beauty",
    title: "Agata Beauty",
    client: "Agata, makeup artist",
    area: "aziende",
    kind: "Sito vetrina",
    summary:
      "Il sito di una makeup artist per spose, eventi e shooting: servizi con i prezzi di partenza, lavori, recensioni e contatto diretto su Instagram.",
    services: ["Sito vetrina", "Design", "Sviluppo"],
    cover: "agata-makeup-beauty.webp",
    coverSize: { width: 1897, height: 927 },
    url: "https://agatamakeupbeauty1.github.io/agata-makeup-beauty/",
    work: [
      "Servizi presentati con i prezzi di partenza: trucco sposa, eventi e servizi editoriali.",
      "Una sezione con i lavori e le recensioni delle clienti.",
      "Domande frequenti su tempi, prova trucco e trasferte.",
      "Contatto con un messaggio diretto su Instagram, da ogni pagina.",
    ],
  },
];

/**
 * Con SHOW_EXAMPLES = false gli esempi spariscono: se non resta nessun
 * lavoro vero, il Portfolio si nasconde (niente voce nel menu, niente pagine).
 */
// Decisione del 14/12/2026: gli esempi si vedono anche sul sito ufficiale,
// segnati come "Esempio", finché non arrivano i lavori veri.
export const SHOW_EXAMPLES = true;
export const VISIBLE_PORTFOLIO: readonly PortfolioProject[] = PORTFOLIO.filter(
  (p) => SHOW_EXAMPLES || !p.example,
);
