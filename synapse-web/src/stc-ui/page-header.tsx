import type { ReactNode } from "react";
import { Container } from "./container";
import { Eyebrow } from "./eyebrow";

interface PageHeaderProps {
  eyebrow: string;
  /** Plain part of the h1. */
  before: string;
  /** Last words of the h1, shown in --brand. */
  accent: string;
  lead: string;
  /** Optional extra content under the lead (buttons, a note). */
  children?: ReactNode;
}

/**
 * Opening band of every inner page (Events, Resources, Contact...): eyebrow, two-tone h1, lead paragraph,
 * over the hero gradient with a slowly drifting glow. The home page uses a bigger hero instead.
 */
export function PageHeader({ eyebrow, before, accent, lead, children }: PageHeaderProps) {
  return (
    <section className="bg-hero glow-drift pt-[clamp(3.5rem,7vw,6rem)] pb-[clamp(3rem,6vw,5rem)]">
      <Container className="grid justify-items-center gap-4 text-center">
        <Eyebrow onTint>{eyebrow}</Eyebrow>
        <h1 className="font-display text-title font-semibold text-balance text-ink">
          {before}
          <span className="text-brand">{accent}</span>
        </h1>
        <p className="max-w-160 text-lead text-ink-2">{lead}</p>
        {children}
      </Container>
    </section>
  );
}
