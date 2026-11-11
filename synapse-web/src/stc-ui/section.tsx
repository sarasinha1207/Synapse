import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type Tone = "white" | "soft" | "tint" | "dark";

const toneClass: Record<Tone, string> = {
  white: "bg-section-white", // white shading to a faint brand tint
  soft: "bg-section-soft", // pale grey gradient
  tint: "bg-section-tint", // pale brand colour gradient
  // ink navy shading to deep blue, with a brand glow; SectionHead switches its text to light. Stronger drifting glow.
  dark: "bg-dark-section [--drift-a:color-mix(in_oklch,var(--brand)_45%,transparent)] [--drift-b:color-mix(in_oklch,var(--brand)_30%,transparent)]",
};

interface SectionProps extends ComponentProps<"section"> {
  /**
   * Background of the band (each tone is a gradient). Neighbouring sections should differ so the page reads as separate blocks:
   * "white" and "soft" (grey) for quiet content, "tint" (pale brand colour) to lift a section,
   * "dark" for one strong band per page (never last: the footer is dark too).
   */
  tone?: Tone;
}

/** A page section: standard vertical padding, a background tone with a slowly drifting glow, content inside the container. */
export function Section({ tone = "white", className, children, ...props }: SectionProps) {
  return (
    <section data-tone={tone} className={cn("group/section glow-drift py-(--section-y)", toneClass[tone], className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
