// GET /sitemap.xml — static pages plus every published insight, read from the
// same store the /insights routes render from so the two can't drift.
import { SITE_ORIGIN } from "../insights";

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function handleSitemapApi(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== "/sitemap.xml" || request.method !== "GET") return null;

  const store = await import("./insights-store");
  let insights: Array<{ slug: string; date: string }> = [];
  if (store.isDbConfigured()) {
    try {
      insights = await store.listInsightsFromDb();
    } catch (err) {
      console.error("[sitemap] insights list failed", err);
    }
  }

  const urls: Array<{ loc: string; lastmod?: string | undefined }> = [
    { loc: `${SITE_ORIGIN}/` },
    { loc: `${SITE_ORIGIN}/insights`, lastmod: insights[0]?.date },
    { loc: `${SITE_ORIGIN}/privacy` },
    { loc: `${SITE_ORIGIN}/terms` },
    ...insights.map((i) => ({ loc: `${SITE_ORIGIN}/insights/${i.slug}`, lastmod: i.date })),
  ];

  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n${u.lastmod ? `    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n` : ""}  </url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, {
    status: 200,
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
