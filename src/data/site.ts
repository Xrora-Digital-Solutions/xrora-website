import type { IconName } from "@/data/pages";

export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly url: string;
  readonly locale: "it";
  readonly description: string;
}

export interface NavigationChild {
  readonly label: string;
  readonly href: string;
  readonly description: string;
  readonly icon: IconName;
}

export interface NavigationItem {
  readonly label: string;
  readonly href: string;
  /** Opens in a new tab (external site). */
  readonly external?: boolean;
  /** Voci del pannello a tendina (desktop) e del gruppo (mobile). */
  readonly children?: readonly NavigationChild[];
  /** Testo del link alla pagina intera, in fondo al pannello. */
  readonly overview?: string;
}

export interface ContactConfig {
  /**
   * Verified official contact email (e.g. "contatti@xrora.com").
   * Leave null until officially confirmed.
   */
  readonly email: string | null;
  /** Sede fisica, mostrata in Contatti e nel footer. */
  readonly address?: {
    readonly street: string;
    readonly city: string;
    readonly locality: string;
    readonly postalCode: string;
    readonly lat: number;
    readonly lon: number;
  };
  /** Verified official social profiles only. */
  readonly socialLinks: readonly {
    readonly label: string;
    readonly href: string;
  }[];
  /**
   * Optional form endpoint (e.g. a Formspree URL) that accepts POST requests.
   * When null the contact form falls back to the email, if configured.
   */
  readonly formEndpoint: string | null;
}

export interface LegalLink {
  readonly label: string;
  readonly href: string;
}

export const SITE: SiteConfig = {
  name: "XRORA Digital Solutions",
  shortName: "XRORA",
  url: "https://xrora.com",
  locale: "it",
  description:
    "XRORA realizza siti web, gestionali e campagne digitali per aziende e professionisti. Scopri i progetti del team di Aci Sant’Antonio, in provincia di Catania.",
};

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    label: "Prodotti",
    href: "/prodotti/",
    overview: "Tutti i prodotti",
    children: [
      {
        label: "Privati",
        href: "/prodotti/privati/",
        description: "Siti e strumenti per le persone",
        icon: "users",
      },
      {
        label: "Aziende",
        href: "/prodotti/aziende/",
        description: "Siti e gestionali per il lavoro",
        icon: "briefcase",
      },
      {
        label: "Progetti speciali",
        href: "/prodotti/progetti-speciali/",
        description: "Prototipi e collaborazioni",
        icon: "spark",
      },
    ],
  },
  {
    label: "Chi siamo",
    href: "/chi-siamo/",
    overview: "Tutto su XRORA",
    children: [
      {
        label: "Azienda",
        href: "/chi-siamo/#azienda",
        description: "Chi siamo e cosa facciamo",
        icon: "building",
      },
      {
        label: "Mission e Vision",
        href: "/chi-siamo/#mission-vision",
        description: "Dove vogliamo arrivare",
        icon: "compass",
      },
      {
        label: "Approccio",
        href: "/chi-siamo/#approccio",
        description: "Come lavoriamo ai progetti",
        icon: "layers",
      },
      {
        label: "Competenze",
        href: "/chi-siamo/#competenze",
        description: "I principi di ogni progetto",
        icon: "star",
      },
    ],
  },
  { label: "Blog", href: "/blog/" },
  { label: "Contatti", href: "/contatti/" },
  {
    label: "GitHub",
    href: "https://github.com/Xrora-Digital-Solutions",
    external: true,
  },
];

/**
 * Configuration point for verified contact channels.
 * Do not populate with unverified addresses or handles.
 */
export const CONTACT_CONFIG: ContactConfig = {
  email: "info@xrora.com",
  address: {
    street: "Via Alexander Fleming",
    locality: "Aci Sant'Antonio",
    postalCode: "95025",
    get city() {
      return `${this.postalCode} ${this.locality} (CT)`;
    },
    lat: 37.62154,
    lon: 15.13324,
  },
  socialLinks: [
    {
      label: "Instagram · @xroradigital",
      href: "https://www.instagram.com/xroradigital",
    },
    {
      label: "Facebook · XRORA Digital Solutions",
      href: "https://www.facebook.com/profile.php?id=61596976536185",
    },
    {
      label: "LinkedIn · XRORA Digital Solutions",
      href: "https://www.linkedin.com/company/xrora-digital-solutions/",
    },
    {
      label: "WhatsApp · +39 348 742 9068",
      href: "https://wa.me/393487429068",
    },
  ],
  formEndpoint: null,
};

/**
 * Verified legal links only (populated when legal pages/routes are approved).
 */
export const LEGAL_LINKS: readonly LegalLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
];
