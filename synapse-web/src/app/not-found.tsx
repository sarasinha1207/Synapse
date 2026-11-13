import type { Metadata } from "next";
import { Button } from "@/stc-ui/button";
import { PageHeader } from "@/stc-ui/page-header";
import { notFoundPage } from "@/synapse/content/site";

export const metadata: Metadata = { title: "Page not found" };

/** Shown (with HTTP 404) for any address that does not exist, inside the site's normal nav and footer. */
export default function NotFound() {
  const { primary, secondary, ...header } = notFoundPage;
  return (
    <main id="main">
      <PageHeader {...header}>
        <div className="mt-2 mb-6 flex flex-wrap justify-center gap-3">
          <Button href={primary.href}>{primary.label}</Button>
          <Button href={secondary.href} variant="outlineLight">
            {secondary.label}
          </Button>
        </div>
      </PageHeader>
    </main>
  );
}
