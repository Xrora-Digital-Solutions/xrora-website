import {
  ABOUT_CONTENT,
  APPROACH_CONTENT,
  VISION_CONTENT,
  WEB_DEV_CONTENT,
} from "@/data/homepage";

export type ProductCategory = "B2B" | "B2C" | "Altri";

export interface MarketOffer {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

export interface MarketArea {
  readonly category: ProductCategory;
  readonly slug: string;
  readonly title: string;
  /** Testo breve: carte in Home, indice Prodotti e menu. */
  readonly description: string;
  /** Testo d'apertura della pagina dell'area. */
  readonly intro: string;
  readonly icon: IconName;
  readonly offersHeading: string;
  readonly offers: readonly MarketOffer[];
}

/**
 * Aree dei prodotti, nell'ordine in cui compaiono. `slug` è l'indirizzo della
 * pagina (/prodotti/<slug>/). `category` resta il valore usato nelle schede
 * prodotto (B2C = Privati, B2B = Aziende, Altri = Progetti speciali).
 */
export const MARKET_AREAS: readonly MarketArea[] = [
  {
    category: "B2C",
    slug: "privati",
    title: "Privati",
    description:
      "Strumenti digitali per le persone: semplici da capire, piacevoli da usare.",
    intro:
      "Siti e piccole applicazioni per chi vuole presentarsi online, organizzare un evento o semplificarsi le cose di ogni giorno, anche senza essere esperto.",
    icon: "users",
    offersHeading: "Cosa possiamo fare per te",
    offers: [
      {
        title: "Siti personali e portfolio",
        description:
          "Uno spazio online tuo, per presentarti o mostrare quello che fai.",
        icon: "star",
      },
      {
        title: "Pagine per eventi",
        description:
          "Matrimoni, feste, associazioni: tutte le informazioni in una pagina da condividere.",
        icon: "spark",
      },
      {
        title: "App e strumenti semplici",
        description:
          "Piccole applicazioni web per organizzare, prenotare o tenere traccia delle cose.",
        icon: "layers",
      },
    ],
  },
  {
    category: "B2B",
    slug: "aziende",
    title: "Aziende",
    description:
      "Siti e strumenti per aziende e professionisti, da usare nel lavoro di ogni giorno.",
    intro:
      "Dal sito della tua attività agli strumenti interni per clienti, ordini e appuntamenti: costruiamo quello che serve al tuo lavoro e lo seguiamo nel tempo.",
    icon: "briefcase",
    offersHeading: "Cosa facciamo per le aziende",
    offers: [
      {
        title: "Siti aziendali",
        description:
          "Il sito della tua attività, chiaro, veloce e facile da aggiornare.",
        icon: "building",
      },
      {
        title: "Gestionali e aree riservate",
        description:
          "Strumenti per clienti, ordini, appuntamenti o documenti, usabili anche dal telefono.",
        icon: "layers",
      },
      {
        title: "Integrazioni",
        description:
          "Colleghiamo il sito agli strumenti che usi già, per evitare lavoro ripetuto.",
        icon: "compass",
      },
      {
        title: "Assistenza nel tempo",
        description:
          "Aggiornamenti, modifiche e nuove funzioni anche dopo il lancio.",
        icon: "chat",
      },
    ],
  },
  {
    category: "Altri",
    slug: "progetti-speciali",
    title: "Progetti speciali",
    description:
      "Sperimentazioni, collaborazioni e idee che non rientrano nelle altre aree.",
    intro:
      "A volte un progetto non sta in nessuna categoria: un'idea da provare, una collaborazione, un'esperienza da far ricordare. Qui c'è spazio per quelle cose.",
    icon: "spark",
    offersHeading: "Che tipo di progetti",
    offers: [
      {
        title: "Prototipi",
        description:
          "Trasformiamo un'idea in una prima versione da provare e mostrare.",
        icon: "plan",
      },
      {
        title: "Collaborazioni",
        description:
          "Lavoriamo con studi, agenzie e professionisti su progetti condivisi.",
        icon: "users",
      },
      {
        title: "Esperienze interattive",
        description:
          "Pagine web che si fanno ricordare, per eventi, lanci o campagne.",
        icon: "star",
      },
    ],
  },
];

export type IconName =
  | "structure"
  | "speed"
  | "access"
  | "continuity"
  | "listen"
  | "build"
  | "care"
  | "mail"
  | "chat"
  | "plan"
  | "briefcase"
  | "users"
  | "spark"
  | "building"
  | "compass"
  | "layers"
  | "star";

/** Il metodo di lavoro, in ordine. */
export const PROCESS_STEPS = [
  {
    icon: "listen",
    title: "Ascolto",
    text: "Partiamo da obiettivi, contenuti e persone che useranno il sito.",
  },
  {
    icon: "structure",
    title: "Struttura",
    text: "Organizziamo pagine e contenuti prima di pensare all'aspetto.",
  },
  {
    icon: "build",
    title: "Sviluppo",
    text: "Costruiamo con codice leggibile, veloce e accessibile.",
  },
  {
    icon: "care",
    title: "Cura nel tempo",
    text: "Scelte documentate, così il sito resta facile da far crescere.",
  },
] as const satisfies readonly {
  icon: IconName;
  title: string;
  text: string;
}[];

export const PILLAR_ICONS: readonly IconName[] = [
  "structure",
  "speed",
  "access",
  "continuity",
];

export const SERVICE_CONTENT = {
  label: "Cosa facciamo oggi",
  heading: "Sviluppo web su misura",
  text: WEB_DEV_CONTENT.intro,
  pillars: WEB_DEV_CONTENT.pillars,
  link: { label: "Raccontaci la tua idea", href: "/contatti/" },
} as const;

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
  process: {
    label: "Come lavoriamo",
    heading: APPROACH_CONTENT.heading,
    intro: APPROACH_CONTENT.intro,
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
  productsHeading: "Prodotti",
  comingSoon: {
    title: "I primi prodotti sono in arrivo",
    text: "Stiamo preparando i primi prodotti di quest'area. Se hai un'idea o un'esigenza, raccontacela: è il modo migliore per partire.",
  },
  otherAreas: "Le altre aree",
  emptyCta: {
    label: "Hai un'idea per quest'area? Scrivici",
    href: "/contatti/",
  },
  future: {
    title: VISION_CONTENT.futureTitle,
    text: "Stiamo lavorando per estendere l'offerta verso prodotti software. I primi verranno presentati qui quando saranno pronti.",
  },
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
      text: "Progettare e sviluppare siti e interfacce web chiari, veloci e accessibili, che restano facili da mantenere nel tempo.",
    },
    vision: {
      title: "Vision",
      text: `${VISION_CONTENT.heading}: oggi lo sviluppo web è la nostra attività, domani vogliamo crescere verso soluzioni software, quando saranno pronte.`,
    },
  },
  approach: {
    heading: "Il nostro approccio",
    intro: APPROACH_CONTENT.intro,
    items: APPROACH_CONTENT.tabs.map((tab) => ({
      title: tab.heading,
      text: tab.summary,
      points: tab.points,
    })),
  },
  team: {
    heading: "Team",
    /** Only real, consenting people. Empty shows the notice below. */
    members: [] as readonly {
      readonly name: string;
      readonly role: string;
    }[],
    empty: "Le persone del team saranno presentate a breve.",
    join: {
      text: "Vuoi collaborare con noi?",
      link: { label: "Scrivici", href: "/contatti/" },
    },
  },
  skills: {
    heading: "Competenze",
    intro: "I principi che guidano ogni progetto.",
    items: [
      {
        title: "Struttura",
        description:
          "Pagine organizzate in modo chiaro, con componenti comprensibili e facili da mantenere.",
      },
      {
        title: "Prestazioni",
        description:
          "Asset e rendering scelti in base al progetto, senza aggiungere peso al browser senza motivo.",
      },
      {
        title: "Accessibilità",
        description:
          "Contenuti semantici, uso da tastiera e rispetto delle preferenze di movimento.",
      },
      {
        title: "Continuità",
        description:
          "Scelte tecniche documentate per rendere più semplice l’evoluzione del sito.",
      },
    ],
  },
} as const;

