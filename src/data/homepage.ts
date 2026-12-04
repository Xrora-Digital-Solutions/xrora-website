import type { ApproachTabItem } from "@/components/sections/ApproachTabs";

export interface WebDevPillar {
  readonly title: string;
  readonly description: string;
}

export const HERO_CONTENT = {
  titleLine: "Un nuovo orizzonte",
  titlePrefix: "per il tuo",
  titleHighlight: "software.",
  primaryCta: { label: "Scopri i prodotti", href: "#prodotti" },
  secondaryCta: { label: "Guarda il portfolio", href: "#portfolio" },
  headerCta: { label: "Inizia un progetto", href: "#contatti" },
} as const;

export const ABOUT_CONTENT = {
  label: "Chi siamo",
  heading: "Prodotti digitali chiari, solidi e pensati per durare.",
  paragraphs: [
    "XRORA nasce per dare a imprese e professionisti un partner tecnico affidabile: qualcuno che ascolta, progetta con metodo e scrive codice che si può leggere, mantenere e far crescere.",
    "Lavoriamo su siti, applicazioni web e interfacce, dal primo schema fino alla messa online e oltre.",
  ],
} as const;

export interface ProductItem {
  readonly title: string;
  readonly description: string;
  readonly icon: "site" | "app" | "ui" | "care";
}

export const PRODUCTS_CONTENT = {
  label: "Prodotti",
  heading: "Cosa realizziamo",
  intro: "Ogni progetto parte da cosa deve fare, non da come deve apparire.",
  items: [
    {
      title: "Siti web",
      description:
        "Siti istituzionali e vetrine veloci, accessibili e facili da aggiornare.",
      icon: "site",
    },
    {
      title: "Applicazioni web",
      description:
        "Gestionali, aree riservate e strumenti su misura per il tuo lavoro.",
      icon: "app",
    },
    {
      title: "Interfacce",
      description:
        "Schermate e componenti coerenti, leggibili e piacevoli da usare.",
      icon: "ui",
    },
    {
      title: "Manutenzione",
      description:
        "Aggiornamenti, sicurezza e nuove funzioni anche dopo il lancio.",
      icon: "care",
    },
  ] satisfies readonly ProductItem[],
} as const;

export interface PortfolioProject {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

export const PORTFOLIO_CONTENT = {
  label: "Portfolio",
  heading: "Lavori selezionati",
  intro: "Una selezione dei progetti realizzati.",
  /** Only verified, published projects. Empty slots show "In arrivo". */
  projects: [] as readonly PortfolioProject[],
  placeholderSlots: 3,
  placeholderTitle: "Progetto in arrivo",
  placeholderDescription: "Presto qui un nuovo lavoro.",
} as const;

export const WEB_DEV_CONTENT = {
  heading: "Sviluppo Web",
  activeServiceCount: 1,
  intro:
    "Progettiamo siti e interfacce digitali. Il lavoro parte dalla struttura e tiene insieme contenuto, uso e manutenzione.",
  pillars: [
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
  ] satisfies readonly WebDevPillar[],
} as const;

export const APPROACH_CONTENT = {
  heading: "Un metodo leggibile, dall’inizio alla consegna",
  intro:
    "Ogni scelta segue un’esigenza del progetto. Struttura, interfaccia e sviluppo restano parte dello stesso lavoro.",
  tabs: [
    {
      id: "focus-attuale",
      label: "Focus attuale",
      heading: "Il lavoro di oggi",
      summary:
        "Realizziamo siti aziendali e interfacce web, con attenzione a contenuto, uso e solidità tecnica.",
      points: [
        "Progettazione e sviluppo di siti web e interfacce.",
        "Attenzione a prestazioni, accessibilità e manutenzione.",
      ],
    },
    {
      id: "approccio-sviluppo",
      label: "Approccio",
      heading: "Prima la struttura",
      summary:
        "La tecnologia segue il bisogno. L’interfaccia accompagna l’uso e il movimento resta misurato.",
      points: [
        "Architetture comprensibili e build riproducibili.",
        "Verifica da tastiera e rispetto del movimento ridotto.",
      ],
    },
    {
      id: "direzione-futura",
      label: "Direzione futura",
      heading: "Evoluzione verso Soluzioni Software",
      summary:
        "Le Soluzioni Software sono una direzione futura, non un servizio attualmente offerto.",
      points: [
        "La priorità attuale resta lo sviluppo web.",
        "Nuove aree verranno presentate quando saranno pronte.",
      ],
    },
  ] satisfies readonly ApproachTabItem[],
} as const;

export const VISION_CONTENT = {
  heading: "Oggi il web, poi il software",
  currentTitle: "Sviluppo Web",
  currentDescription:
    "È l’attività attuale di XRORA: progettare e sviluppare siti e interfacce web.",
  futureTitle: "Soluzioni Software",
  futureDescription:
    "È una possibile evoluzione futura. Non fa parte dell’offerta attuale.",
} as const;

export const CONTACT_CTA_CONTENT = {
  heading: "Hai un progetto in mente?",
  text: "Raccontacelo: ti rispondiamo con una prima idea di percorso, tempi e costi.",
  buttonLabel: "Scrivici",
  pendingNotice:
    "I riferimenti di contatto ufficiali non sono ancora configurati.",
} as const;
