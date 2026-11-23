import type { ReactNode } from "react";
import { Container } from "./container";
import { Eyebrow } from "./eyebrow";

interface PageHeaderProps {
  /** Optional pill above the title. Events and Resources leave it out (the title says enough). */
  eyebrow?: string;
  /** Plain part of the h1. */
  before: string;
  /** Last words of the h1, shown in --brand-on-dark. */
  accent: string;
  lead: string;
  /** Optional extra content under the lead (buttons, a note). */
  children?: ReactNode;
}

/**
 * Opening band of every inner page (Events, Resources, Contact...): optional eyebrow, two-tone h1, lead paragraph,
 * on the page's own background (no band colour). The bottom padding is kept smaller than a section's, so the content
 * starts reasonably soon after the title. The home page uses a bigger hero instead.
 */
export function PageHeader({ eyebrow, before, accent, lead, children }: PageHeaderProps) {
  return (
    <section className="pt-[clamp(3.5rem,7vw,6rem)] pb-[clamp(1.5rem,3vw,2.5rem)]">
      <Container className="grid justify-items-center gap-4 text-center">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="font-display text-title font-semibold text-balance text-white">
          {before}
          <span className="text-brand-on-dark">{accent}</span>
        </h1>
        <p className="max-w-160 text-lead text-on-dark-muted">{lead}</p>
        {children}
      </Container>
    </section>
  );
}
