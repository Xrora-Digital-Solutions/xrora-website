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
  readonly year: string;
  /** Tipo di lavoro, es. "Sito aziendale". */
  readonly kind: string;
  /** Una o due righe per la card. */
  readonly summary: string;
  readonly services: readonly string[];
  /** Immagine in public/portfolio/, es. "studio-rossi.jpg". */
  readonly cover?: string;
  /** Indirizzo del lavoro online, se c'è. */
  readonly url?: string;
  readonly context: string;
  readonly work: readonly string[];
  readonly result: string;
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
    slug: "esempio-studio-tecnico",
    title: "Il sito di uno studio tecnico",
    client: "Studio di esempio",
    area: "aziende",
    year: "2026",
    kind: "Sito aziendale",
    summary:
      "Un sito chiaro per presentare servizi e lavori, con una richiesta di preventivo semplice da compilare.",
    services: ["Sito aziendale", "Testi", "Modulo contatti"],
    context:
      "Lo studio aveva un sito datato, difficile da aggiornare e quasi invisibile da telefono. I clienti chiamavano per chiedere cose che avrebbero potuto trovare online.",
    work: [
      "Abbiamo riordinato i servizi in poche pagine, una per tipo di cliente.",
      "Abbiamo costruito un modulo di preventivo con le domande giuste, così le richieste arrivano complete.",
      "Il sito si aggiorna da un pannello semplice, senza dover chiamare nessuno.",
    ],
    result:
      "Meno telefonate per informazioni di base e richieste di preventivo più precise.",
    example: true,
  },
  {
    slug: "esempio-pagina-evento",
    title: "Una pagina per un matrimonio",
    client: "Cliente privato",
    area: "privati",
    year: "2026",
    kind: "Pagina evento",
    summary:
      "Programma, luoghi, conferma di presenza e foto in un'unica pagina da condividere con gli invitati.",
    services: ["Pagina evento", "Conferma presenza", "Galleria foto"],
    context:
      "Gli sposi volevano evitare decine di messaggi con le stesse domande: orari, indirizzi, parcheggio, cosa indossare.",
    work: [
      "Una sola pagina con programma, mappe e informazioni pratiche.",
      "Un modulo per confermare la presenza e indicare intolleranze o esigenze.",
      "Dopo l'evento, la stessa pagina è diventata la galleria delle foto.",
    ],
    result:
      "Le conferme sono arrivate in ordine in un unico elenco, senza rincorrere nessuno.",
    example: true,
  },
  {
    slug: "esempio-prototipo-prenotazioni",
    title: "Un prototipo per le prenotazioni",
    client: "Progetto di esempio",
    area: "progetti-speciali",
    year: "2026",
    kind: "Prototipo",
    summary:
      "Una prima versione funzionante per provare l'idea con utenti veri prima di investire nello sviluppo completo.",
    services: ["Prototipo", "Design dell'interfaccia", "Test con utenti"],
    context:
      "L'idea era chiara, ma non si sapeva se le persone l'avrebbero usata davvero. Serviva qualcosa da far provare, in fretta.",
    work: [
      "Abbiamo scelto il percorso più importante e costruito solo quello.",
      "Lo abbiamo fatto provare a un piccolo gruppo di persone e raccolto i commenti.",
      "Abbiamo corretto il percorso in base a quello che è emerso.",
    ],
    result:
      "Una base concreta da mostrare a soci e investitori, con dati veri sull'uso.",
    example: true,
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
