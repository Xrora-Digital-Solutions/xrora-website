import { getCollection, type CollectionEntry } from "astro:content";
import { MARKET_AREAS } from "@/data/pages";

type Product = CollectionEntry<"products">;

/** Last part of the file path, used as the product's URL slug. */
export function productSlug(product: Product): string {
  return product.id.split("/").pop() ?? product.id;
}

export function areaSlug(product: Product): string {
  return (
    MARKET_AREAS.find((area) => area.category === product.data.category)
      ?.slug ?? "progetti-speciali"
  );
}

export function productUrl(product: Product): string {
  return `/prodotti/${areaSlug(product)}/${productSlug(product)}/`;
}

/** Published products (not archived), sorted by `order` then title. */
export async function getProducts(): Promise<Product[]> {
  const all = await getCollection(
    "products",
    ({ data }) => data.status !== "archived",
  );
  return all.sort(
    (a, b) =>
      a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}
