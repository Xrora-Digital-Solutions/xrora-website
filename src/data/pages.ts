import {
  ABOUT_CONTENT,
  VISION_CONTENT,
  WEB_DEV_CONTENT,
} from "@/data/homepage";

export type ProductCategory = "B2B" | "B2C" | "Altri";

export interface MarketArea {
  readonly category: ProductCategory;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
}

/** Product areas, in display order. `slug` is used in URLs and anchors. */
export const MARKET_AREAS: readonly MarketArea[] = [
  {
    category: "B2B",
    slug: "b2b",
    title: "B2B",
    description:
      "Strumenti e siti pensati per aziende e professionisti, da usare nel lavoro di ogni giorno.",
  },
  {
    category: "B2C",
    slug: "b2c",
    title: "B2C",
    description:
      "Prodotti digitali pensati per le persone: semplici da capire, piacevoli da usare.",
  },
  {
    category: "Altri",
    slug: "altri",
    title: "Altri",
    description:
      "Progetti speciali, sperimentazioni e collaborazioni che non rientrano nelle altre aree.",
  },
];

export const HOME_CONTENT = {
  intro: {
    label: "Introduzione",
    heading: ABOUT_CONTENT.heading,
    text: ABOUT_CONTENT.revealText,
    details: ABOUT_CONTENT.details,
    link: { label: "Scopri chi siamo", href: "/chi-siamo/" },
  },
  featured: {
    label: "Prodotti in evidenza",
    heading: "In primo piano",
    empty: "I primi prodotti saranno presentati qui a breve.",
    link: { label: "Tutti i prodotti", href: "/prodotti/" },
  },
  markets: {
    label: "Aree di mercato",
    heading: "Per chi lavoriamo",
  },
  cta: {
    heading: "Hai un progetto in mente?",
    text: "Raccontacelo: ti rispondiamo con una prima idea di percorso, tempi e costi.",
    button: { label: "Contattaci", href: "/contatti/" },
  },
} as const;

export const PRODUCTS_PAGE = {
  title: "Prodotti",
  intro:
    "I prodotti XRORA, divisi per area. Ogni scheda porta alla pagina del prodotto.",
  emptyCategory: "Nessun prodotto pubblicato in quest'area per il momento.",
  statusLabels: {
    active: "Disponibile",
    "coming-soon": "In arrivo",
    archived: "Archiviato",
  },
} as const;

export const ABOUT_PAGE = {
  title: "Chi siamo",
  intro: ABOUT_CONTENT.revealText,
  company: {
    heading: "L'azienda",
    paragraphs: [
      "XRORA Digital Solutions è una realtà tecnologica focalizzata sullo sviluppo web moderno, orientata a prestazioni, accessibilità e qualità del codice.",
      ...ABOUT_CONTENT.details,
    ],
  },
  missionVision: {
    heading: "Mission & Vision",
    mission: {
      title: "Mission",
      text: WEB_DEV_CONTENT.intro,
    },
    vision: {
      title: "Vision",
      text: `${VISION_CONTENT.currentDescription} ${VISION_CONTENT.futureTitle}: ${VISION_CONTENT.futureDescription.toLowerCase()}`,
    },
  },
  team: {
    heading: "Team",
    /** Only real, consenting people. Empty shows the notice below. */
    members: [] as readonly {
      readonly name: string;
      readonly role: string;
    }[],
    empty: "Le persone del team saranno presentate a breve.",
  },
  skills: {
    heading: "Competenze",
    items: WEB_DEV_CONTENT.pillars,
  },
} as const;

export const CONTACT_PAGE = {
  title: "Contatti",
  intro:
    "Scrivici per un progetto, una domanda o una collaborazione. Ti rispondiamo il prima possibile.",
  form: {
    heading: "Modulo di contatto",
    nameLabel: "Nome",
    emailLabel: "Email",
    messageLabel: "Messaggio",
    consentLabel: "Ho letto la",
    consentLink: "Privacy Policy",
    submit: "Invia messaggio",
    sending: "Invio in corso…",
    success: "Grazie, messaggio inviato. Ti risponderemo presto.",
    error: "Invio non riuscito. Riprova tra qualche minuto.",
    mailtoNotice:
      "Si aprirà il tuo programma di posta con il messaggio pronto.",
    pending:
      "Il modulo non è ancora collegato: i riferimenti di contatto ufficiali non sono ancora configurati.",
  },
  email: {
    heading: "Email",
    pending: "Indirizzo in fase di configurazione.",
  },
  social: {
    heading: "Social",
    pending: "Profili social in fase di configurazione.",
  },
} as const;

export const LEGAL_PAGE = {
  pending:
    "Il testo di questa informativa è in preparazione e sarà pubblicato a breve.",
  updatedLabel: "Ultimo aggiornamento",
} as const;
