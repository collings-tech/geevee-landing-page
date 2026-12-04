import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LegalMarkdown } from "@/components/LegalMarkdown";
import { TERMS_OF_USE_MARKDOWN } from "@/lib/terms-of-use";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Website Terms of Use | GEEVEE™" },
    { name: "description", content: "GEEVEE™ Website Terms of Use operated by Collings Media Pty Ltd as trustee for the Collings Media Unit Trust (ABN 88 300 448 325)." },
    { property: "og:title", content: "Website Terms of Use | GEEVEE™" },
    { property: "og:description", content: "The terms that govern access to and use of the GEEVEE™ website." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TermsPage,
});

function TermsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <main className="min-h-screen bg-background px-5 py-12 text-foreground sm:px-8 sm:py-16">
      <article className="mx-auto max-w-3xl">
        <Button asChild variant="ghost" className="-ml-3 mb-10">
          <Link to="/">
            <ArrowLeft aria-hidden="true" />
            Back to GeeVee
          </Link>
        </Button>
        <LegalMarkdown source={TERMS_OF_USE_MARKDOWN} />
      </article>
    </main>
  );
}
