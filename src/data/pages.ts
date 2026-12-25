import type { ServiceSlug } from "@/data/services";
import {
  ABOUT_CONTENT,
  APPROACH_CONTENT,
  VISION_CONTENT,
  WEB_DEV_CONTENT,
} from "@/data/homepage";

export type ProductCategory = "B2B" | "B2C" | "Altri";

export interface MarketOffer {
  readonly service?: ServiceSlug;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

export interface MarketArea {
  readonly seoTitle: string;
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
    seoTitle: "Siti personali, portfolio e pagine per eventi",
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
    seoTitle: "Siti web, gestionali e marketing per aziende",
    title: "Aziende",
    description:
      "Siti, applicazioni e marketing digitale per aziende e professionisti.",
    intro:
      "Creiamo il sito e gli strumenti per gestire clienti, ordini e appuntamenti. Curiamo anche la comunicazione della tua attività online.",
    icon: "briefcase",
    offersHeading: "Cosa facciamo per le aziende",
    offers: [
      {
        title: "Siti aziendali",
        service: "realizzazione-siti-web",
        description:
          "Il sito della tua attività, chiaro, veloce e facile da aggiornare.",
        icon: "building",
      },
      {
        title: "Gestionali e aree riservate",
        service: "applicazioni-web",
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
        title: "Marketing digitale e comunicazione",
        service: "marketing-digitale",
        description:
          "Gestiamo i tuoi social e coordiniamo le campagne pubblicitarie con i contenuti del sito e dei post. Pianifichiamo le uscite, prepariamo le grafiche e curiamo la SEO. Su richiesta, realizziamo anche foto e Reel per le campagne.",
        icon: "spark",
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
    seoTitle: "Prototipi web, collaborazioni e progetti interattivi",
    title: "Progetti speciali",
    description:
      "Sperimentazioni, collaborazioni e idee che non rientrano nelle altre aree.",
    intro:
      "Realizziamo prototipi da provare con i primi utenti e pagine interattive per eventi e campagne. Collaboriamo anche con studi e agenzie.",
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
  words: ["siti web", "interfacce", "applicazioni", "nuovi orizzonti"],
  facts: [
    { icon: "compass", label: "Dove", value: "Aci Sant’Antonio (CT)" },
    { icon: "build", label: "Cosa facciamo", value: "Sviluppo web" },
    { icon: "spark", label: "Domani", value: "Software" },
    { icon: "layers", label: "Come", value: "Codice su GitHub" },
  ] as readonly { icon: IconName; label: string; value: string }[],
  company: {
    heading: "L'azienda",
    paragraphs: [
      "Partiamo da quello che i clienti devono riuscire a fare sul sito, dalla scelta di un servizio alla richiesta di un appuntamento.",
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
        title: "Invia l’email",
        text: "Controlla la bozza nella tua app di posta e inviala quando vuoi.",
      },
      {
        icon: "chat",
        title: "Ti rispondiamo",
        text: "Leggiamo la richiesta e ti ricontattiamo per capire meglio il progetto.",
      },
      {
        icon: "plan",
        title: "Prepariamo una proposta",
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
  globe: "XRORA · Aci Sant'Antonio",
  office: {
    heading: "Dove siamo",
    text: "Passa a trovarci su appuntamento: scrivici prima, così ci facciamo trovare.",
    directions: "Indicazioni",
    osm: "Apri in OpenStreetMap",
    load: "Attiva la mappa",
    note: "Attivando la mappa accetti di condividere il tuo IP con OpenStreetMap. Puoi chiuderla in ogni momento.",
  },
  form: {
    heading: "Raccontaci il tuo progetto",
    topicLabel: "Di cosa hai bisogno?",
    topics: [
      { value: "Sito web", icon: "compass" },
      { value: "Applicazione", icon: "layers" },
      { value: "Marketing", icon: "speed" },
      { value: "Grafica", icon: "structure" },
      { value: "Progetto speciale", icon: "spark" },
      { value: "Altro", icon: "chat" },
    ] satisfies readonly { value: string; icon: IconName }[],
    nameLabel: "Nome",
    emailLabel: "Email",
    messageLabel: "Messaggio",
    consentLink: "Privacy Policy",
    submit: "Invia messaggio",
    sending: "Invio in corso…",
    success: "Grazie, messaggio inviato. Ti risponderemo presto.",
    error: "Invio non riuscito. Riprova tra qualche minuto.",
    mailtoNotice: "Se la bozza non si apre, copia il messaggio e scrivici a",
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

/** Contenuti in più delle pagine delle aree: scena in alto, esempi e domande. */
export interface AreaExample {
  readonly label: string;
  readonly title: string;
  readonly text: string;
  readonly mock: {
    readonly url: string;
    readonly heading: string;
    readonly rows: readonly string[];
    readonly cta: string;
  };
}

export interface AreaExtra {
  readonly scene: "cards" | "dashboard" | "orbit";
  readonly lead: string;
  readonly examplesHeading: string;
  readonly examples: readonly AreaExample[];
  readonly faqs: readonly { readonly q: string; readonly a: string }[];
}

export const AREA_EXTRAS: Record<string, AreaExtra> = {
  privati: {
    scene: "cards",
    lead: "Per te, la tua famiglia o la tua passione.",
    examplesHeading: "Qualche idea da cui partire",
    examples: [
      {
        label: "Portfolio",
        title: "Mostra quello che sai fare",
        text: "Fotografi, artigiani, creativi: una pagina pulita con i tuoi lavori, chi sei e come contattarti.",
        mock: {
          url: "iltuonome.it",
          heading: "Ciao, sono Giulia",
          rows: ["Lavori recenti", "Chi sono", "Scrivimi"],
          cta: "Guarda i lavori",
        },
      },
      {
        label: "Evento",
        title: "Tutto il tuo evento in un link",
        text: "Programma, luogo, conferma della presenza e foto dopo la festa, da mandare su WhatsApp a tutti gli invitati.",
        mock: {
          url: "giuliaemarco.it",
          heading: "Giulia & Marco · 14 giugno",
          rows: [
            "Programma della giornata",
            "Come arrivare",
            "Conferma la presenza",
          ],
          cta: "Ci sarò",
        },
      },
      {
        label: "Piccola app",
        title: "Un aiuto per le cose di ogni giorno",
        text: "Turni del calcetto, prenotazioni dell'associazione, la lista della spesa condivisa: semplice, dal telefono.",
        mock: {
          url: "calcetto.app",
          heading: "Partita di giovedì",
          rows: [
            "Marco ha confermato",
            "Luca ha confermato",
            "Manca un giocatore",
          ],
          cta: "Partecipo",
        },
      },
    ],
    faqs: [
      {
        q: "Devo saper usare il computer?",
        a: "No. Ci racconti cosa ti serve a parole, al resto pensiamo noi. Se vuoi aggiornare il sito da solo, ti mostriamo come fare in pochi passi.",
      },
      {
        q: "Posso avere un dominio con il mio nome?",
        a: "Sì, ti aiutiamo a sceglierlo e a collegarlo, così il sito avrà un indirizzo tutto tuo.",
      },
      {
        q: "Si vede bene anche dal telefono?",
        a: "Sempre. Ogni pagina nasce pensando prima al telefono, poi a tablet e computer.",
      },
    ],
  },
  aziende: {
    scene: "dashboard",
    lead: "Per attività, studi e professionisti.",
    examplesHeading: "Come può lavorare per te",
    examples: [
      {
        label: "Sito aziendale",
        title: "Il biglietto da visita che lavora",
        text: "Servizi, chi siete, dove trovarvi e un modo semplice per chiedere un preventivo.",
        mock: {
          url: "latuaazienda.it",
          heading: "Impianti e assistenza dal 1998",
          rows: ["Servizi", "Lavori realizzati", "Richiedi un preventivo"],
          cta: "Contattaci",
        },
      },
      {
        label: "Area clienti",
        title: "I tuoi clienti trovano tutto da soli",
        text: "Documenti, ordini e stato delle pratiche in un'area riservata, meno telefonate e meno email.",
        mock: {
          url: "clienti.latuaazienda.it",
          heading: "Buongiorno, Rossi Srl",
          rows: [
            "Ordine in consegna",
            "Fattura di novembre",
            "Contratto da firmare",
          ],
          cta: "Apri i documenti",
        },
      },
      {
        label: "Prenotazioni",
        title: "Appuntamenti senza rincorrersi",
        text: "Il cliente sceglie l'orario libero, riceve la conferma e un promemoria il giorno prima.",
        mock: {
          url: "prenota.latuaazienda.it",
          heading: "Scegli un orario",
          rows: ["Martedì 10:30", "Martedì 15:00", "Mercoledì 9:00"],
          cta: "Conferma",
        },
      },
    ],
    faqs: [
      {
        q: "Lavorate con gli strumenti che usiamo già?",
        a: "Sì, dove possibile colleghiamo il sito a gestionali, calendari e fogli che usate oggi, invece di farvi cambiare tutto.",
      },
      {
        q: "Cosa succede dopo il lancio?",
        a: "Restiamo a disposizione per aggiornamenti, modifiche e nuove funzioni, con un accordo chiaro su tempi e costi.",
      },
      {
        q: "Possiamo scegliere un solo servizio?",
        a: "Sì, potete scegliere ogni servizio singolarmente o combinarne diversi. Ad esempio, possiamo gestire i social anche se avete già un sito.",
      },
    ],
  },
  "progetti-speciali": {
    scene: "orbit",
    lead: "Per le idee che non stanno in una casella.",
    examplesHeading: "Il tipo di cose che ci piacciono",
    examples: [
      {
        label: "Prototipo",
        title: "Dall'idea a qualcosa da provare",
        text: "Una prima versione funzionante da mostrare a soci, investitori o ai primi utenti, prima di investire di più.",
        mock: {
          url: "demo.lanuovaidea.it",
          heading: "Versione di prova",
          rows: [
            "Registrati",
            "Prova la funzione principale",
            "Lascia un parere",
          ],
          cta: "Prova ora",
        },
      },
      {
        label: "Lancio",
        title: "Una pagina che si fa ricordare",
        text: "Per un prodotto nuovo, una campagna o un evento: animazioni, interazione e un messaggio chiaro.",
        mock: {
          url: "illancio.it",
          heading: "Qualcosa sta arrivando",
          rows: ["Guarda il video", "Scopri le novità", "Avvisami al lancio"],
          cta: "Avvisami",
        },
      },
      {
        label: "Insieme",
        title: "Collaborazioni con altri studi",
        text: "Agenzie, designer e professionisti: ci occupiamo della parte tecnica, voi del resto.",
        mock: {
          url: "progetto-condiviso.it",
          heading: "Progetto condiviso",
          rows: ["Design dall'agenzia", "Sviluppo da XRORA", "Online insieme"],
          cta: "Parliamone",
        },
      },
    ],
    faqs: [
      {
        q: "La mia idea è ancora confusa, ha senso scrivervi?",
        a: "Sì, anzi. Il primo passo è proprio metterla in ordine insieme e capire cosa provare per primo.",
      },
      {
        q: "Firmate un accordo di riservatezza?",
        a: "Se il progetto lo richiede, sì: ne parliamo prima di entrare nei dettagli.",
      },
      {
        q: "Lavorate anche con altre agenzie?",
        a: "Volentieri. Possiamo affiancarvi solo sulla parte tecnica o seguire il progetto dall'inizio alla fine.",
      },
    ],
  },
};
