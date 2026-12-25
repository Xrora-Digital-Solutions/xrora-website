import { getCollection } from "astro:content";
import { withBase } from "@/lib/url";

export async function getArticles() {
  const articles = await getCollection("blog");
  return articles
    .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id))
    .map((entry) => ({
      ...entry.data,
      entry,
      url: withBase(`/blog/${entry.id}/`),
      minutes: Math.max(
        1,
        Math.ceil((entry.body ?? "").trim().split(/\s+/).length / 200),
      ),
    }));
}
