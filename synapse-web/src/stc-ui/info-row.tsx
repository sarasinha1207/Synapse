import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InfoRowProps {
  icon: LucideIcon;
  label: string;
  /** Show only the icon and the value. The label is still read aloud by screen readers. */
  iconOnly?: boolean;
  /** Padding etc. for the row (it is the direct child of the <dl>, so put spacing here, not on a wrapper). */
  className?: string;
  children: ReactNode;
}

/**
 * One fact with an icon, used inside cards (Speaker, Date, Platform, file name...).
 * Must be a DIRECT child of a <dl>: the row is the one wrapper div HTML allows around a <dt>/<dd> pair.
 * The icon tile sits inside the <dt> (positioned in the left gutter) so the markup stays valid; the label sits
 * above the value, or is hidden visually when `iconOnly` is set.
 */
export function InfoRow({ icon: Icon, label, iconOnly = false, className, children }: InfoRowProps) {
  return (
    <div className={cn("text-[0.9375rem]", className)}>
      <dt className="relative pl-12.5">
        <span className="absolute top-0 left-0 grid size-9 place-items-center rounded-stc bg-brand/25 text-brand-on-dark">
          <Icon aria-hidden className="size-[1.125rem]" />
        </span>
        <span className={cn("stc-label block text-label font-medium text-on-dark-subtle", iconOnly && "sr-only")}>{label}</span>
      </dt>
      {/* overflow-wrap:anywhere lets a long file name with no spaces wrap instead of spilling out of the card.
          py-1.5 centres a one-line value on the 36px icon tile when the label is hidden. */}
      <dd className={cn("pl-12.5 font-medium text-white [overflow-wrap:anywhere]", iconOnly ? "py-1.5" : "mt-0.5")}>
        {children}
      </dd>
    </div>
  );
}
