// Insights content types + helpers.
//
// Articles are written and published by the Collings AI SEO system, which
// POSTs them to /api/insights (src/lib/server/insights-api.ts). They are stored
// in MongoDB (src/lib/server/insights-store.ts) and rendered by src/routes/insights/*.
// This module holds only the shared type and URL helpers.

// Canonical origin — used for <link rel="canonical">, og:url and the sitemap.
export const SITE_ORIGIN = "https://www.geevee.app";

// A JSON-serializable value — required so these types can cross the
// createServerFn boundary (TanStack rejects `unknown`).
export type JsonValue =
  string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export interface Insight {
  /** URL segment: /insights/<slug> */
  slug: string;
  title: string;
  /** <meta name="description"> + og/twitter description */
  metaDescription: string;
  /** Short teaser for the index listing */
  excerpt?: string | undefined;
  /** Full article body as HTML */
  html: string;
  /** Optional hero image URL (served by /api/media/<id>) */
  image?: string | undefined;
  imageAlt?: string | undefined;
  /** schema.org JSON-LD (Article, or @graph of Article + FAQPage) */
  jsonLd?: JsonValue | undefined;
  /** ISO date (YYYY-MM-DD) — ordering + article:published_time */
  date: string;
  author?: string | undefined;
}

export function insightUrl(slug: string): string {
  return `${SITE_ORIGIN}/insights/${slug}`;
}

export function formatInsightDate(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-AU", { year: "numeric", month: "long", day: "numeric" });
}
