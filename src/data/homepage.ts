import type { ApproachTabItem } from "@/components/sections/ApproachTabs";

export interface WebDevPillar {
  readonly title: string;
  readonly description: string;
}

export const HERO_CONTENT = {
  titlePrefix: "Il web",
  titleHighlight: "forma",
  description:
    "XRORA progetta e sviluppa siti e interfacce web, con attenzione a struttura, leggibilità e manutenzione.",
  primaryCta: { label: "Scopri lo sviluppo web", href: "#sviluppo-web" },
  secondaryCta: { label: "Il nostro metodo", href: "#approccio" },
} as const;

export const ABOUT_CONTENT = {
  heading: "Progetti web, pensati per durare",
  revealText:
    "XRORA traduce esigenze e contenuti in pagine web curate nella struttura, nell’interazione e nel tempo.",
  details: [
    "Il lavoro privilegia codice leggibile e una struttura che resta comprensibile.",
    "Ogni interfaccia è progettata per adattarsi a schermi diversi e rendere chiaro il contenuto.",
  ],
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
  pendingNotice:
    "I riferimenti di contatto ufficiali non sono ancora configurati.",
} as const;