export const CONTACT_PAGE = {
  title: "Contatti",
  nextSteps: {
    heading: "Cosa succede dopo",
    items: [
      {
        icon: "mail",
        title: "Ci scrivi",
        text: "Raccontaci in poche righe cosa ti serve e i tempi che hai in mente.",
      },
      {
        icon: "chat",
        title: "Ti rispondiamo",
        text: "Leggiamo la richiesta e ti ricontattiamo per capire meglio il progetto.",
      },
      {
        icon: "plan",
        title: "Definiamo il percorso",
        text: "Ti proponiamo una prima idea di struttura, tempi e costi.",
      },
    ] satisfies readonly { icon: IconName; title: string; text: string }[],
  },
  intro:
    "Scrivici per un progetto, una domanda o una collaborazione. Ti rispondiamo il prima possibile.",
  channels: {
    heading: "Scrivici dove preferisci",
    email: { title: "Email", copy: "Copia", copied: "Copiato" },
    whatsapp: { title: "WhatsApp", action: "Apri la chat" },
    instagram: { title: "Instagram", action: "Seguici" },
  },
  globe: "XRORA · Italia",
  form: {
    heading: "Modulo di contatto",
    topicLabel: "Di cosa hai bisogno?",
    topics: [
      { value: "Sito web", icon: "building" },
      { value: "Applicazione", icon: "layers" },
      { value: "Progetto speciale", icon: "spark" },
      { value: "Altro", icon: "chat" },
    ] satisfies readonly { value: string; icon: IconName }[],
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
} as const;
