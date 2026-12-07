export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly url: string;
  readonly locale: "it";
  readonly description: string;
}

export interface NavigationItem {
  readonly label: string;
  readonly href: string;
  /** Opens in a new tab (external site). */
  readonly external?: boolean;
}

export interface ContactConfig {
  /**
   * Verified official contact email (e.g. "contatti@xrora.com").
   * Leave null until officially confirmed.
   */
  readonly email: string | null;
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
    "XRORA Digital Solutions è una realtà tecnologica focalizzata sullo sviluppo web moderno, orientata a prestazioni, accessibilità e qualità del codice.",
};

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: "Prodotti", href: "/prodotti/" },
  { label: "Chi siamo", href: "/chi-siamo/" },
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
  email: null,
  socialLinks: [],
  formEndpoint: null,
};

/**
 * Verified legal links only (populated when legal pages/routes are approved).
 */
export const LEGAL_LINKS: readonly LegalLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
];
