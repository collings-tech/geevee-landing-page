import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SITE_ORIGIN, formatInsightDate, type Insight } from "@/lib/insights";
import { fetchInsights } from "@/lib/insights.server";
import { InsightsShell } from "@/components/InsightsShell";

const description =
  "Practical insights for Australian real estate agents on prospecting, follow-ups, vendor updates and using AI to take admin off your plate.";

export const Route = createFileRoute("/insights/")({
  loader: () => fetchInsights(),
  head: () => ({
    meta: [
      { title: "Insights | GeeVee" },
      { name: "description", content: description },
      { property: "og:title", content: "Insights | GeeVee" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}/insights` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/insights` }],
  }),
  component: InsightsIndex,
});

function InsightsIndex() {
  const posts = Route.useLoaderData();

  return (
    <InsightsShell>
      <main>
        <section className="bg-hero-glow border-b border-border/70 px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="mx-auto max-w-3xl">
            <p className="font-display text-sm font-extrabold uppercase tracking-wide text-primary">
              Insights
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
              Work smarter in real estate.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Field notes on prospecting, buyer management, vendor communication and how AI can do
              the groundwork while you stay in control.
            </p>
          </div>
        </section>

        <section className="px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-3xl">
            {posts.length === 0 ? (
              <p className="text-muted-foreground">No articles published yet. Check back soon.</p>
            ) : (
              <ul className="divide-y divide-border/70">
                {posts.map((p: Insight) => (
                  <li key={p.slug} className="py-9 first:pt-0 last:pb-0">
                    <p className="text-sm text-muted-foreground">
                      <time dateTime={p.date}>{formatInsightDate(p.date)}</time>
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight">
                      <Link
                        to="/insights/$slug"
                        params={{ slug: p.slug }}
                        className="transition hover:text-primary"
                      >
                        {p.title}
                      </Link>
                    </h2>
                    {p.excerpt || p.metaDescription ? (
                      <p className="mt-3 leading-7 text-muted-foreground">
                        {p.excerpt || p.metaDescription}
                      </p>
                    ) : null}
                    <Link
                      to="/insights/$slug"
                      params={{ slug: p.slug }}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-primary/80"
                      aria-label={`Read ${p.title}`}
                    >
                      Read article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </InsightsShell>
  );
}
