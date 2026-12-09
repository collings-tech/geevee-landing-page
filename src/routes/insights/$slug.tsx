import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { formatInsightDate, insightUrl } from "@/lib/insights";
import { fetchInsight, fetchInsights } from "@/lib/insights.server";
import { addHeadingIds, extractFaq, readingTimeMinutes } from "@/lib/insights-format";
import { InsightsShell, WaitlistLink } from "@/components/InsightsShell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import insightsCss from "./insights.css?url";

export const Route = createFileRoute("/insights/$slug")({
  loader: async ({ params }) => {
    const post = await fetchInsight({ data: params.slug });
    if (!post) throw notFound();
    const all = await fetchInsights();
    const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);
    return { post, related };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return {};
    const url = insightUrl(p.slug);
    return {
      meta: [
        { title: `${p.title} | GeeVee` },
        { name: "description", content: p.metaDescription },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "article:published_time", content: p.date },
        { name: "twitter:card", content: p.image ? "summary_large_image" : "summary" },
        { name: "twitter:title", content: p.title },
        { name: "twitter:description", content: p.metaDescription },
        ...(p.image
          ? [
              { property: "og:image", content: p.image },
              { name: "twitter:image", content: p.image },
            ]
          : []),
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "stylesheet", href: insightsCss },
      ],
    };
  },
  component: InsightPage,
});

function InsightPage() {
  const { post: p, related } = Route.useLoaderData();
  const minutes = readingTimeMinutes(p.html);
  // Article HTML comes only from the token-authenticated Collings publish API.
  const { html, toc } = addHeadingIds(p.html);
  const faq = extractFaq(p.jsonLd);

  return (
    <InsightsShell>
      {p.jsonLd ? (
        <script
          type="application/ld+json"
          // Escape "<" so article text can never close the script element.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(p.jsonLd).replace(/</g, "\\u003c") }}
        />
      ) : null}

      <main>
        <header className="bg-hero-glow border-b border-border/70 px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
          <div className="mx-auto max-w-3xl">
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-primary/80"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All insights
            </Link>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-5xl">
              {p.title}
            </h1>
            <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
              <time dateTime={p.date}>{formatInsightDate(p.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
              {p.author ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{p.author}</span>
                </>
              ) : null}
            </p>
          </div>
          {p.image ? (
            <div className="mx-auto mt-10 max-w-4xl">
              <img
                src={p.image}
                alt={p.imageAlt || ""}
                className="aspect-video w-full rounded-2xl border border-border object-cover shadow-stage"
                loading="eager"
              />
            </div>
          ) : null}
        </header>

        <div className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-3xl">
            {toc.length >= 3 ? (
              <nav
                aria-label="On this page"
                className="mb-10 rounded-2xl border border-border bg-card p-5"
              >
                <p className="font-display text-sm font-bold">On this page</p>
                <ol className="mt-3 space-y-2 text-sm">
                  {toc.map((it) => (
                    <li key={it.id}>
                      <a
                        href={`#${it.id}`}
                        className="text-muted-foreground transition hover:text-primary"
                      >
                        {it.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <article className="insight-content" dangerouslySetInnerHTML={{ __html: html }} />

            {faq.length > 0 ? (
              <section className="mt-14" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="font-display text-2xl font-bold tracking-tight">
                  Frequently asked questions
                </h2>
                <Accordion type="single" collapsible className="mt-4">
                  {faq.map((f, i) => (
                    <AccordionItem key={f.q} value={`faq-${i}`}>
                      <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                      <AccordionContent className="leading-7 text-muted-foreground">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            ) : null}
          </div>
        </div>

        <section className="bg-teal-deep px-5 py-14 text-card sm:px-8 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              <span className="block">GeeVee works.</span>
              <span className="block text-aqua">You approve.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7">
              Your AI workforce built for real estate. The work is prepared. You stay in control.
            </p>
            <div className="mt-7">
              <WaitlistLink className="bg-aqua text-foreground hover:bg-aqua/90" />
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="related-heading">
            <div className="mx-auto max-w-6xl">
              <h2 id="related-heading" className="font-display text-2xl font-bold tracking-tight">
                More insights
              </h2>
              <ul className="mt-6 grid gap-5 md:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to="/insights/$slug"
                      params={{ slug: r.slug }}
                      className="block h-full rounded-2xl border border-border bg-card p-6 transition hover:border-primary/40 hover:shadow-stage"
                    >
                      <p className="text-sm text-muted-foreground">
                        <time dateTime={r.date}>{formatInsightDate(r.date)}</time>
                      </p>
                      <p className="mt-2 font-display text-lg font-bold leading-snug">{r.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </InsightsShell>
  );
}
