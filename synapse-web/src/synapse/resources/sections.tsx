import { statSync } from "node:fs";
import path from "node:path";
import { Button } from "@/stc-ui/button";
import { CtaBand } from "@/stc-ui/cta-band";
import { Section } from "@/stc-ui/section";
import { resourceItems, resourcesHelp } from "../content/resources";
import { ResourceBrowser } from "./browser";

/**
 * "PDF, 2.3 MB" for a file in public/, read when the page is built, so it is always the real size.
 * Undefined (nothing shown) if the file is missing.
 */
function fileSize(href: string): string | undefined {
  try {
    const bytes = statSync(path.join(process.cwd(), "public", href)).size;
    const type = path.extname(href).slice(1).toUpperCase();
    const mb = bytes / 1024 / 1024;
    return `${type}, ${mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`}`;
  } catch {
    return undefined;
  }
}

export function ResourcesList() {
  const items = resourceItems.map((item) => ({ ...item, fileSize: fileSize(item.downloadHref) }));
  return (
    <Section id="documents" aria-labelledby="documents-title">
      {/* No visible heading: the filters follow the page header directly. This one is for screen readers only, so
          the headings still go h1 (page) -> h2 (this list) -> h3 (each document). */}
      <h2 id="documents-title" className="sr-only">
        Documents
      </h2>
      <ResourceBrowser items={items} />
    </Section>
  );
}

export function HelpSection() {
  return (
    <Section>
      <CtaBand title={resourcesHelp.title} description={resourcesHelp.description}>
        <Button href={resourcesHelp.action.href} variant="light">
          {resourcesHelp.action.label}
        </Button>
      </CtaBand>
    </Section>
  );
}
