import type { ReactNode } from "react";

interface CtaBandProps {
  title: string;
  description: string;
  /** Buttons. Use Button variants "light" and "outlineLight" so they read on the brand background. */
  children: ReactNode;
}

/** White text on --brand -> --brand-deep. Stays >= 4.5:1 as long as --brand lightness <= ~0.56. */
export function CtaBand({ title, description, children }: CtaBandProps) {
  return (
    // The drifting glow here is white with a hint of the accent, so it shows on the brand background.
    <div className="grid justify-items-center gap-4 rounded-stc-lg bg-linear-to-br from-brand to-brand-deep glow-drift px-(--gutter) py-[clamp(2.75rem,5vw,4rem)] text-center text-white [--drift-a:rgb(255_255_255/0.16)] [--drift-b:color-mix(in_oklch,var(--accent)_22%,transparent)]">
      <h2 className="font-display text-h2 font-semibold text-balance">{title}</h2>
      <p className="max-w-xl text-white/92">{description}</p>
      <div className="flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
