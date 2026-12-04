import { EarlyAccessCTA } from "@/components/EarlyAccessCTA";
import { Button } from "@/components/ui/button";
import { FitText } from "@/components/FitText";
import { useState } from "react";
import voiceNote from "@/assets/geevee-voice-note.jpg.asset.json";
import sellerOpportunities from "@/assets/geevee-seller-opportunities.jpg.asset.json";
import smartConversations from "@/assets/geevee-smart-conversations.jpg.asset.json";
import voiceOffer from "@/assets/geevee-voice-offer.jpg.asset.json";
import openHome from "@/assets/geevee-open-home.jpg.asset.json";
import approvalPreview from "@/assets/geevee-approval-preview.jpg.asset.json";

const workflows = [
  {
    id: "voice",
    tab: "Calls & meetings",
    headline: "GeeVee listens, works and reports back.",
    copy: "GeeVee transcribes your calls and listens to your meetings, then updates records and prepares the next actions in the background. It tells you what it has done and brings you the items ready to approve.",
    image: voiceNote.url,
    alt: "GeeVee agent voice note transcribed into suggested record updates with Approve and Edit buttons",
  },
  {
    id: "sellers",
    tab: "Seller signals",
    headline: "GeeVee does the digging before you call.",
    copy: "While you’re with clients, GeeVee surfaces withdrawn listings, street-level buyer demand and overdue appraisals in the background. Your next calls are ranked and ready, with a reason to reach out.",
    image: sellerOpportunities.url,
    alt: "GeeVee seller opportunities list showing withdrawn listings, buyer demand and appraisal follow-ups",
  },
  {
    id: "conversations",
    tab: "Buyer matching",
    headline: "Have the conversation. Leave the matching to GeeVee.",
    copy: "GeeVee captures buyer preferences from your conversations, identifies matching properties and drafts the follow-up in the background. You don’t have to re-enter the details.",
    image: smartConversations.url,
    alt: "GeeVee buyer conversation capturing preferences, identifying matching properties and preparing follow-up",
  },
  {
    id: "offers",
    tab: "Offer write-ups",
    headline: "The offer is discussed. The write-up is ready.",
    copy: "GeeVee captures the price, deposit, settlement and conditions from the conversation and prepares the structured offer in the background. It lets you know when the write-up is ready. You just approve.",
    image: voiceOffer.url,
    alt: "GeeVee recording a spoken buyer offer with price, deposit, settlement days and finance terms",
  },
  {
    id: "open-homes",
    tab: "Open homes",
    headline: "The open home ends. GeeVee keeps working.",
    copy: "GeeVee turns inspection activity into follow-up drafts, vendor updates and tomorrow’s buyer calls in the background. It reports back with what’s done and brings the outgoing messages to you for approval.",
    image: openHome.url,
    alt: "GeeVee open home closed summary with drafted follow-up texts, vendor update and hot buyer call list",
  },
  {
    id: "approval",
    tab: "You approve",
    headline: "Nothing is sent without your approval.",
    copy: "You don’t assign the admin. GeeVee does it, tells you what’s ready and brings each text, email and document to you for approval. The work is prepared; you stay in control.",
    image: approvalPreview.url,
    alt: "GeeVee SMS reply preview waiting for agent tap to Approve and send or Edit",
  },
] as const;

export function WorkflowShowcase() {
  const [activeId, setActiveId] = useState<string>(workflows[0].id);
  const active = workflows.find((w) => w.id === activeId) ?? workflows[0];

  return (
    <section id="workflows" className="scroll-mt-20 border-t border-border/70 bg-surface/65 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <FitText className="font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl">
            See what GeeVee prepares across your day.
          </FitText>
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            From seller signals and buyer matching to offers and open home follow-ups, GeeVee prepares the next step in the background and brings it to you for approval.
          </p>
        </div>

        <div role="tablist" aria-label="GeeVee workflows" className="mt-8 flex flex-wrap gap-2">
          {workflows.map((item) => {
            const selected = item.id === active.id;
            return (
              <Button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={
                  selected
                    ? "rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-xs transition"
                    : "rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                }
              >
                {item.tab}
              </Button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="mt-7 grid items-center gap-8 rounded-3xl border border-border bg-card p-5 shadow-stage sm:p-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12 lg:p-10"
        >
          <div className="space-y-4">
            <FitText as="h3" className="font-display text-2xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
              {active.headline}
            </FitText>
            <p className="text-base leading-7 text-muted-foreground sm:text-lg">{active.copy}</p>
            <div className="pt-2">
              <EarlyAccessCTA />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-stage p-2 ring-1 ring-border/60 sm:p-3">
            <img
              key={active.id}
              src={active.image}
              alt={active.alt}
              className="animate-rise h-auto w-full rounded-xl object-contain"
            />
            <p className="px-2 pt-2 text-center text-xs text-muted-foreground">
              Illustrative product preview. Some features are in active development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}