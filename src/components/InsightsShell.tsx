import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/geevee_logo.jpg.asset.json";
import { Button } from "@/components/ui/button";

// Header + footer for the /insights pages, matching the landing page chrome.
// The waitlist lives on the home page, so CTAs link to /#apply rather than
// the in-page #apply anchor EarlyAccessCTA uses.
export function WaitlistLink({ className = "" }: { className?: string }) {
  return (
    <Button
      asChild
      className={`h-auto whitespace-normal rounded-xl bg-primary px-6 py-3.5 text-center font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90 ${className}`}
    >
      <Link to="/" hash="apply">
        Join the waitlist
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function InsightsShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-card/85 backdrop-blur-md">
        <nav
          className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-5 py-2 sm:px-8"
          aria-label="Main navigation"
        >
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="GeeVee home">
            <img src={logo.url} alt="" className="h-8 w-8 rounded-lg shadow-xs" />
            <span className="font-display text-lg font-extrabold">GeeVee</span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <Link to="/" hash="workflows" className="transition hover:text-foreground">
              How it works
            </Link>
            <Link to="/insights" className="text-foreground transition hover:text-foreground">
              Insights
            </Link>
          </div>
          <WaitlistLink className="px-3 py-2 text-xs sm:px-5 sm:text-sm" />
        </nav>
      </header>

      {children}

      <footer className="border-t border-border/70 bg-background px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-start sm:text-left">
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="GeeVee home">
              <img src={logo.url} alt="" className="h-8 w-8 rounded-lg" />
              <span className="font-display text-lg font-extrabold">GeeVee</span>
            </Link>
            <p className="text-sm text-muted-foreground">© 2026 GEEVEE™. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <Link to="/insights" className="hover:text-primary">
              Insights
            </Link>
            <span aria-hidden="true">|</span>
            <Link to="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link to="/terms" className="hover:text-primary">
              Terms of Use
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
