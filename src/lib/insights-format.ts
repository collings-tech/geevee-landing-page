// Pure formatting helpers for the insight post: reading time, table-of-contents
// (with heading anchors injected into the HTML), and FAQ extraction from JSON-LD.
import type { JsonValue } from "./insights";

export function readingTimeMinutes(html: string): number {
  const text = String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = text ? text.split(" ").length : 0;
  return Math.max(1, Math.round(words / 200));
}

export interface TocItem {
  id: string;
  text: string;
}

function slugifyHeading(s: string): string {
  return s
    .replace(/<[^>]+>/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

// Injects an `id` onto every <h2> (if missing) and returns the rewritten HTML +
// the table of contents. Anchor links in the ToC scroll to these ids.
export function addHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = String(html || "").replace(
    /<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi,
    (_m, attrs: string | undefined, inner: string) => {
      const text = String(inner)
        .replace(/<[^>]+>/g, "")
        .trim();
      let id = slugifyHeading(text) || `section-${toc.length + 1}`;
      while (used.has(id)) id = `${id}-${toc.length + 1}`;
      used.add(id);
      toc.push({ id, text });
      const a = attrs || "";
      const withId = /\bid=/.test(a) ? a : `${a} id="${id}"`;
      return `<h2${withId}>${inner}</h2>`;
    },
  );
  return { html: out, toc };
}

export interface FaqItem {
  q: string;
  a: string;
}

function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === "object" ? (v as Record<string, unknown>) : null;
}

// Extracts Q/A pairs from schema.org FAQPage JSON-LD. Accepts the FAQPage node
// directly, a plain array of nodes, or a { "@graph": [...] } (so a post can carry
// both Article and FAQPage). Returns [] when there's no FAQ.
export function extractFaq(jsonLd: JsonValue | undefined): FaqItem[] {
  const root = asRecord(jsonLd);
  const nodes: unknown[] = Array.isArray(jsonLd)
    ? jsonLd
    : root && Array.isArray(root["@graph"])
      ? root["@graph"]
      : root
        ? [root]
        : [];
  const faq = nodes
    .map(asRecord)
    .find((n) => n && n["@type"] === "FAQPage" && Array.isArray(n["mainEntity"]));
  if (!faq || !Array.isArray(faq["mainEntity"])) return [];
  const out: FaqItem[] = [];
  for (const entry of faq["mainEntity"]) {
    const q = asRecord(entry);
    const ans = q ? asRecord(q["acceptedAnswer"]) : null;
    if (q && q["name"] && ans && ans["text"])
      out.push({ q: String(q["name"]), a: String(ans["text"]) });
  }
  return out;
}
