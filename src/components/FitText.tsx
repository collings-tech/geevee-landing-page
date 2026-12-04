import type { ElementType, ReactNode } from "react";
import { useFitOneLine } from "@/hooks/use-fit-one-line";
import { cn } from "@/lib/utils";

type FitTextProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** Smallest size, as a fraction of the CSS size, it may shrink to before wrapping instead. */
  minScale?: number;
};

/** A heading or line that shrinks slightly to stay on one line rather than drop its last word. */
export function FitText({ as: Tag = "h2", className, children, minScale }: FitTextProps) {
  const ref = useFitOneLine<HTMLElement>(minScale, children);
  return (
    <Tag ref={ref} className={cn("text-balance", className)}>
      {children}
    </Tag>
  );
}
