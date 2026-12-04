import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EarlyAccessCTA({ className = "" }: { className?: string }) {
  return (
    <Button asChild className={`h-auto whitespace-normal rounded-xl bg-primary px-6 py-3.5 text-center font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90 ${className}`}>
      <a href="#apply">Join the waitlist<ArrowRight aria-hidden="true" /></a>
    </Button>
  );
}
