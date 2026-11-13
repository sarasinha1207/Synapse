import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The STC signature: a small pill above a heading. A faint white glass pill with light-blue text, made for the dark
 * page background.
 */
export function Eyebrow({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "stc-label inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-label font-semibold text-brand-on-dark ring-1 ring-white/15",
        className,
      )}
      {...props}
    />
  );
}
