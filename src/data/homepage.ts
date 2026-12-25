import type { ApproachTabItem } from "@/components/sections/ApproachTabs";

export interface WebDevPillar {
  readonly title: string;
  readonly description: string;
}

export const HERO_CONTENT = {
  titleLine: "Un nuovo orizzonte",
  titlePrefix: "per il tuo",
  titleHighlight: "software.",
  primaryCta: { label: "Scopri i prodotti", href: "/prodotti/" },
  secondaryCta: { label: "Contattaci", href: "/contatti/" },
  headerCta: { label: "Inizia un progetto", href: "/contatti/" },
} as const;

export const ABOUT_CONTENT = {
  heading: "Progetti web, pensati per durare",
  revealText:
    "Siamo il team di XRORA Digital Solutions. Lavoriamo ad Aci Sant’Antonio, in provincia di Catania, e ci occupiamo di sviluppo web, design e marketing digitale.",
  details: [
    "Il lavoro privilegia codice leggibile e una struttura che resta comprensibile.",
    "Ogni interfaccia è progettata per adattarsi a schermi diversi e rendere chiaro il contenuto.",
  ],
} as const;

export const WEB_DEV_CONTENT = {
  heading: "Sviluppo Web",
  activeServiceCount: 1,
  intro:
    "Da Aci Sant’Antonio, in provincia di Catania, realizziamo siti e applicazioni web e curiamo il marketing digitale per aziende e professionisti.",
  pillars: [
    {
      title: "Siti aziendali",
      description:
        "Il sito della tua attività, chiaro e facile da aggiornare, fatto per farti trovare e contattare.",
    },
    {
      title: "Applicazioni web",
      description:
        "Aree riservate, gestionali e strumenti interni da usare ogni giorno, anche dal telefono.",
    },
    {
      title: "Veloci ovunque",
      description:
        "Pagine leggere che si aprono subito, anche con poca connessione.",
    },
    {
      title: "Dopo il lancio",
      description:
        "Restiamo a disposizione per modifiche, nuove pagine e aggiornamenti.",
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
