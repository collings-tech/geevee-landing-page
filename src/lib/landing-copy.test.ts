import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { earlyAccessSchema } from "@/lib/early-access";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (rel: string) => readFileSync(path.join(root, rel), "utf8");

const landingFiles = [
  "src/routes/index.tsx",
  "src/routes/__root.tsx",
  "src/components/AgentSignupForm.tsx",
  "src/components/EarlyAccessCTA.tsx",
  "src/components/LandingFAQ.tsx",
  "src/components/MorningBriefingPreview.tsx",
  "src/components/OpportunityIntelligencePreview.tsx",
];

describe("landing page access wording", () => {
  it("never mentions a first-100 limit", () => {
    for (const file of landingFiles) {
      expect(read(file)).not.toMatch(/first 100|first-100|100 agents|Be one of the first/i);
    }
  });

  it("standardises the call to action to Join the waitlist", () => {
    expect(read("src/components/EarlyAccessCTA.tsx")).toContain("Join the waitlist");
    expect(read("src/components/AgentSignupForm.tsx")).toContain("Join the waitlist");
    for (const file of landingFiles) {
      expect(read(file)).not.toMatch(/waiting list/i);
    }
  });

  it("removes 'sales' from the main subtitle", () => {
    expect(read("src/routes/index.tsx")).toContain("Your AI-powered assistant built for real estate.");
    // The site description (meta) uses the founder-supplied "sales assistant" wording; on-page copy does not.
    for (const file of landingFiles) {
      expect(read(file)).not.toMatch(/>\s*Your AI-powered sales assistant/i);
    }
  });

  it("includes the five core sections plus system compatibility and founder story", () => {
    const page = read("src/routes/index.tsx");
    expect(page).toContain("Wake up to work already done.");
    expect(page).toContain("Your next deal could already be in your database.");
    expect(page).toContain("Stay in the conversation.");
    expect(page).toContain("Built to work with your business.");
    expect(page).toContain("Your business. Your data. Your control.");
    expect(page).toContain("Built from real estate experience.");
  });
});

describe("waitlist validation", () => {
  it("accepts a submission with required fields and optional phone blank", () => {
    const result = earlyAccessSchema.safeParse({
      name: "Alex Taylor",
      email: "alex@agency.com.au",
      phone: "",
      agency_name: "Harbour Realty",
      accepted_terms: true,
      marketing_consent: false,
    });
    expect(result.success).toBe(true);
  });

  it("rejects submissions without Terms acceptance", () => {
    const result = earlyAccessSchema.safeParse({
      name: "Alex Taylor",
      email: "alex@agency.com.au",
      phone: "",
      agency_name: "Harbour Realty",
      accepted_terms: false,
      marketing_consent: false,
    });
    expect(result.success).toBe(false);
  });
});
