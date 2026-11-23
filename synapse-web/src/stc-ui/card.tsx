import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends ComponentProps<"div"> {
  /** Lift and highlight on hover. Turn off for static boxes (a form, a fact list) so they don't look clickable. */
  interactive?: boolean;
}

export function Card({ className, interactive = true, ...props }: CardProps) {
  return (
    <div
      className={cn(
        // A dark card: solid --surface blue (a little lighter than the page), faint white border, light text.
        "grid content-start gap-3 rounded-stc-lg border border-white/10 bg-surface p-5 text-on-dark-muted shadow-stc-sm",
        interactive && [
          "transition-[transform,box-shadow,border-color] duration-200",
          "hover:-translate-y-[3px] hover:border-brand-on-dark/40 hover:shadow-brand-glow",
          "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        ],
        className,
      )}
      {...props}
    />
  );
}

export function CardIcon({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("grid size-11 place-items-center rounded-xl bg-brand/25 text-brand-on-dark ring-1 ring-white/10", className)}
      {...props}
    />
  );
}
