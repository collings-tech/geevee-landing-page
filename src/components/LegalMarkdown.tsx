import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );
}

/** Renders the small Markdown subset used by GEEVEE legal documents. */
export function LegalMarkdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        const lines = block.split("\n").map((l) => l.replace(/\s+$/, ""));
        const first = lines[0] ?? "";
        if (first.startsWith("# ")) {
          return (
            <h1 key={i} className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {first.slice(2)}
            </h1>
          );
        }
        if (first.startsWith("## ")) {
          return <h2 key={i} className="pt-6 font-display text-2xl font-bold tracking-tight">{first.slice(3)}</h2>;
        }
        if (first.startsWith("### ")) {
          return <h3 key={i} className="pt-2 font-display text-lg font-semibold text-foreground">{first.slice(4)}</h3>;
        }
        if (first === "---") return <hr key={i} className="border-border/70" />;
        if (lines.every((l) => /^[-*] /.test(l))) {
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-6 text-base leading-7 text-muted-foreground">
              {lines.map((l) => <li key={l}>{inline(l.slice(2))}</li>)}
            </ul>
          );
        }
        return (
          <p key={i} className="text-base leading-7 text-muted-foreground">
            {lines.map((l, j) => (
              <span key={j}>{j > 0 && <br />}{inline(l)}</span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
