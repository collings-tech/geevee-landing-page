import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRIVACY_POLICY_META, PRIVACY_POLICY_SECTIONS } from "@/lib/privacy-policy";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy | GEEVEE™" },
    { name: "description", content: "GEEVEE™ Privacy Policy operated by Collings Media Pty Ltd as trustee for the Collings Media Unit Trust (ABN 88 300 448 325)." },
    { property: "og:title", content: "Privacy Policy | GEEVEE™" },
    { property: "og:description", content: "How GEEVEE™ collects, holds, uses, discloses and protects personal information." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <main className="min-h-screen bg-background px-5 py-12 text-foreground sm:px-8 sm:py-16">
      <article className="mx-auto max-w-3xl">
        <Button asChild variant="ghost" className="-ml-3">
          <Link to="/">
            <ArrowLeft aria-hidden="true" />
            Back to GeeVee
          </Link>
        </Button>

        <header className="mt-10 border-b border-border/70 pb-8">
          <p className="font-display text-lg font-extrabold text-primary">GEEVEE™</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {PRIVACY_POLICY_META.title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Effective Date: {PRIVACY_POLICY_META.effectiveDate} · Version: {PRIVACY_POLICY_META.version}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {PRIVACY_POLICY_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4">
              <h2 className="font-display text-2xl font-bold tracking-tight">
                {section.number}. {section.title}
              </h2>
              {section.blocks.map((block, index) => (
                <div key={block.subheading ?? index} className="space-y-3">
                  {block.subheading && (
                    <h3 className="pt-2 font-display text-lg font-semibold text-foreground">
                      {block.subheading}
                    </h3>
                  )}
                  {block.paragraphs?.map((text) => (
                    <p key={text} className="text-base leading-7 text-muted-foreground">
                      {text}
                    </p>
                  ))}
                  {block.bullets && (
                    <ul className="list-disc space-y-1.5 pl-6 text-base leading-7 text-muted-foreground">
                      {block.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {block.closingParagraphs?.map((text) => (
                    <p key={text} className="text-base leading-7 text-muted-foreground">
                      {text}
                    </p>
                  ))}
                </div>
              ))}

              {section.id === "cookies-and-analytics" && (
                <div className="space-y-3 border-t border-border/70 pt-4">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Website Hosting, Analytics and Site Tools
                  </h3>
                  <p className="text-base leading-7 text-muted-foreground">
                    Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.
                  </p>
                  <p className="text-base leading-7 text-muted-foreground">
                    We use Lovable&apos;s visitor analytics on this site. Lovable&apos;s analytics uses no cookies, stores nothing on the visitor&apos;s device, doesn&apos;t keep IP addresses and doesn&apos;t identify visitors. Lovable collects this data for us.{" "}
                    <a
                      href="https://lovable.dev/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline underline-offset-4"
                    >
                      Lovable&apos;s privacy policy
                    </a>{" "}
                    explains how it handles it.
                  </p>
                  <p className="text-base leading-7 text-muted-foreground">
                    On this site, Lovable&apos;s analytics records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors and clicks. Detailed data is kept for 90 days and daily summaries for a year.
                  </p>
                  <p className="text-base leading-7 text-muted-foreground">
                    We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn&apos;t identify you.
                  </p>
                  <p className="text-base leading-7 text-muted-foreground">
                    This website also loads web fonts from Google Fonts (fonts.googleapis.com), which receives your browser&apos;s standard request details (such as IP address and browser user agent) to serve the font files. When you submit the waiting list form, your name, email address, phone number and agency name are stored in our database hosted on Lovable Cloud so GEEVEE can manage early-access registrations and respond to enquiries.
                  </p>
                </div>
              )}
            </section>
          ))}

          <section id="contact-us" className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight">22. Contact Us</h2>
            <p className="text-base leading-7 text-muted-foreground">
              For privacy enquiries, complaints, access requests or questions regarding the handling of personal information, please contact:
            </p>
            <address className="space-y-1 not-italic text-base leading-7 text-muted-foreground">
              <p className="font-semibold text-foreground">GEEVEE™ – Privacy Officer</p>
              <p>Collings Media Pty Ltd as trustee for the Collings Media Unit Trust</p>
              <p>ABN: 88 300 448 325</p>
              <p className="pt-2 font-semibold text-foreground">Address:</p>
              <p>230 Waterdale Road</p>
              <p>Ivanhoe, VIC 3079</p>
              <p>Australia</p>
              <p className="pt-2">
                Email:{" "}
                <a href="mailto:hello@geevee.com" className="text-primary underline underline-offset-4">
                  hello@geevee.com
                </a>
              </p>
            </address>
          </section>
        </div>

        <footer className="mt-14 space-y-2 border-t border-border/70 pt-8 text-sm leading-6 text-muted-foreground">
          <p>© 2026 GEEVEE™. All rights reserved.</p>
          <p>Operated by {PRIVACY_POLICY_META.operator}.</p>
        </footer>
      </article>
    </main>
  );
}
