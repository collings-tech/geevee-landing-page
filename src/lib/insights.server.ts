// Server functions the /insights routes load from. createServerFn runs the
// handler only on the server (directly during SSR, via RPC on client
// navigation), so the MongoDB driver never reaches the browser.
// Empty/null on misconfiguration or error, so the routes degrade gracefully
// (index shows "no articles yet"; detail 404s).
import { createServerFn } from "@tanstack/react-start";
import type { Insight } from "./insights";

export const fetchInsights = createServerFn({ method: "GET" }).handler(
  async (): Promise<Insight[]> => {
    const store = await import("./server/insights-store");
    if (!store.isDbConfigured()) return [];
    try {
      return await store.listInsightsFromDb();
    } catch (err) {
      console.error("[insights] list failed", err);
      return [];
    }
  },
);

export const fetchInsight = createServerFn({ method: "GET" })
  .inputValidator((slug: unknown) => String(slug))
  .handler(async ({ data: slug }): Promise<Insight | null> => {
    const store = await import("./server/insights-store");
    if (!store.isDbConfigured()) return null;
    try {
      return await store.getInsightFromDb(slug);
    } catch (err) {
      console.error("[insights] get failed", err);
      return null;
    }
  });
