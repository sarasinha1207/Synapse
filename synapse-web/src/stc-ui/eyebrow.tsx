import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The STC signature: a small tinted pill above a heading. On a pale-brand background (a "tint" Section, or the
 * hero) a tinted pill would vanish, so it turns white with a brand-line border; pass `onTint` where there is no Section.
 */
export function Eyebrow({ className, onTint, ...props }: ComponentProps<"span"> & { onTint?: boolean }) {
  return (
    <span
      className={cn(
        "stc-label inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-label font-semibold text-brand",
        "group-data-[tone=tint]/section:bg-white group-data-[tone=tint]/section:ring-1 group-data-[tone=tint]/section:ring-brand-line",
        onTint && "bg-white ring-1 ring-brand-line",
        className,
      )}
      {...props}
    />
  );
}
