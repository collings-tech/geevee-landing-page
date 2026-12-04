import { ArrowRight, CheckCircle2 } from "lucide-react";
import logo from "@/assets/geevee_logo.jpg.asset.json";

const preparedTasks = [
  { count: 14, title: "Buyer enquiry responses" },
  { count: 8, title: "CMA reports" },
  { count: 12, title: "Weekly vendor reports" },
  { count: 2, title: "Listing documents" },
  { count: 1, title: "Unsigned authority reminder" },
];

export function MorningBriefingPreview() {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-stage sm:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-4">
        <div className="flex items-center gap-2.5">
          <img src={logo.url} alt="" className="h-7 w-7 rounded-lg" />
          <span className="font-display text-sm font-extrabold text-foreground">GeeVee</span>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          Illustrative product preview
        </span>
      </div>

      <div className="mt-5">
        <h3 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Good morning.
        </h3>
        <p className="mt-1.5 text-sm font-medium text-muted-foreground sm:text-base">
          I’ve prepared 37 tasks for your approval today.
        </p>
      </div>

      <ul className="mt-5 space-y-2.5">
        {preparedTasks.map((task) => (
          <li
            key={task.title}
            className="flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-background/70 px-4 py-3"
          >
            <div className="flex items-center gap-3.5">
              <span className="font-display w-9 shrink-0 text-2xl font-extrabold tabular-nums text-primary">
                {task.count}
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground sm:text-base">{task.title}</p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Ready for review
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-3 pt-1">
        <a
          href="#apply"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-deep px-4 py-3 text-sm font-semibold text-card transition hover:bg-teal-deep/90"
        >
          Review prepared tasks
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}