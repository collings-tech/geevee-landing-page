const opportunities = [
  {
    title: "Potential seller opportunities",
    detail: "Identified from property and CRM activity",
    count: 7,
  },
  {
    title: "New buyer and property matches",
    detail: "Matched against existing property stock",
    count: 12,
  },
  {
    title: "Buyers ready to re-engage",
    detail: "Follow ups prepared for review",
    count: 5,
  },
  {
    title: "Appraisal opportunities",
    detail: "Identified from previous conversations",
    count: 3,
  },
];

export function OpportunityIntelligencePreview() {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-stage sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-4">
        <h3 className="font-display text-base font-extrabold text-foreground sm:text-lg">
          GeeVee opportunity intelligence
        </h3>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          Illustrative opportunities
        </span>
      </div>

      <ul className="mt-5 space-y-3">
        {opportunities.map((item) => (
          <li
            key={item.title}
            className="flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-background/70 px-4 py-3.5"
          >
            <div>
              <p className="text-sm font-semibold text-foreground sm:text-base">{item.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{item.detail}</p>
            </div>
            <span className="font-display shrink-0 text-3xl font-extrabold tabular-nums text-primary sm:text-4xl">
              {item.count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}