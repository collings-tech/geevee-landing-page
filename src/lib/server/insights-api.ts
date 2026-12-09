// Server-only publish API for the Collings AI SEO system. Invoked from the top
// of src/server.ts before SSR; returns null for anything that isn't ours so the
// request falls through to normal page rendering.
//
// Contract (matches Collings-AI backend/src/seo-bot/apiPublisher.js):
//   GET    /api/insights                 health check (no secrets, no auth)
//   POST   /api/insights                 Bearer token  { slug, title, metaDescription,
//                                        excerpt?, html, image?, imageAlt?, jsonLd?, date, author? }
//                                        -> upsert by slug -> 200 { ok, slug, url }
//   DELETE /api/insights/<slug>          Bearer token  -> 204 (also when it never existed)
//   POST   /api/insights-image           Bearer token  { contentType, dataBase64 } -> 200 { ok, url }
//   GET    /api/media/<id>               public: the stored hero image
//
// The shared token is the COLLINGS_PUBLISH_TOKEN env var on the hosting
// (Vercel). The same value is entered as the API token on the GeeVee site in
// the Collings dashboard.
import { SITE_ORIGIN, type Insight, type JsonValue } from "../insights";

const TOKEN_ENV = "COLLINGS_PUBLISH_TOKEN";
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,119}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
// Vercel caps a function request body at 4.5 MB; base64 adds a third.
const MAX_IMAGE_BYTES = 3_300_000;

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

// Constant-time comparison, so response timing doesn't leak the token.
function safeEqual(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diff = ea.length ^ eb.length;
  for (let i = 0; i < ea.length; i++) diff |= (ea[i] ?? 0) ^ (eb[i % (eb.length || 1)] ?? 0);
  return diff === 0;
}

function authorized(request: Request): boolean {
  const token = process.env[TOKEN_ENV];
  if (!token) return false;
  return safeEqual(request.headers.get("authorization") || "", `Bearer ${token}`);
}

interface PublishBody {
  slug?: unknown;
  title?: unknown;
  metaDescription?: unknown;
  excerpt?: unknown;
  html?: unknown;
  image?: unknown;
  imageAlt?: unknown;
  jsonLd?: unknown;
  date?: unknown;
  author?: unknown;
}

const str = (v: unknown): string => (v == null ? "" : String(v));
const optStr = (v: unknown): string | undefined => (v == null || v === "" ? undefined : String(v));

export async function handleInsightsApi(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;

  if (path === "/api/insights-image") {
    if (request.method !== "POST") return json(405, { error: "method_not_allowed" });
    if (!authorized(request)) return json(401, { error: "unauthorized" });
    let body: { contentType?: unknown; dataBase64?: unknown };
    try {
      body = await request.json();
    } catch {
      return json(400, { error: "invalid_json" });
    }
    const contentType = str(body?.contentType) || "image/png";
    const store = await import("./insights-store");
    if (!store.isSupportedImageType(contentType))
      return json(415, { error: "unsupported_image_type" });
    let bytes: Uint8Array;
    try {
      bytes = Uint8Array.from(atob(str(body?.dataBase64)), (c) => c.charCodeAt(0));
    } catch {
      return json(400, { error: "invalid_base64" });
    }
    if (bytes.length === 0) return json(400, { error: "missing_data" });
    if (bytes.length > MAX_IMAGE_BYTES) return json(413, { error: "image_too_large" });
    const id = await store.saveImage(bytes, contentType);
    return json(200, { ok: true, id, url: `${SITE_ORIGIN}/api/media/${id}` });
  }

  if (path.startsWith("/api/media/")) {
    if (request.method !== "GET") return json(405, { error: "method_not_allowed" });
    const { getImage } = await import("./insights-store");
    const img = await getImage(path.slice("/api/media/".length));
    if (!img) return json(404, { error: "not_found" });
    return new Response(new Blob([new Uint8Array(img.bytes)]), {
      status: 200,
      headers: {
        "content-type": img.contentType,
        "cache-control": "public, max-age=31536000, immutable",
        "x-content-type-options": "nosniff",
      },
    });
  }

  if (path.startsWith("/api/insights/")) {
    if (request.method !== "DELETE") return json(405, { error: "method_not_allowed" });
    if (!authorized(request)) return json(401, { error: "unauthorized" });
    const slug = decodeURIComponent(path.slice("/api/insights/".length));
    if (!slug) return json(400, { error: "missing_slug" });
    // A slug the publisher could never produce (e.g. Collings' connection
    // probe) can't exist, so there is nothing to delete.
    if (SLUG_RE.test(slug)) {
      const { deleteInsightFromDb } = await import("./insights-store");
      await deleteInsightFromDb(slug);
    }
    return new Response(null, { status: 204 });
  }

  if (path !== "/api/insights") return null;

  if (request.method === "GET") {
    // Booleans only — never the values.
    const { isDbConfigured } = await import("./insights-store");
    return json(200, {
      ok: true,
      runtimeEnv: { hasToken: !!process.env[TOKEN_ENV], hasDb: isDbConfigured() },
    });
  }

  if (request.method !== "POST") return json(405, { error: "method_not_allowed" });
  if (!authorized(request)) return json(401, { error: "unauthorized" });

  let body: PublishBody;
  try {
    body = (await request.json()) as PublishBody;
  } catch {
    return json(400, { error: "invalid_json" });
  }
  const slug = str(body?.slug);
  if (!slug || !body.title || !body.html) {
    return json(400, { error: "missing_fields", message: "slug, title and html are required" });
  }
  if (!SLUG_RE.test(slug)) return json(400, { error: "invalid_slug" });
  const date = str(body.date);

  const insight: Insight = {
    slug,
    title: str(body.title),
    metaDescription: str(body.metaDescription),
    excerpt: optStr(body.excerpt),
    html: str(body.html),
    image: optStr(body.image),
    imageAlt: optStr(body.imageAlt),
    jsonLd: (body.jsonLd ?? undefined) as JsonValue | undefined,
    date: DATE_RE.test(date) ? date : new Date().toISOString().slice(0, 10),
    author: optStr(body.author),
  };

  const { upsertInsight } = await import("./insights-store");
  await upsertInsight(insight);
  return json(200, { ok: true, slug, url: `${SITE_ORIGIN}/insights/${slug}` });
}
