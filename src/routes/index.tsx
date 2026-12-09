import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import logo from "@/assets/geevee_logo.jpg.asset.json";
import agentDemo from "@/assets/geevee-agent-demo.mp4.asset.json";
import connectedSystem from "@/assets/geevee-connected-system.jpg.asset.json";
import shareImage from "@/assets/geevee-share.jpg.asset.json";
import { MorningBriefingPreview } from "@/components/MorningBriefingPreview";
import { OpportunityIntelligencePreview } from "@/components/OpportunityIntelligencePreview";
import { WorkflowShowcase } from "@/components/WorkflowShowcase";
import { AgentSignupForm } from "@/components/AgentSignupForm";
import { EarlyAccessCTA } from "@/components/EarlyAccessCTA";
import { LandingFAQ } from "@/components/LandingFAQ";
import { FitText } from "@/components/FitText";

const description = "Your AI-powered sales assistant built for real estate. GeeVee works. You approve.";
const shareUrl = new URL(shareImage.url, "https://id-preview--59322ed5-e3c4-4294-8683-3bcab9d21ad8.lovable.app").href;

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "GeeVee | GeeVee works. You approve." },
    { name: "description", content: description },
    { property: "og:title", content: "GeeVee | GeeVee works. You approve." },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: shareUrl },
    { name: "twitter:image", content: shareUrl },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    void el.play().catch(() => {});
  }, []);

  return (
    <div className="mx-auto w-full max-w-72 overflow-hidden rounded-2xl border border-border bg-stage p-2 shadow-stage">
      <video
        ref={ref}
        src={agentDemo.url}
        className="aspect-[464/848] w-full rounded-xl bg-black object-cover"
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label="GeeVee product walkthrough"
      />
      <p className="px-2 pt-2 text-center text-xs text-muted-foreground">Illustrative product preview</p>
    </div>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-card/85 backdrop-blur-md">
        <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-5 py-2 sm:px-8" aria-label="Main navigation">
          <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="GeeVee home">
            <img src={logo.url} alt="" className="h-8 w-8 rounded-lg shadow-xs" />
            <span className="font-display text-lg font-extrabold">GeeVee</span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#workflows" className="transition hover:text-foreground">How it works</a>
            <a href="#trust" className="transition hover:text-foreground">Data &amp; trust</a>
            <a href="#apply" className="transition hover:text-foreground">Waitlist</a>
          </div>
          <EarlyAccessCTA className="px-3 py-2 text-xs sm:px-5 sm:text-sm" />
        </nav>
      </header>
      <main>
        <section id="hero" className="bg-card px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20">
          <div className="mx-auto max-w-6xl animate-rise">
            <h1 className="font-display text-5xl font-extrabold leading-[1.12] sm:text-7xl lg:text-8xl">
              <FitText as="span" className="block">GeeVee works.</FitText><FitText as="span" className="block text-primary">You approve.</FitText>
            </h1>
            <FitText as="p" minScale={0.78} className="mt-6 text-xl font-semibold leading-8 tracking-tight sm:text-2xl">Your AI workforce built for real estate.</FitText>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">GeeVee works proactively in the background, identifying opportunities, matching buyers to properties, preparing reports, managing follow-ups and turning your conversations into action.</p>
            <p className="mt-3 text-base font-semibold text-foreground sm:text-lg">The work is prepared. You stay in control.</p>
            <div className="mt-7"><EarlyAccessCTA /></div>
          </div>
        </section>

        <section id="start-my-day" className="border-t border-border/70 bg-surface/65 px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Done for you. Ready to approve.</p>
              <FitText className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">Wake up to work already done.</FitText>
              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">Your morning briefing isn’t another to-do list. GeeVee prepares buyer responses, CMA reports, weekly vendor updates and listing documents overnight so you start the day reviewing finished work, not starting from scratch.</p>
            </div>
            <MorningBriefingPreview />
          </div>
        </section>

        <section id="opportunities" className="border-t border-border/70 bg-card px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <OpportunityIntelligencePreview />
            </div>
            <div className="order-1 lg:order-2">
              <FitText className="font-display text-3xl font-extrabold sm:text-5xl">Your next deal could already be in your database.</FitText>
              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">GeeVee is designed to continuously analyse your database, property information and customer activity to uncover opportunities you might otherwise miss.</p>
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">From identifying potential sellers to matching buyers with properties, GeeVee helps you stay ahead of your next deal.</p>
              <p className="mt-4 text-base font-semibold text-foreground sm:text-lg">More opportunities. Less manual work.</p>
            </div>
          </div>
        </section>

        <section id="just-ask" className="border-t border-border/70 bg-surface/65 px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div>
              <FitText className="font-display text-3xl font-extrabold sm:text-5xl">Stay in the conversation.</FitText>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">On a buyer call or in a vendor meeting, focus on the people in front of you instead of typing notes or assigning tasks. GeeVee captures the details from your conversations and turns them into follow-ups, reports and paperwork ready for your approval.</p>
            </div>
            <DemoVideo />
          </div>
        </section>

        <WorkflowShowcase />

        <section id="systems" className="scroll-mt-20 border-t border-border/70 bg-card px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div className="overflow-hidden rounded-3xl border border-border bg-stage p-3 shadow-stage sm:p-4">
              <img src={connectedSystem.url} alt="GeeVee connecting property data, buyer intelligence, seller opportunities, automation, agent records, calls and messages" className="h-auto w-full rounded-2xl object-contain" />
              <p className="px-2 pt-2 text-center text-xs text-muted-foreground">Illustrative product preview. System integrations are in development.</p>
            </div>
            <div>
              <FitText className="font-display text-3xl font-extrabold sm:text-5xl">Built to work with your business.</FitText>
              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">GeeVee is being designed to work alongside your existing real estate systems, connecting your conversations, customer relationships, property intelligence and daily workflows.</p>
              <p className="mt-4 text-base font-semibold leading-7 text-foreground sm:text-lg">A smarter way to work, without having to rebuild your business around another piece of software.</p>
            </div>
          </div>
        </section>

        <section id="trust" className="scroll-mt-20 border-t border-border/70 bg-surface/65 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display whitespace-nowrap text-[clamp(0.95rem,4.2vw,3rem)] font-extrabold tracking-[-0.03em]">Your business. Your data. Your control.</h2>
            <div className="max-w-3xl">
              <p className="mt-5 text-base font-semibold leading-7 text-foreground sm:text-lg">Trust is fundamental to everything we’re building.</p>
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">GeeVee is being designed to protect the independence of every agency, with private customer databases, permission-controlled access and clear boundaries between businesses.</p>
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">Your confidential business information is not for the commercial benefit of another agency.</p>
            </div>
            <p className="mt-6">
              <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4 transition hover:text-primary/80">
                Learn more about our approach to data and privacy.
              </Link>
            </p>
          </div>
        </section>

        <section id="founder" className="border-t border-border/70 bg-card px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <FitText className="font-display text-3xl font-extrabold sm:text-5xl">Built from real estate experience.</FitText>
            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">GeeVee was founded by Christian Gravias, a real estate entrepreneur with 13 years of industry experience.</p>
            <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">Having experienced firsthand the challenges of prospecting, managing buyers, building relationships and running a real estate business, he set out to rethink how agents work.</p>
            <p className="mt-4 text-base font-semibold leading-7 text-foreground sm:text-lg">GeeVee is being built around the realities of real estate, not just the possibilities of artificial intelligence.</p>
            </div>
          </div>
        </section>

        <AgentSignupForm />
        <LandingFAQ />
        <section id="final-cta" className="bg-teal-deep px-5 py-16 text-card sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="font-display text-4xl font-extrabold leading-[1.15] sm:text-6xl"><span className="block">GeeVee works.</span><span className="block text-primary">You approve.</span></h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 sm:text-lg">The work is prepared. You stay in control.</p>
            <div className="mt-8"><EarlyAccessCTA /></div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border/70 bg-background px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-start sm:text-left">
          <div className="space-y-2">
            <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Back to top"><img src={logo.url} alt="" className="h-8 w-8 rounded-lg" /><span className="font-display text-lg font-extrabold">GeeVee</span></a>
            <p className="text-sm text-muted-foreground">© 2026 GEEVEE™. All rights reserved.</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground sm:items-end">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <Link to="/insights" className="hover:text-primary">Insights</Link>
              <span aria-hidden="true">|</span>
              <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link>
              <span aria-hidden="true">|</span>
              <Link to="/terms" className="hover:text-primary">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
