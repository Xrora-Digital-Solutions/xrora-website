import { CONTACT_CONFIG } from "@/data/site";

/**
 * Assistente del sito: risponde da solo con i contenuti del sito, senza
 * servizi esterni. Quando non capisce, passa a WhatsApp o email.
 * I link che iniziano con "/" sono pagine del sito.
 */
export interface BotLink {
  readonly label: string;
  readonly href: string;
}

export interface BotIntent {
  readonly id: string;
  /** Parole senza accenti e in minuscolo: basta che una compaia nel messaggio. */
  readonly keywords: readonly string[];
  readonly answer: string;
  readonly links?: readonly BotLink[];
}

const whatsapp =
  CONTACT_CONFIG.socialLinks.find((s) => s.href.includes("wa.me"))?.href ??
  null;
const email = CONTACT_CONFIG.email;
const address = CONTACT_CONFIG.address;

const humanLinks: BotLink[] = [
  ...(whatsapp ? [{ label: "Scrivi su WhatsApp", href: whatsapp }] : []),
  ...(email ? [{ label: "Manda un'email", href: `mailto:${email}` }] : []),
  { label: "Pagina Contatti", href: "/contatti/" },
];

export const BOT = {
  name: "Assistente XRORA",
  status: "Risposte automatiche",
  open: "Apri l'assistente",
  close: "Chiudi l'assistente",
  placeholder: "Scrivi una domanda…",
  send: "Invia",
  hello:
    "Ciao! Sono l'assistente automatico di XRORA. Posso dirti cosa facciamo, come lavoriamo e come contattarci. Da dove partiamo?",
  suggestions: [
    "Cosa fate?",
    "Quanto costa un sito?",
    "Dove siete?",
    "Parlare con una persona",
  ],
  fallback:
    "Su questo non so risponderti bene. Vuoi scriverlo direttamente al team? Ti rispondiamo il prima possibile.",
  whatsapp,
  email,
  intents: [
    {
      id: "grazie",
      keywords: ["grazie", "perfetto", "ottimo", "gentile"],
      answer: "Figurati! Se ti serve altro sono qui.",
    },
    {
      id: "persona",
      keywords: [
        "persona",
        "umano",
        "parlare",
        "chiamare",
        "chiamarvi",
        "whatsapp",
        "email",
        "mail",
        "contatt",
        "scrivervi",
        "numero",
      ],
      answer:
        "Certo, ti metto in contatto con il team. Puoi scriverci su WhatsApp, per email o dal modulo nella pagina Contatti.",
      links: humanLinks,
    },
    {
      id: "prezzi",
      keywords: [
        "cost",
        "prezz",
        "quanto",
        "preventiv",
        "budget",
        "spesa",
        "pagare",
        "tariff",
      ],
      answer:
        "Dipende da cosa ti serve: un sito di presentazione e un gestionale sono lavori molto diversi. Raccontaci il progetto e ti proponiamo struttura, tempi e costi su misura.",
      links: [{ label: "Chiedi un preventivo", href: "/contatti/" }],
    },
    {
      id: "tempi",
      keywords: [
        "tempi",
        "tempo",
        "quando",
        "giorni",
        "settiman",
        "mesi",
        "consegna",
        "pronto",
        "urgente",
      ],
      answer:
        "I tempi li definiamo insieme dopo aver capito il progetto: te li indichiamo nella proposta, insieme alla struttura e ai costi. Se hai una scadenza, scrivicela subito.",
      links: [{ label: "Scrivici la tua scadenza", href: "/contatti/" }],
    },
    {
      id: "sede",
      keywords: [
        "dove",
        "sede",
        "indirizzo",
        "ufficio",
        "venire",
        "trovarvi",
        "aci",
        "catania",
        "sicilia",
        "mappa",
      ],
      answer: address
        ? `La nostra sede è in ${address.street}, ${address.city}. Puoi passare su appuntamento: scrivici prima, così ci facciamo trovare.`
        : "Lavoriamo da remoto in tutta Italia.",
      links: address
        ? [
            { label: "Vedi la mappa", href: "/contatti/#sede" },
            {
              label: "Indicazioni",
              href: `https://www.google.com/maps/dir/?api=1&destination=${address.lat},${address.lon}`,
            },
          ]
        : [],
    },
    {
      id: "privati",
      keywords: [
        "privat",
        "portfolio",
        "matrimon",
        "evento",
        "festa",
        "personale",
        "associazion",
      ],
      answer:
        "Per i privati facciamo siti personali e portfolio, pagine per eventi come matrimoni e feste, e piccole app per le cose di ogni giorno.",
      links: [{ label: "Pagina Privati", href: "/prodotti/privati/" }],
    },
    {
      id: "aziende",
      keywords: [
        "aziend",
        "impresa",
        "attivita",
        "negozio",
        "studio",
        "professionist",
        "gestional",
        "clienti",
        "ordini",
        "prenotazion",
        "integrazion",
      ],
      answer:
        "Per le aziende facciamo siti aziendali, gestionali e aree riservate per clienti e ordini, prenotazioni e collegamenti con gli strumenti che usate già. E restiamo a disposizione anche dopo il lancio.",
      links: [{ label: "Pagina Aziende", href: "/prodotti/aziende/" }],
    },
    {
      id: "speciali",
      keywords: [
        "prototip",
        "idea",
        "startup",
        "collabora",
        "agenzia",
        "lancio",
        "campagna",
        "speciale",
        "riservatezza",
        "nda",
      ],
      answer:
        "Ci piacciono i progetti fuori dagli schemi: prototipi da provare, pagine per lanci e campagne, collaborazioni con studi e agenzie. Anche se l'idea è ancora confusa, la mettiamo in ordine insieme.",
      links: [
        { label: "Progetti speciali", href: "/prodotti/progetti-speciali/" },
      ],
    },
    {
      id: "assistenza",
      keywords: [
        "assistenza",
        "manutenzion",
        "aggiorna",
        "modific",
        "dopo il lancio",
        "supporto",
      ],
      answer:
        "Sì, seguiamo i progetti anche dopo il lancio: aggiornamenti, modifiche e nuove funzioni, con un accordo chiaro su tempi e costi.",
      links: [{ label: "Parliamone", href: "/contatti/" }],
    },
    {
      id: "dominio",
      keywords: ["dominio", "hosting", "indirizzo web", "online", "pubblica"],
      answer:
        "Ti aiutiamo a scegliere e collegare il dominio, così il sito ha un indirizzo tutto tuo, e ci occupiamo noi di metterlo online.",
    },
    {
      id: "mobile",
      keywords: ["telefono", "cellulare", "mobile", "smartphone", "tablet"],
      answer:
        "Ogni pagina nasce pensando prima al telefono, poi a tablet e computer.",
    },
    {
      id: "chi",
      keywords: ["chi siete", "chi sei", "xrora", "team", "storia", "siete"],
      answer:
        "XRORA Digital Solutions sviluppa siti e interfacce web chiari, veloci e accessibili. Oggi il web è la nostra attività, domani vogliamo crescere verso il software.",
      links: [{ label: "Chi siamo", href: "/chi-siamo/" }],
    },
    {
      id: "servizi",
      keywords: [
        "cosa fate",
        "servizi",
        "offrite",
        "sito",
        "siti",
        "app",
        "applicazion",
        "web",
        "sviluppo",
        "lavor",
      ],
      answer:
        "Progettiamo e sviluppiamo siti web e applicazioni. Lavoriamo su tre aree: Privati, Aziende e Progetti speciali. Quale ti interessa?",
      links: [
        { label: "Privati", href: "/prodotti/privati/" },
        { label: "Aziende", href: "/prodotti/aziende/" },
        { label: "Progetti speciali", href: "/prodotti/progetti-speciali/" },
      ],
    },
    {
      id: "blog",
      keywords: ["blog", "articol", "novita", "news"],
      answer: "Nel blog raccontiamo idee e progetti.",
      links: [{ label: "Apri il blog", href: "/blog/" }],
    },
    {
      id: "ciao",
      keywords: ["ciao", "salve", "buongiorno", "buonasera", "hey", "ehi"],
      answer:
        "Ciao! Chiedimi pure: servizi, costi, tempi, dove siamo o come parlare con il team.",
    },
  ] satisfies BotIntent[],
  humanLinks,
} as const;
