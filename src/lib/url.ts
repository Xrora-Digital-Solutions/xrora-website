/**
 * Adds the site base path (e.g. "/xrora-website") to an internal path.
 * External URLs and in-page anchors are returned unchanged.
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}

/** True when `href` points to the page currently rendered at `pathname`. */
export function isCurrent(href: string, pathname: string): boolean {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return false;
  const target = withBase(href).replace(/\/$/, "");
  const here = pathname.replace(/\/$/, "");
  return (
    here === target ||
    (target !== withBase("/").replace(/\/$/, "") &&
      here.startsWith(`${target}/`))
  );
}
