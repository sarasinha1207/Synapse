import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

/**
 * A page section: standard vertical padding, content inside the container.
 * Sections have no background of their own: the whole page shares one dark gradient (bg-page on <body>), so there
 * are no edges between sections. Text placed straight on it must be light (see section-head.tsx).
 */
export function Section({ className, children, ...props }: ComponentProps<"section">) {
  return (
    <section className={cn("py-(--section-y)", className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
