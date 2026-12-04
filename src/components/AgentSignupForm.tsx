import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { AGENCY_SIZE_OPTIONS, ROLE_OPTIONS, earlyAccessSchema } from "@/lib/early-access";

const perks = [
  "Proactive seller and buyer opportunities surfaced from your database",
  "Buyer matches, reports and follow-ups prepared in the background",
  "Designed to work alongside your existing real estate systems",
  "Every outgoing message and document approved by you",
];

const inputClass =
  "mt-1.5 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:bg-card focus:ring-4 focus:ring-ring/20";

export function AgentSignupForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    agency_name: "",
    role: "",
    current_crm: "",
    agency_size: "",
    accepted_terms: false,
    marketing_consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const updateText =
    (key: "name" | "email" | "phone" | "agency_name" | "role" | "current_crm" | "agency_size") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
    };

  const updateCheck =
    (key: "accepted_terms" | "marketing_consent") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.checked }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
    };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = earlyAccessSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("early_access_signups").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      agency_name: parsed.data.agency_name,
      role: parsed.data.role,
      current_crm: parsed.data.current_crm || null,
      agency_size: parsed.data.agency_size || null,
      accepted_terms: parsed.data.accepted_terms,
      marketing_consent: parsed.data.marketing_consent,
    });
    if (error) {
      setStatus("error");
      return;
    }
    setStatus("done");
  }

  return (
    <section id="apply" className="scroll-mt-20 border-t border-border/70 bg-hero-glow px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display whitespace-nowrap text-[clamp(1.15rem,6.8vw,2.25rem)] font-extrabold tracking-[-0.03em] text-foreground">
            Join the waitlist.
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Be first to access GeeVee as we roll out to real estate agencies across Australia.
          </p>
        </div>

        <div className="mt-5 grid overflow-hidden rounded-3xl border border-border bg-card shadow-stage sm:mt-7 md:grid-cols-[0.92fr_1.08fr]">
          <div className="bg-panel-teal order-2 flex flex-col justify-between border-t border-border/70 p-6 sm:p-8 md:order-1 md:border-r md:border-t-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Early access
              </p>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                GeeVee works. You approve.
              </h3>
              <ul className="mt-7 space-y-3.5">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3 text-sm font-medium text-foreground sm:text-base">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2.5 border-t border-border/70 pt-5 text-xs leading-5 text-muted-foreground">
              <p className="font-semibold text-foreground">Privacy collection notice</p>
              <p>GEEVEE™ collects your personal information to manage waitlist registrations, respond to enquiries and communicate relevant product updates. Providing your information is voluntary, but we may be unable to register your interest without it.</p>
              <p>GEEVEE™ is operated by Collings Media Pty Ltd as trustee for the Collings Media Unit Trust (ABN 88 300 448 325).</p>
              <p>
                For information about how we handle your personal information and your privacy rights, please refer to our{" "}
                <Link to="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link> or contact{" "}
                <a href="mailto:hello@geevee.com" className="text-primary underline underline-offset-4">hello@geevee.com</a>.
              </p>
            </div>
          </div>

          <div className="order-1 p-5 sm:p-8 md:order-2">
            {status === "done" ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center py-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold sm:text-3xl">You’re on the waitlist</h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-muted-foreground">
                  Thanks {form.name.trim().split(" ")[0]}. You’re on the waitlist. We’ll be in touch as soon as
                  GeeVee is ready for you.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                <div>
                  <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                    Join the waitlist
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Leave your details and we’ll be in touch as access opens.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-sm font-semibold text-foreground">Full name *</label>
                    <input id="name" className={inputClass} placeholder="Your full name" autoComplete="name" value={form.name} onChange={updateText("name")} maxLength={100} required />
                    {errors["name"] && <p className="mt-1.5 text-sm text-destructive">{errors["name"]}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold text-foreground">Email *</label>
                    <input id="email" type="email" className={inputClass} placeholder="you@agency.com.au" autoComplete="email" value={form.email} onChange={updateText("email")} maxLength={255} required />
                    {errors["email"] && <p className="mt-1.5 text-sm text-destructive">{errors["email"]}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="text-sm font-semibold text-foreground">Phone <span className="font-normal text-muted-foreground">(optional)</span></label>
                    <input id="phone" type="tel" className={inputClass} placeholder="0400 000 000" autoComplete="tel" value={form.phone} onChange={updateText("phone")} maxLength={30} />
                    {errors["phone"] && <p className="mt-1.5 text-sm text-destructive">{errors["phone"]}</p>}
                  </div>
                  <div>
                    <label htmlFor="agency_name" className="text-sm font-semibold text-foreground">Agency name *</label>
                    <input id="agency_name" className={inputClass} placeholder="Your real estate agency" autoComplete="organization" value={form.agency_name} onChange={updateText("agency_name")} maxLength={150} required />
                    {errors["agency_name"] && <p className="mt-1.5 text-sm text-destructive">{errors["agency_name"]}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="role" className="text-sm font-semibold text-foreground">Your role *</label>
                  <select id="role" className={inputClass} value={form.role} onChange={updateText("role")} required>
                    <option value="">Select your role</option>
                    {ROLE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  {errors["role"] && <p className="mt-1.5 text-sm text-destructive">{errors["role"]}</p>}
                </div>

                <div className="grid items-end gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="current_crm" className="text-sm font-semibold text-foreground">Current CRM <span className="font-normal text-muted-foreground">(optional)</span></label>
                    <input id="current_crm" className={inputClass} placeholder="Your current CRM" value={form.current_crm} onChange={updateText("current_crm")} maxLength={100} />
                  </div>
                  <div>
                    <label htmlFor="agency_size" className="text-sm font-semibold text-foreground">Number of agents in your agency <span className="font-normal text-muted-foreground">(optional)</span></label>
                    <select id="agency_size" className={inputClass} value={form.agency_size} onChange={updateText("agency_size")}>
                      <option value="">Select agency size</option>
                      {AGENCY_SIZE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-5 text-foreground">
                    <input type="checkbox" checked={form.accepted_terms} onChange={updateCheck("accepted_terms")} className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-primary" />
                    <span>
                      I agree to the <Link to="/terms" className="font-medium text-primary underline underline-offset-4">Terms of Use</Link> and acknowledge the <Link to="/privacy" className="font-medium text-primary underline underline-offset-4">Privacy Policy</Link>. *
                    </span>
                  </label>
                  {errors["accepted_terms"] && <p className="text-sm text-destructive">{errors["accepted_terms"]}</p>}

                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-5 text-muted-foreground">
                    <input type="checkbox" checked={form.marketing_consent} onChange={updateCheck("marketing_consent")} className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-primary" />
                    <span>Send me GeeVee product updates, launch news and early-access invitations (optional).</span>
                  </label>
                </div>

                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-auto w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:bg-primary/90 disabled:translate-y-0 disabled:opacity-60"
                >
                  {status === "sending" ? "Submitting…" : "Join the waitlist"}
                  {status !== "sending" && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
                </Button>

                {status === "error" && (
                  <p className="text-sm text-destructive">Something went wrong with your signup. Please try again.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}