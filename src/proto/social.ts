import type { SocialName } from "./SocialIcon.astro";

/** Sceglie l'icona giusta dall'indirizzo del link. */
export function iconFor(href: string): SocialName {
  if (href.startsWith("mailto:")) return "mail";
  if (href.includes("wa.me") || href.includes("whatsapp")) return "whatsapp";
  if (href.includes("instagram")) return "instagram";
  if (href.includes("facebook")) return "facebook";
  if (href.includes("linkedin")) return "linkedin";
  return "link";
}
